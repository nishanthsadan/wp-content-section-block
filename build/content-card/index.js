( function() {
	var registerBlockType = wp.blocks.registerBlockType;
	var el                = wp.element.createElement;
	var useBlockProps     = wp.blockEditor.useBlockProps;
	var RichText          = wp.blockEditor.RichText;
	var TextControl       = wp.components.TextControl;

	function CardEdit( props ) {
		var attributes    = props.attributes;
		var setAttributes = props.setAttributes;

		var blockProps = useBlockProps( { className: 'csb-card csb-card--editor' } );

		return el( 'div', blockProps,
			el( TextControl, {
				label: 'Icon (emoji)',
				hideLabelFromVision: true,
				value: attributes.icon || '',
				onChange: function( v ) { setAttributes( { icon: v } ); },
				placeholder: '⭐',
				style: { width: '60px', fontSize: '1.5rem', textAlign: 'center' }
			} ),
			el( RichText, {
				tagName: 'h3',
				className: 'csb-card__title',
				value: attributes.title || '',
				onChange: function( v ) { setAttributes( { title: v } ); },
				placeholder: 'Card title…',
				allowedFormats: []
			} ),
			el( RichText, {
				tagName: 'div',
				multiline: 'p',
				className: 'csb-card__body',
				value: attributes.body || '',
				onChange: function( v ) { setAttributes( { body: v } ); },
				placeholder: 'Card description…',
				allowedFormats: [ 'core/bold', 'core/italic', 'core/link' ]
			} )
		);
	}

	registerBlockType( 'content-section-block/content-card', {
		apiVersion: 3,
		title: 'Content Card',
		category: 'design',
		icon: 'index-card',
		description: 'A feature card. Place inside a Content Section block.',
		parent: [ 'content-section-block/content-section' ],
		attributes: {
			icon:  { type: 'string', default: '⭐' },
			title: { type: 'string', default: '' },
			body:  { type: 'string', default: '' }
		},
		supports: {
			html: false,
			reusable: false
		},
		edit: CardEdit,
		save: function() { return null; }
	} );

} )();
