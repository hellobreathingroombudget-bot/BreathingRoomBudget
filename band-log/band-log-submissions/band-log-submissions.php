<?php
/**
 * Plugin Name: Band Log Submissions
 * Description: Feeds the "Submission Saturdays" tab in the Band Log with entries from the site's Submit a Band form.
 * Version: 1.0.0
 * Author: Amped Up Dad
 */

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Finds the post type the Submit a Band form saves into.
 * Set BAND_LOG_SUBMISSIONS_POST_TYPE in wp-config.php to force a specific one.
 */
function band_log_subs_post_type() {
    if (defined('BAND_LOG_SUBMISSIONS_POST_TYPE') && BAND_LOG_SUBMISSIONS_POST_TYPE) {
        return BAND_LOG_SUBMISSIONS_POST_TYPE;
    }
    $found = '';
    foreach (get_post_types(array(), 'objects') as $slug => $pt) {
        $label = isset($pt->labels->name) ? strtolower($pt->labels->name) : '';
        $slug_l = strtolower($slug);
        $looks_like_band = strpos($label, 'band') !== false || strpos($slug_l, 'band') !== false;
        $looks_like_sub = strpos($label, 'submi') !== false || strpos($slug_l, 'submi') !== false;
        if ($looks_like_band && $looks_like_sub) {
            $found = $slug;
            break;
        }
    }
    return apply_filters('band_log_submissions_post_type', $found);
}

add_action('rest_api_init', function () {
    register_rest_route('band-log-subs/v1', '/list', array(
        'methods'             => 'GET',
        'permission_callback' => function () {
            return current_user_can('edit_posts');
        },
        'callback'            => 'band_log_subs_list',
    ));
});

function band_log_subs_list() {
    $type = band_log_subs_post_type();
    if (!$type || !post_type_exists($type)) {
        $types = array();
        foreach (get_post_types(array('show_ui' => true), 'objects') as $slug => $pt) {
            $types[] = $slug . ' (' . $pt->labels->name . ')';
        }
        return new WP_Error(
            'band_log_subs_not_found',
            'Couldn\'t find where the Submit a Band form saves entries. Post types on this site: ' . implode(', ', $types),
            array('status' => 500)
        );
    }

    $posts = get_posts(array(
        'post_type'      => $type,
        'post_status'    => 'any',
        'posts_per_page' => 300,
        'orderby'        => 'date',
        'order'          => 'DESC',
    ));

    $out = array();
    foreach ($posts as $post) {
        $fields = array();
        foreach (get_post_meta($post->ID) as $key => $values) {
            if ($key === '' || $key[0] === '_') {
                continue; // skip WordPress internals
            }
            $value = maybe_unserialize(is_array($values) ? reset($values) : $values);
            if (is_array($value) || is_object($value)) {
                $value = implode(', ', array_map('strval', array_filter((array) $value, 'is_scalar')));
            }
            $fields[$key] = wp_strip_all_tags((string) $value);
        }
        $out[] = array(
            'id'      => (string) $post->ID,
            'date'    => get_post_time('c', true, $post),
            'title'   => wp_strip_all_tags(get_the_title($post)),
            'content' => wp_strip_all_tags($post->post_content),
            'fields'  => $fields,
        );
    }

    return rest_ensure_response(array('submissions' => $out));
}
