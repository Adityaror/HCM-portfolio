<?php
/**
 * The header template for Health Craft Media
 *
 * @package HealthCraftMedia
 */

$brand_name    = hcm_get_field('header_brand_name', 'Health Craft Media');
$brand_tagline = hcm_get_field('header_brand_tagline', 'Hospital Marketing Agency');
$site_logo     = hcm_get_field('site_logo', hcm_asset_img('healthcraft_logo.jpg'));
$nav_about     = hcm_get_field('nav_menu_about', 'About');
$nav_services  = hcm_get_field('nav_menu_services', 'Services');
$nav_explore   = hcm_get_field('nav_menu_explore', 'Explore HCM');
$nav_blog      = hcm_get_field('nav_menu_blog', 'Blog');
$nav_contact   = hcm_get_field('nav_menu_contact', 'Contact Us');
$cta_text      = hcm_get_field('header_cta_text', 'Get In Touch');
?><!doctype html>
<html <?php language_attributes(); ?> class="scroll-smooth">
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="profile" href="https://gmpg.org/xfn/11">
    <?php wp_head(); ?>
</head>
<body <?php body_class('min-h-screen bg-white text-[#1a1a1a] relative font-sans selection:bg-[#fedb00] selection:text-[#0b1b3d]'); ?>>
<?php wp_body_open(); ?>

