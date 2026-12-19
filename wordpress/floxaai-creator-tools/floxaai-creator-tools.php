<?php
/**
 * Plugin Name: FloxaAI Creator Tools
 * Description: Embed free FloxaAI planning calculators with an optional disclosed affiliate referral.
 * Version: 1.0.0
 * License: MIT
 */
if (!defined('ABSPATH')) exit;
function floxaai_creator_tool_shortcode($attributes = array()) {
    $attributes = shortcode_atts(array('tool' => 'narration-word-budget', 'ref' => ''), $attributes, 'floxaai_creator_tool');
    $allowed = array('narration-word-budget', 'video-frame-calculator', 'video-file-size-calculator', 'aspect-ratio-calculator', 'creator-budget-calculator');
    $tool = (string) $attributes['tool'];
    if (!in_array($tool, $allowed, true)) return '<p>Choose a supported FloxaAI creator calculator.</p>';
    $ref = (string) $attributes['ref'];
    $query = array('embed' => '1', 'source' => 'integration');
    if (preg_match('/^[A-Za-z0-9_-]{4,64}$/D', $ref)) $query['ref'] = $ref;
    $base = 'https://floxaai.com/free-tools/' . $tool . '/';
    $src = add_query_arg($query, $base);
    unset($query['embed']);
    $full = add_query_arg($query, $base);
    $title = 'FloxaAI ' . str_replace('-', ' ', $tool);
    $disclosure = isset($query['ref']) ? ' The publisher may earn commission on qualifying payments.' : '';
    return '<div class="floxaai-creator-calculator"><iframe loading="lazy" title="' . esc_attr($title) . '" src="' . esc_url($src) . '" style="width:100%;height:560px;border:0"></iframe><p><a href="' . esc_url($full) . '" target="_blank" rel="noopener noreferrer">Open calculator on FloxaAI</a>' . esc_html($disclosure) . '</p></div>';
}
add_shortcode('floxaai_creator_tool', 'floxaai_creator_tool_shortcode');
