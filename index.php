<?php
/**
 * Plugin Name: Gallery Block Native
 * Description: Кастомный Gutenberg блок галереи.
 * Version: 1.0.0
 * Author: Khilinski V.A. https://khilinski.com
 */

defined( 'ABSPATH' ) || exit;

function gbn_register_block() {
    // регистрируем JS и CSS, собранные npm run build
    wp_register_script(
        'gbn-block',
        plugins_url( 'build/index.js', __FILE__ ), // путь к собранному файлу
        array( 'wp-blocks', 'wp-element', 'wp-editor', 'wp-components' ),
        filemtime( plugin_dir_path( __FILE__ ) . 'build/index.js' )
    );

    wp_register_style(
        'gbn-block-style',
        plugins_url( 'style.css', __FILE__ ),
        array(),
        filemtime( plugin_dir_path( __FILE__ ) . 'style.css' )
    );

    register_block_type( 'my-plugin/gallery-block', array(
        'editor_script' => 'gbn-block',
        'style'         => 'gbn-block-style',
    ) );
}
add_action( 'init', 'gbn_register_block' );