<!-- 1. Header Navigation Bar -->
<header class="relative z-30 w-full bg-white hcm-site-header border-b border-slate-100 shadow-[0_2px_10px_rgba(7,42,70,0.03)]">
  <div class="max-w-[1360px] mx-auto flex items-center justify-between hcm-header-container">
    
    <!-- Brand Logo - Health Craft Media -->
    <a href="<?php echo esc_url(home_url('/#home')); ?>" class="flex items-center group shrink-0 hcm-brand-link">
      <div class="hcm-logo-box rounded-lg bg-white border border-slate-300/80 shadow-xs flex items-center justify-center p-1 overflow-hidden transition-all duration-300 group-hover:scale-105 group-hover:border-[#FEDB00] group-hover:shadow-[0_4px_14px_rgba(254,219,0,0.25)] hcm-editable-image-container relative shrink-0" style="width: 38px; height: 38px; min-width: 38px; min-height: 38px; max-width: 42px; max-height: 42px;" data-hcm-img-key="site_logo">
        <img
          src="<?php echo esc_url($site_logo); ?>"
          alt="<?php bloginfo('name'); ?> Logo"
          class="w-full h-full object-contain"
          style="max-width: 100%; max-height: 100%; object-fit: contain;"
        />
      </div>

      <div class="flex flex-col shrink-0 hcm-brand-text">
        <span class="hcm-editable font-['Space_Grotesk'] font-bold text-[#0B1B3D] tracking-tight leading-none whitespace-nowrap hcm-brand-title" data-hcm-key="header_brand_name"><?php echo esc_html($brand_name); ?></span>
        <span class="hcm-editable text-slate-500 font-semibold tracking-normal whitespace-nowrap hcm-brand-subtitle" data-hcm-key="header_brand_tagline"><?php echo esc_html($brand_tagline); ?></span>
      </div>
    </a>

    <!-- Center Navigation Links -->
    <nav class="hidden lg:flex items-center font-semibold hcm-nav-menu" aria-label="Main Navigation">
      
      <!-- 1. About Dropdown -->
      <div class="hcm-dropdown-wrapper">
        <button type="button" class="hcm-dropdown-trigger hcm-nav-item" aria-expanded="false" aria-haspopup="true">
        <div role="button" tabindex="0" class="hcm-dropdown-trigger hcm-nav-item" aria-expanded="false" aria-haspopup="true">
          <span class="hcm-editable" data-hcm-key="nav_menu_about"><?php echo esc_html($nav_about); ?></span>
          <svg class="hcm-dropdown-chevron" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"></path></svg>
        </button>
        </div>
        <div class="hcm-dropdown-panel" role="menu">
          <a href="<?php echo esc_url(home_url('/#why-us')); ?>" class="hcm-dropdown-item" role="menuitem">
            <span class="hcm-dropdown-icon hcm-icon-blue">
              <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            </span>
            <span class="hcm-dropdown-item-text">
              <span class="hcm-dropdown-item-title">About Health Craft Media</span>
              <span class="hcm-dropdown-item-sub">Our story, vision and mission</span>
            </span>
          </a>

          <a href="<?php echo esc_url(home_url('/#why-us')); ?>" class="hcm-dropdown-item" role="menuitem">
            <span class="hcm-dropdown-icon hcm-icon-mint">
              <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
            </span>
            <span class="hcm-dropdown-item-text">
              <span class="hcm-dropdown-item-title">Founder</span>
              <span class="hcm-dropdown-item-sub">Meet Ritesh Sharma</span>
            </span>
          </a>

          <a href="<?php echo esc_url(home_url('/#what-we-do')); ?>" class="hcm-dropdown-item" role="menuitem">
            <span class="hcm-dropdown-icon hcm-icon-rose">
              <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="5"></circle><circle cx="12" cy="12" r="1.5" fill="currentColor"></circle></svg>
            </span>
            <span class="hcm-dropdown-item-text">
              <span class="hcm-dropdown-item-title">Why Healthcare?</span>
              <span class="hcm-dropdown-item-sub">Our focus, our expertise</span>
            </span>
          </a>

          <div class="hcm-dropdown-promo">
            <div>
              <div class="hcm-dropdown-promo-title">Growing<br>Healthcare<br>Together</div>
              <span class="hcm-dropdown-promo-bar"></span>
            </div>
            <svg class="hcm-dropdown-promo-art" fill="none" stroke="currentColor" stroke-width="1.4" viewBox="0 0 64 64"><path stroke-linecap="round" stroke-linejoin="round" d="M6 50L24 22l12 16 10-12 12 24H6z"></path><circle cx="46" cy="16" r="5"></circle></svg>
          </div>
        </div>
      </div>

      <!-- 2. Services Dropdown -->
      <div class="hcm-dropdown-wrapper">
        <button type="button" class="hcm-dropdown-trigger hcm-nav-item" aria-expanded="false" aria-haspopup="true">
        <div role="button" tabindex="0" class="hcm-dropdown-trigger hcm-nav-item" aria-expanded="false" aria-haspopup="true">
          <span class="hcm-editable" data-hcm-key="nav_menu_services"><?php echo esc_html($nav_services); ?></span>
          <svg class="hcm-dropdown-chevron" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"></path></svg>
        </button>
        </div>
        <div class="hcm-dropdown-panel hcm-dropdown-panel--services" role="menu">
          <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-dropdown-item" role="menuitem">
            <span class="hcm-dropdown-icon hcm-icon-blue">
              <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"></rect><path stroke-linecap="round" d="M8 20h8M12 16v4"></path></svg>
            </span>
            <span class="hcm-dropdown-item-text">
              <span class="hcm-dropdown-item-title">Web Development</span>
              <span class="hcm-dropdown-item-sub">Modern, high-performing websites</span>
            </span>
            <svg class="hcm-dropdown-arrow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>
          </a>

          <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-dropdown-item" role="menuitem">
            <span class="hcm-dropdown-icon hcm-icon-mint">
              <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z"></path><circle cx="12" cy="11" r="2.2"></circle></svg>
            </span>
            <span class="hcm-dropdown-item-text">
              <span class="hcm-dropdown-item-title">Google Business Profile</span>
              <span class="hcm-dropdown-item-sub">Improve visibility &amp; get more patients</span>
            </span>
            <svg class="hcm-dropdown-arrow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>
          </a>

          <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-dropdown-item" role="menuitem">
            <span class="hcm-dropdown-icon hcm-icon-purple">
              <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"></circle><circle cx="6" cy="12" r="2.5"></circle><circle cx="18" cy="19" r="2.5"></circle><path d="M8.3 13.1l7.4 4.8M15.7 6.1L8.3 10.9"></path></svg>
            </span>
            <span class="hcm-dropdown-item-text">
              <span class="hcm-dropdown-item-title">Social Media</span>
              <span class="hcm-dropdown-item-sub">Strategy, content &amp; growth</span>
            </span>
            <svg class="hcm-dropdown-arrow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>
          </a>

          <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-dropdown-item" role="menuitem">
            <span class="hcm-dropdown-icon hcm-icon-purple">
              <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 20h16M7 16v-4m5 4V8m5 8v-6"></path></svg>
            </span>
            <span class="hcm-dropdown-item-text">
              <span class="hcm-dropdown-item-title">SEO / AEO / GEO</span>
              <span class="hcm-dropdown-item-sub">Rank higher. Reach further.</span>
            </span>
            <svg class="hcm-dropdown-arrow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>
          </a>

          <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-dropdown-item" role="menuitem">
            <span class="hcm-dropdown-icon hcm-icon-rose">
              <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14"></path></svg>
            </span>
            <span class="hcm-dropdown-item-text">
              <span class="hcm-dropdown-item-title">Google &amp; Meta Ads</span>
              <span class="hcm-dropdown-item-sub">Targeted campaigns for real results</span>
            </span>
            <svg class="hcm-dropdown-arrow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>
          </a>

          <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-dropdown-item" role="menuitem">
            <span class="hcm-dropdown-icon hcm-icon-mint">
              <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
            </span>
            <span class="hcm-dropdown-item-text">
              <span class="hcm-dropdown-item-title">Graphic Designing</span>
              <span class="hcm-dropdown-item-sub">Creatives that communicate</span>
            </span>
            <svg class="hcm-dropdown-arrow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>
          </a>

          <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-dropdown-item" role="menuitem">
            <span class="hcm-dropdown-icon hcm-icon-amber">
              <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="3"></rect><path fill="currentColor" stroke="none" d="M10 9l5 3-5 3V9z"></path></svg>
            </span>
            <span class="hcm-dropdown-item-text">
              <span class="hcm-dropdown-item-title">YouTube</span>
              <span class="hcm-dropdown-item-sub">Video strategy for long-term growth</span>
            </span>
            <svg class="hcm-dropdown-arrow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>
          </a>

          <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-dropdown-item" role="menuitem">
            <span class="hcm-dropdown-icon hcm-icon-teal">
              <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg>
            </span>
            <span class="hcm-dropdown-item-text">
              <span class="hcm-dropdown-item-title">Newspaper / Magazine</span>
              <span class="hcm-dropdown-item-sub">Print campaigns that make an impact</span>
            </span>
            <svg class="hcm-dropdown-arrow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>
          </a>

          <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-dropdown-item" role="menuitem">
            <span class="hcm-dropdown-icon hcm-icon-purple">
              <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="11" rx="2"></rect><path stroke-linecap="round" d="M7 19h10M12 15v4"></path></svg>
            </span>
            <span class="hcm-dropdown-item-text">
              <span class="hcm-dropdown-item-title">OOH</span>
              <span class="hcm-dropdown-item-sub">High visibility. Real reach.</span>
            </span>
            <svg class="hcm-dropdown-arrow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>
          </a>

          <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-dropdown-item" role="menuitem">
            <span class="hcm-dropdown-icon hcm-icon-rose">
              <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="11" r="2"></circle><path stroke-linecap="round" d="M8.5 14.5a5 5 0 010-7m7 0a5 5 0 010 7M5.5 17.5a9 9 0 010-13m13 0a9 9 0 010 13M12 13v8"></path></svg>
            </span>
            <span class="hcm-dropdown-item-text">
              <span class="hcm-dropdown-item-title">Radio</span>
              <span class="hcm-dropdown-item-sub">Trusted. Local. Effective.</span>
            </span>
            <svg class="hcm-dropdown-arrow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>
          </a>
        </div>
      </div>

      <!-- 3. Explore HCM Dropdown -->
      <div class="hcm-dropdown-wrapper">
        <button type="button" class="hcm-dropdown-trigger hcm-nav-item" aria-expanded="false" aria-haspopup="true">
        <div role="button" tabindex="0" class="hcm-dropdown-trigger hcm-nav-item" aria-expanded="false" aria-haspopup="true">
          <span class="hcm-editable" data-hcm-key="nav_menu_explore"><?php echo esc_html($nav_explore); ?></span>
          <svg class="hcm-dropdown-chevron" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"></path></svg>
        </button>
        </div>
        <div class="hcm-dropdown-panel" role="menu">
          <a href="<?php echo esc_url(home_url('/#what-we-do')); ?>" class="hcm-dropdown-item" role="menuitem">
            <span class="hcm-dropdown-icon hcm-icon-blue">
              <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            </span>
            <span class="hcm-dropdown-item-text">
              <span class="hcm-dropdown-item-title">Who We Work With</span>
              <span class="hcm-dropdown-item-sub">Across the healthcare ecosystem</span>
            </span>
            <svg class="hcm-dropdown-arrow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>
          </a>

          <a href="<?php echo esc_url(home_url('/#network')); ?>" class="hcm-dropdown-item" role="menuitem">
            <span class="hcm-dropdown-icon hcm-icon-mint">
              <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"></path></svg>
            </span>
            <span class="hcm-dropdown-item-text">
              <span class="hcm-dropdown-item-title">Our Work</span>
              <span class="hcm-dropdown-item-sub">Real projects. Real impact.</span>
            </span>
            <svg class="hcm-dropdown-arrow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>
          </a>

          <a href="<?php echo esc_url(home_url('/#what-we-do')); ?>" class="hcm-dropdown-item" role="menuitem">
            <span class="hcm-dropdown-icon hcm-icon-rose">
              <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><path fill="currentColor" stroke="none" d="M10 8.5l6 3.5-6 3.5v-7z"></path></svg>
            </span>
            <span class="hcm-dropdown-item-text">
              <span class="hcm-dropdown-item-title">Sample Videos</span>
              <span class="hcm-dropdown-item-sub">See our creative work</span>
            </span>
            <svg class="hcm-dropdown-arrow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>
          </a>

          <a href="<?php echo esc_url(home_url('/#why-us')); ?>" class="hcm-dropdown-item" role="menuitem">
            <span class="hcm-dropdown-icon hcm-icon-purple">
              <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            </span>
            <span class="hcm-dropdown-item-text">
              <span class="hcm-dropdown-item-title">NMC Guidelines</span>
              <span class="hcm-dropdown-item-sub">For doctors &amp; hospitals</span>
            </span>
            <svg class="hcm-dropdown-arrow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>
          </a>

          <div class="hcm-dropdown-promo">
            <div>
              <div class="hcm-dropdown-promo-title">Marketing<br>for a Healthier<br>Tomorrow</div>
              <span class="hcm-dropdown-promo-bar"></span>
            </div>
            <svg class="hcm-dropdown-promo-art" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 64 64"><path stroke-linecap="round" stroke-linejoin="round" d="M18 12v14a12 12 0 0024 0V12M18 12h-4M42 12h4M30 38v8a8 8 0 0016 0v-6"></path><circle cx="46" cy="36" r="4"></circle></svg>
          </div>
        </div>
      </div>

      <!-- 4. Blog -->
      <a
        href="<?php echo esc_url(home_url('/#network')); ?>"
        class="text-[#0B1B3D]/80 hover:text-[#0B1B3D] transition-colors whitespace-nowrap hcm-nav-item"
      >
        <span class="hcm-editable" data-hcm-key="nav_menu_blog"><?php echo esc_html($nav_blog); ?></span>
      </a>

      <!-- 5. Contact Us -->
      <a
        href="<?php echo esc_url(home_url('/#contact')); ?>"
        class="text-[#0B1B3D]/80 hover:text-[#0B1B3D] transition-colors whitespace-nowrap hcm-nav-item"
      >
        <span class="hcm-editable" data-hcm-key="nav_menu_contact"><?php echo esc_html($nav_contact); ?></span>
      </a>
    </nav>

    <!-- Right CTA Button -->
    <div class="hidden sm:block shrink-0 hcm-cta-container">
      <a
        href="<?php echo esc_url(home_url('/#contact')); ?>"
        class="bg-[#FBBF24] hover:bg-[#F59E0B] text-[#0B1B3D] font-bold rounded-full inline-flex items-center gap-1.5 shadow-xs hover:shadow transition-all group whitespace-nowrap hcm-header-cta"
      >
        <span class="hcm-editable" data-hcm-key="header_cta_text"><?php echo esc_html($cta_text); ?></span>
        <svg class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
        </svg>
      </a>
    </div>

    <!-- Mobile Menu Toggle Button -->
    <button
      id="hcm-mobile-toggle"
      class="lg:hidden p-1.5 text-[#0B1B3D] hover:bg-slate-100 rounded-lg cursor-pointer shrink-0"
      aria-label="Toggle Navigation Menu"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
      </svg>
    </button>
  </div>

  <!-- Mobile Drawer -->
  <div id="hcm-mobile-drawer" class="hidden lg:hidden fixed inset-0 z-50 bg-white flex flex-col justify-start overflow-y-auto px-8 pt-20 pb-12 space-y-6 text-xl font-bold font-['Plus_Jakarta_Sans'] shadow-2xl animate-in fade-in duration-300">
    <button
      id="hcm-mobile-close"
      class="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
      aria-label="Close Navigation Menu"
    >
      <svg class="w-6 h-6 text-[#0B1B3D]" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path>
      </svg>
    </button>
    
    <!-- Mobile Accordion: About -->
    <div>
      <button type="button" class="hcm-mobile-accordion-btn" data-target="hcm-mob-about">
        <span><?php echo esc_html($nav_about); ?></span>
        <svg class="w-5 h-5 hcm-mobile-chevron transition-transform" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"></path></svg>
      </button>
      <div id="hcm-mob-about" class="hidden hcm-mobile-sublist">
        <a href="<?php echo esc_url(home_url('/#why-us')); ?>" class="hcm-mobile-link hcm-mobile-sublink">
          <span class="hcm-mobile-sublink-title">About Health Craft Media</span>
          <span class="hcm-mobile-sublink-sub">Our story, vision and mission</span>
        </a>
        <a href="<?php echo esc_url(home_url('/#why-us')); ?>" class="hcm-mobile-link hcm-mobile-sublink">
          <span class="hcm-mobile-sublink-title">Founder</span>
          <span class="hcm-mobile-sublink-sub">Meet Ritesh Sharma</span>
        </a>
        <a href="<?php echo esc_url(home_url('/#what-we-do')); ?>" class="hcm-mobile-link hcm-mobile-sublink">
          <span class="hcm-mobile-sublink-title">Why Healthcare?</span>
          <span class="hcm-mobile-sublink-sub">Our focus, our expertise</span>
        </a>
      </div>
    </div>

    <!-- Mobile Accordion: Services -->
    <div>
      <button type="button" class="hcm-mobile-accordion-btn" data-target="hcm-mob-services">
        <span><?php echo esc_html($nav_services); ?></span>
        <svg class="w-5 h-5 hcm-mobile-chevron transition-transform" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"></path></svg>
      </button>
      <div id="hcm-mob-services" class="hidden hcm-mobile-sublist">
        <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-mobile-link hcm-mobile-sublink"><span class="hcm-mobile-sublink-title">Web Development</span><span class="hcm-mobile-sublink-sub">Modern, high-performing websites</span></a>
        <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-mobile-link hcm-mobile-sublink"><span class="hcm-mobile-sublink-title">Google Business Profile</span><span class="hcm-mobile-sublink-sub">Improve visibility &amp; get more patients</span></a>
        <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-mobile-link hcm-mobile-sublink"><span class="hcm-mobile-sublink-title">Social Media</span><span class="hcm-mobile-sublink-sub">Strategy, content &amp; growth</span></a>
        <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-mobile-link hcm-mobile-sublink"><span class="hcm-mobile-sublink-title">SEO / AEO / GEO</span><span class="hcm-mobile-sublink-sub">Rank higher. Reach further.</span></a>
        <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-mobile-link hcm-mobile-sublink"><span class="hcm-mobile-sublink-title">Google &amp; Meta Ads</span><span class="hcm-mobile-sublink-sub">Targeted campaigns for real results</span></a>
        <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-mobile-link hcm-mobile-sublink"><span class="hcm-mobile-sublink-title">Graphic Designing</span><span class="hcm-mobile-sublink-sub">Creatives that communicate</span></a>
        <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-mobile-link hcm-mobile-sublink"><span class="hcm-mobile-sublink-title">YouTube</span><span class="hcm-mobile-sublink-sub">Video strategy for long-term growth</span></a>
        <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-mobile-link hcm-mobile-sublink"><span class="hcm-mobile-sublink-title">Newspaper / Magazine</span><span class="hcm-mobile-sublink-sub">Print campaigns that make an impact</span></a>
        <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-mobile-link hcm-mobile-sublink"><span class="hcm-mobile-sublink-title">OOH</span><span class="hcm-mobile-sublink-sub">High visibility. Real reach.</span></a>
        <a href="<?php echo esc_url(home_url('/#services')); ?>" class="hcm-mobile-link hcm-mobile-sublink"><span class="hcm-mobile-sublink-title">Radio</span><span class="hcm-mobile-sublink-sub">Trusted. Local. Effective.</span></a>
      </div>
    </div>

    <!-- Mobile Accordion: Explore HCM -->
    <div>
      <button type="button" class="hcm-mobile-accordion-btn" data-target="hcm-mob-explore">
        <span><?php echo esc_html($nav_explore); ?></span>
        <svg class="w-5 h-5 hcm-mobile-chevron transition-transform" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"></path></svg>
      </button>
      <div id="hcm-mob-explore" class="hidden hcm-mobile-sublist">
        <a href="<?php echo esc_url(home_url('/#what-we-do')); ?>" class="hcm-mobile-link hcm-mobile-sublink"><span class="hcm-mobile-sublink-title">Who We Work With</span><span class="hcm-mobile-sublink-sub">Across the healthcare ecosystem</span></a>
        <a href="<?php echo esc_url(home_url('/#network')); ?>" class="hcm-mobile-link hcm-mobile-sublink"><span class="hcm-mobile-sublink-title">Our Work</span><span class="hcm-mobile-sublink-sub">Real projects. Real impact.</span></a>
        <a href="<?php echo esc_url(home_url('/#what-we-do')); ?>" class="hcm-mobile-link hcm-mobile-sublink"><span class="hcm-mobile-sublink-title">Sample Videos</span><span class="hcm-mobile-sublink-sub">See our creative work</span></a>
        <a href="<?php echo esc_url(home_url('/#why-us')); ?>" class="hcm-mobile-link hcm-mobile-sublink"><span class="hcm-mobile-sublink-title">NMC Guidelines</span><span class="hcm-mobile-sublink-sub">For doctors &amp; hospitals</span></a>
      </div>
    </div>

    <a href="<?php echo esc_url(home_url('/#network')); ?>" class="hcm-mobile-link text-[#0B1B3D]/80 hover:text-[#0B1B3D]">
      <?php echo esc_html($nav_blog); ?>
    </a>
    <a href="<?php echo esc_url(home_url('/#contact')); ?>" class="hcm-mobile-link text-[#0B1B3D]/80 hover:text-[#0B1B3D]">
      <?php echo esc_html($nav_contact); ?>
    </a>
    <a href="<?php echo esc_url(home_url('/#contact')); ?>" class="hcm-mobile-link bg-[#FBBF24] text-[#0B1B3D] text-center py-3.5 rounded-full mt-4">
      <?php echo esc_html($cta_text); ?> →
    </a>
  </div>
</header>
