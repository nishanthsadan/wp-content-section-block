( function() {
	var registerBlockType   = wp.blocks.registerBlockType;
	var el                  = wp.element.createElement;
	var Fragment            = wp.element.Fragment;
	var InspectorControls   = wp.blockEditor.InspectorControls;
	var InnerBlocks         = wp.blockEditor.InnerBlocks;
	var ColorPalette        = wp.blockEditor.ColorPalette;
	var useBlockProps       = wp.blockEditor.useBlockProps;
	var PanelBody           = wp.components.PanelBody;
	var TextControl         = wp.components.TextControl;
	var TextareaControl     = wp.components.TextareaControl;
	var RadioControl        = wp.components.RadioControl;
	var ServerSideRender    = wp.serverSideRender ? ( wp.serverSideRender.default || wp.serverSideRender ) : null;
	var __                  = wp.i18n.__;

	var ALLOWED_BLOCKS = [ 'content-section-block/content-card' ];

	var CARDS_TEMPLATE = [
		[ 'content-section-block/content-card', { icon: '⭐', title: 'Card title', body: '<p>Add your content here.</p>' } ],
		[ 'content-section-block/content-card', { icon: '🔥', title: 'Card title', body: '<p>Add your content here.</p>' } ],
		[ 'content-section-block/content-card', { icon: '🎯', title: 'Card title', body: '<p>Add your content here.</p>' } ]
	];

	function Edit( props ) {
		var attributes    = props.attributes;
		var setAttributes = props.setAttributes;

		var blockProps = useBlockProps( { className: 'csb-editor-wrap csb-layout--' + ( attributes.layout || 'text-left' ) } );

		/* Build a live preview using ServerSideRender if available, else a plain placeholder */
		var preview = ServerSideRender
			? el( ServerSideRender, {
				block: 'content-section-block/content-section',
				attributes: attributes
			  } )
			: el( 'div', { className: 'csb-editor-placeholder', style: { padding: '2rem', textAlign: 'center', color: '#94a3b8' } },
				'Content Section — fill in the sidebar fields to configure.'
			  );

		return el( Fragment, null,
			el( InspectorControls, null,

				el( PanelBody, { title: 'Content', initialOpen: true },
					el( TextControl, {
						label: 'Heading',
						value: attributes.heading || '',
						onChange: function( v ) { setAttributes( { heading: v } ); },
						placeholder: 'Section heading…'
					} ),
					el( TextareaControl, {
						label: 'Description',
						value: attributes.description || '',
						onChange: function( v ) { setAttributes( { description: v } ); },
						placeholder: 'Enter a short description…',
						rows: 4
					} )
				),

				el( PanelBody, { title: 'Call to Action', initialOpen: false },
					el( TextControl, {
						label: 'Button text',
						value: attributes.ctaText || '',
						onChange: function( v ) { setAttributes( { ctaText: v } ); },
						placeholder: 'e.g. Get started'
					} ),
					el( TextControl, {
						label: 'Button URL',
						value: attributes.ctaUrl || '',
						onChange: function( v ) { setAttributes( { ctaUrl: v } ); },
						placeholder: 'https://',
						type: 'url'
					} )
				),

				el( PanelBody, { title: 'Layout', initialOpen: false },
					el( RadioControl, {
						label: 'Text position',
						selected: attributes.layout || 'text-left',
						options: [
							{ label: 'Text on the left',  value: 'text-left'  },
							{ label: 'Text on the right', value: 'text-right' }
						],
						onChange: function( v ) { setAttributes( { layout: v } ); }
					} )
				),

				el( PanelBody, { title: 'Background Colour', initialOpen: false },
					el( ColorPalette, {
						value: attributes.backgroundColor || '',
						onChange: function( v ) { setAttributes( { backgroundColor: v || '' } ); },
						clearable: true
					} )
				)
			),

			el( 'div', blockProps,
				preview,
				el( 'div', { className: 'csb-editor-cards' },
					el( 'p', { className: 'csb-editor-cards__label' }, '↓ Content Cards (optional)' ),
					el( InnerBlocks, {
						allowedBlocks: ALLOWED_BLOCKS,
						template: CARDS_TEMPLATE,
						templateLock: false,
						renderAppender: InnerBlocks.ButtonBlockAppender,
						orientation: 'horizontal'
					} )
				)
			)
		);
	}

	function Save() {
		var blockProps = useBlockProps.save();
		return el( 'div', blockProps, el( InnerBlocks.Content, null ) );
	}

	registerBlockType( 'content-section-block/content-section', {
		apiVersion: 3,
		title: 'Content Section',
		category: 'design',
		icon: 'layout',
		description: 'A flexible content section with heading, description, CTA, and optional feature cards.',
		attributes: {
			heading:         { type: 'string',  default: '' },
			description:     { type: 'string',  default: '' },
			ctaText:         { type: 'string',  default: '' },
			ctaUrl:          { type: 'string',  default: '' },
			layout:          { type: 'string',  default: 'text-left' },
			backgroundColor: { type: 'string',  default: '' }
		},
		supports: {
			html: false,
			align: [ 'wide', 'full' ],
			color: { background: true, text: true },
			spacing: { padding: true, margin: true },
			anchor: true
		},
		edit: Edit,
		save: Save
	} );

} )();
