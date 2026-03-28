<?php
/**
 * Plugin Name:       Content Section Block
 * Plugin URI:        #
 * Description:       A reusable content section block with dual layouts, editable heading, description, CTA, and repeatable cards.
 * Version:           1.0.0
 * Requires at least: 6.1
 * Requires PHP:      7.4
 * Author:            Nishanth
 * License:           GPL-2.0-or-later
 * Text Domain:       content-section-block
 *
 * @package ContentSectionBlock
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'CSB_DIR', plugin_dir_path( __FILE__ ) );
define( 'CSB_URL', plugin_dir_url( __FILE__ ) );

add_action( 'init', 'csb_register_blocks' );

function csb_register_blocks() {

	register_block_type(
		CSB_DIR . 'build/content-section',
		array(
			'render_callback' => 'csb_render_content_section',
		)
	);

	register_block_type(
		CSB_DIR . 'build/content-card',
		array(
			'render_callback' => 'csb_render_content_card',
		)
	);
}

function csb_render_content_section( $attributes, $content ) {

	$heading     = isset( $attributes['heading'] )         ? sanitize_text_field( $attributes['heading'] )         : '';
	$description = isset( $attributes['description'] )     ? wp_kses_post( $attributes['description'] )             : '';
	$cta_text    = isset( $attributes['ctaText'] )         ? sanitize_text_field( $attributes['ctaText'] )         : '';
	$cta_url     = isset( $attributes['ctaUrl'] )          ? esc_url( $attributes['ctaUrl'] )                      : '';
	$layout      = isset( $attributes['layout'] )          ? sanitize_key( $attributes['layout'] )                 : 'text-left';
	$bg_color    = isset( $attributes['backgroundColor'] ) ? sanitize_hex_color( $attributes['backgroundColor'] ) : '';

	$allowed_layouts = array( 'text-left', 'text-right' );
	if ( ! in_array( $layout, $allowed_layouts, true ) ) {
		$layout = 'text-left';
	}

	$wrapper_attrs = get_block_wrapper_attributes(
		array(
			'class' => 'csb-content-section csb-layout--' . esc_attr( $layout ),
		)
	);

	$inline_style = $bg_color ? ' style="background-color:' . esc_attr( $bg_color ) . ';"' : '';

	$heading_html = $heading
		? '<h2 class="csb-content-section__heading">' . esc_html( $heading ) . '</h2>'
		: '';

	$description_html = $description
		? '<div class="csb-content-section__description">' . wp_kses_post( $description ) . '</div>'
		: '';

	$cta_html = ( $cta_text && $cta_url )
		? '<a href="' . esc_url( $cta_url ) . '" class="csb-content-section__cta wp-element-button">' . esc_html( $cta_text ) . '</a>'
		: '';

	$cards_html = $content
		? '<div class="csb-content-section__cards">' . $content . '</div>'
		: '';

	return '<section ' . $wrapper_attrs . $inline_style . '>
		<div class="csb-content-section__inner">
			<div class="csb-content-section__text">
				' . $heading_html . '
				' . $description_html . '
				' . $cta_html . '
			</div>
			' . $cards_html . '
		</div>
	</section>';
}

function csb_render_content_card( $attributes, $content ) {

	$icon  = isset( $attributes['icon'] )  ? sanitize_text_field( $attributes['icon'] )  : '⭐';
	$title = isset( $attributes['title'] ) ? sanitize_text_field( $attributes['title'] ) : '';
	$body  = isset( $attributes['body'] )  ? wp_kses_post( $attributes['body'] )          : '';

	$wrapper_attrs = get_block_wrapper_attributes( array( 'class' => 'csb-card' ) );

	$icon_html  = $icon  ? '<span class="csb-card__icon" aria-hidden="true">' . esc_html( $icon ) . '</span>'    : '';
	$title_html = $title ? '<h3 class="csb-card__title">' . esc_html( $title ) . '</h3>'                         : '';
	$body_html  = $body  ? '<div class="csb-card__body">' . wp_kses_post( $body ) . '</div>'                      : '';

	return '<div ' . $wrapper_attrs . '>' . $icon_html . $title_html . $body_html . '</div>';
}

