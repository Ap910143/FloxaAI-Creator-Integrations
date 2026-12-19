<?php
define('ABSPATH', '/test');
function shortcode_atts($defaults, $attributes, $name) { return array_merge($defaults,$attributes); }
function add_query_arg($args,$url) { return $url.'?'.http_build_query($args); }
function esc_attr($v) { return htmlspecialchars($v, ENT_QUOTES); } function esc_html($v) { return htmlspecialchars($v, ENT_QUOTES); } function esc_url($v) { return htmlspecialchars($v, ENT_QUOTES); }
function add_shortcode($name,$fn) {}
require __DIR__.'/../wordpress/floxaai-creator-tools/floxaai-creator-tools.php';
function check($condition) { if (!$condition) { fwrite(STDERR,"Shortcode assertion failed\n"); exit(1); } }
$html=floxaai_creator_tool_shortcode(array('tool'=>'narration-word-budget','ref'=>'AFF123'));
check(str_contains($html,'embed=1') && str_contains($html,'ref=AFF123') && str_contains($html,'commission'));
check(!str_contains(floxaai_creator_tool_shortcode(array('tool'=>'evil.example')), '<iframe'));
$invalid = html_entity_decode(floxaai_creator_tool_shortcode(array('ref'=>'<script>')), ENT_QUOTES);
check(!preg_match('/[?&]ref=/', $invalid));
echo "WordPress shortcode tests passed\n";
