<template>
    <div id="eos-root" v-if="loginflag" :data-theme="theme" :data-accent="accent" :data-nav-style="navStyle"
        :class="{ 'no-motion': reduceMotion }">

        <!-- Backdrop -->
        <div class="backdrop" :class="{ active: hasOverlay && !immersiveMode }" @click="closeAll" />

        <!-- Toast -->
        <Transition name="toast">
            <div v-if="toastVisible" class="toast">
                <span class="mi">check_circle</span>
                <span>{{ toastMsg }}</span>
            </div>
        </Transition>

        <!-- IMMERSIVE PULL-DOWN BALL -->
        <Transition name="slide-down">
            <div v-if="immersiveMode" class="pull-down-ball" @click="exitImmersive" title="Show Navigation"
                tabindex="0">
                <span class="mi">keyboard_arrow_down</span>
                <span class="pull-text">Back To Menu</span>
            </div>
        </Transition>

        <!-- Notification Dropdown -->
        <Transition name="drop">
            <div v-if="notifOpen" class="notif-drop" @click.stop>
                <div class="notif-drop-head">
                    <span class="notif-drop-ttl">Notifications</span>
                    <span class="notif-badge">{{ unreadCount }} new</span>
                    <span class="notif-read-all" @click="markAllRead" tabindex="0"
                        @keydown.enter.space="markAllRead">Mark all read</span>
                </div>
                <div v-for="(n, i) in notifs" :key="i" class="notif-item" :class="{ unread: n.unread }"
                    @click="readNotif(i)" tabindex="0" @keydown.enter.space="readNotif(i)">
                    <div class="notif-icon-wrap" :class="{ unread: n.unread }">
                        <span class="mi">{{ n.unread ? 'notifications_active' : 'notifications' }}</span>
                    </div>
                    <div class="notif-content">
                        <div class="notif-txt">{{ n.text }}</div>
                        <div class="notif-time">{{ n.time }}</div>
                    </div>
                    <div v-if="n.unread" class="notif-dot-ind" />
                </div>
            </div>
        </Transition>

        <!-- APP SHELL -->
        <div class="app" :class="appClasses" @click="onAppClick">

            <!-- SIDE NAV -->
            <nav class="sidenav">
                <div class="s-logo">
                    <div class="logo-wrapper">
                        <div class="logo-icon" v-if="imgflag">
                            <span class="mi"><img :src="minilogo" class="minilogo"></span>
                        </div>
                        <span class="logo-name">
                            <img :src="'https://www.integratedindia.in/assets/img/integrated_enterprises_india_pvt_ltd.png'"
                                class="full-logo" alt="Company Logo">
                        </span>
                    </div>
                    <button class="mob-close-btn" @click="isMobOpen = false" tabindex="0" aria-label="Close Menu">
                        <span class="mi">close</span>
                    </button>
                </div>

                <div class="s-scroll">
                    <!-- Home Button -->
                    <div class="ni">
                        <button class="nb" :class="{ act: !currentAppModule && !activeScreen && !activeModule }"
                            @click="goHome()">
                            <span class="n-ico"><span class="mi">home</span></span>
                            <span class="n-lbl">Home</span>
                        </button>
                    </div>

                    <template v-for="(l, li) in filteredNavGroups" :key="l.id">
                        <div class="ni" :style="{ '--ni-delay': li * 0.04 + 's' }">
                            <button class="nb" :class="{ act: activeModule === l.id }" @click="openSubmenu(l.id)">
                                <span class="n-ico"><span class="mi">{{ l.icon }}</span></span>
                                <span class="n-lbl">{{ l.label }}</span>
                                <div class="n-meta">
                                    <svg class="n-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="6.5" width="13" height="13">
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </div>
                            </button>
                        </div>
                    </template>
                </div>

                <div class="s-foot">
                    <div class="s-user" @click="openProfile" tabindex="0" @keydown.enter.space="openProfile">
                        <div class="s-avatar">MK</div>
                        <div class="s-user-info">
                            <div class="s-user-name">Manikandan</div>
                            <div class="s-user-role">Administrator</div>
                        </div>
                        <div class="s-status-dot"></div>
                    </div>
                    <button class="s-logout" @click="triggerLogout">
                        <span class="mi">logout</span>
                        <span class="s-logout-txt">Sign Out</span>
                    </button>
                </div>
            </nav>

            <!-- TOP NAV (Desktop Only) -->
            <div class="topnav">
                <div class="tn-logo">
                    <img :src="'https://www.integratedindia.in/assets/img/integrated_enterprises_india_pvt_ltd.png'"
                        class="full-logo" alt="Company Logo">
                </div>
                <div class="tn-links">
                    <!-- Home Button -->
                    <button class="t-btn" :class="{ act: !currentAppModule && !activeScreen && !activeModule }"
                        @click="goHome()">
                        <span class="mi">home</span>
                        <span>Home</span>
                    </button>

                    <button v-for="l in formattedLinks" :key="l.id" class="t-btn"
                        :class="{ act: activeModule === l.id }" @click="openSubmenu(l.id)">
                        <span class="mi">{{ l.icon }}</span>
                        <span>{{ l.label }}</span>
                        <span class="mi chev">expand_more</span>
                    </button>
                </div>
                <div class="tn-right">
                    <div class="theme-toggle">
                        <div class="theme-toggle-btn" :class="{ on: theme === 'light' }" @click="setTheme('light')"
                            title="Light" tabindex="0" @keydown.enter.space="setTheme('light')">
                            <span class="mi">wb_sunny</span>
                        </div>
                        <div class="theme-toggle-btn" :class="{ on: theme === 'dark' }" @click="setTheme('dark')"
                            title="Dark" tabindex="0" @keydown.enter.space="setTheme('dark')">
                            <span class="mi">nights_stay</span>
                        </div>
                    </div>
                    <button class="hdr-btn notif-btn" @click.stop="toggleNotif">
                        <span class="mi notif-icon">notifications</span>
                        <span v-if="unreadCount > 0" class="notif-dot">{{ unreadCount }}</span>
                    </button>
                    <button class="hdr-btn" @click="openSettings">
                        <span class="mi">settings</span>
                    </button>
                    <div class="av-btn" @click="openProfile" tabindex="0" @keydown.enter.space="openProfile">MK</div>
                </div>
            </div>

            <!-- MAIN CONTENT -->
            <main class="main">
                <!-- Universal Header - Now acts as the unified context bar -->
                <div class="m-head">
                    <div class="m-head-left">
                        <button class="hdr-btn menu-btn" @click="toggleSidebar">
                            <span class="mi">menu</span>
                        </button>

                        <!-- Interactive Dynamic Breadcrumb -->
                        <nav class="breadcrumb" style="display: flex; align-items: center; gap: 8px;">
                            <!-- 1. Menu Overlay Open: Show what menu is being browsed -->
                            <template v-if="submenuOpen && activeModuleName">
                                <!-- <span class="bc-link" v-if="activeScreen" @click="closeSubmenu()">Back to {{
                                    activeScreen }}</span> -->

                            </template>

                            <!-- 2. Menu Closed, Inside a Screen: Show safe path -->
                            <template v-else-if="activeScreen">
                                <span class="bc-link" @click="openSubmenu(currentAppModule)">{{ currentAppModuleName
                                    }}</span>
                                <!--<span style="color:var(--tx3)">/</span>
                                <strong class="bc-current">{{ activeScreen }}</strong>-->
                            </template>

                            <!-- 3. Base Dashboard -->
                            <template v-else>
                                <strong class="bc-current">Dashboard</strong>
                            </template>
                        </nav>

                        <!-- TABS INTEGRATED DIRECTLY INTO HEADER (Always visible when a module is active) -->
                        <div class="m-head-divider" v-if="activeModule"></div>
                        <div class="sm-tabs" v-if="activeModule">
                            <div v-for="tab in smTabs" :key="tab.key" class="sm-tab" :class="{ on: smTab === tab.key }"
                                @click="smTab = tab.key; submenuOpen = true" tabindex="0"
                                @keydown.enter.space="smTab = tab.key; submenuOpen = true">
                                <span class="mi tab-icon">{{ tab.icon }}</span>
                                <span class="tab-text">{{ tab.label }}</span>
                            </div>
                        </div>
                    </div>

                    <div class="hdr-right">
                        <!-- SEARCH INTEGRATED DIRECTLY INTO HEADER (Always visible when a module is active) -->
                        <div class="sm-search-inline" v-if="activeModule">
                            <span class="mi">search</span>
                            <input ref="smSearchRef" v-model="smQuery" type="text" placeholder="Filter screens…"
                                @focus="submenuOpen = true" />
                        </div>

                        <!-- Main Headers Actions -->
                        <div class="m-head-actions">
                            <div class="theme-toggle">
                                <div class="theme-toggle-btn" :class="{ on: theme === 'light' }"
                                    @click="setTheme('light')" title="Light" tabindex="0"
                                    @keydown.enter.space="setTheme('light')">
                                    <span class="mi">wb_sunny</span>
                                </div>
                                <div class="theme-toggle-btn" :class="{ on: theme === 'dark' }"
                                    @click="setTheme('dark')" title="Dark" tabindex="0"
                                    @keydown.enter.space="setTheme('dark')">
                                    <span class="mi">nights_stay</span>
                                </div>
                            </div>
                            <div class="hdr-divider" />
                            <button class="hdr-btn notif-btn" @click.stop="toggleNotif">
                                <span class="mi notif-icon">notifications</span>
                                <span v-if="unreadCount > 0" class="notif-dot">{{ unreadCount }}</span>
                            </button>
                            <button class="hdr-btn" @click="openSettings">
                                <span class="mi">settings</span>
                            </button>
                            <div class="hdr-divider" />
                            <div class="av-btn" @click="openProfile" tabindex="0" @keydown.enter.space="openProfile">MK
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Dashboard Body -->
                <RouterView />
                <div class="m-body" v-if="RouterFlag">
                    <!-- Favourites Section -->
                    <div class="sm-fav-section sm-bg-0" v-if="specificFav.length > 0">
                        <div class="sm-sec-hd">
                            <div class="sm-sec-icon warn">
                                <span class="mi">star</span>
                            </div>
                            <div class="sm-sec-title">Favourite Screens</div>
                            <div class="sm-sec-chip">{{ specificFav.length }} saved</div>
                            <div class="sm-sec-line" />
                            <div class="sm-view-toggle">
                                <button class="sm-view-btn" :class="{ on: smViewMode === 'grid' }"
                                    @click="smViewMode = 'grid'" title="Grid view">
                                    <span class="mi">grid_view</span>
                                </button>
                                <button class="sm-view-btn" :class="{ on: smViewMode === 'table' }"
                                    @click="smViewMode = 'table'" title="Table view">
                                    <span class="mi">table_rows</span>
                                </button>
                            </div>
                        </div>
                        <div :class="smViewMode === 'grid' ? 'sm-fav-grid' : 'sm-fav-table-modern'">
                            <div v-for="(x, idx) in specificFav" :key="x.screen" class="basket-card"
                                :class="{ 'table-row': smViewMode === 'table' }" :style="getCardStyle(idx)"
                                @click="selectScreen(x)" tabindex="0" @keydown.enter.space="selectScreen(x)">
                                <div class="basket-card-glow"></div>
                                <div class="basket-card-header">
                                    <div class="basket-icon-wrapper">
                                        <span class="mi">{{ x.icon }}</span>
                                    </div>
                                    <div class="basket-title-wrapper">
                                        <h3 class="basket-title">
                                            {{ x.screen && x.screen.length>20 ? x.screen.slice(0,20)+'....' : x.screen}}
                                        </h3>
                                        <p class="basket-subtitle">{{ x.sub }}</p>
                                    </div>
                                </div>
                                <div class="basket-card-footer">
                                    <button class="basket-star-btn" :class="{ 'is-saved': isFav(x) }"
                                        @click.stop="toggleFav(x)">
                                        <span class="mi">{{ isFav(x) ? 'star' : 'star_border' }}</span>
                                        <span class="btn-text">{{ isFav(x) ? 'Favourite' : 'Favourite' }}</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div v-else class="sm-empty" style="margin-top: 80px;">
                        <div class="empty-icon-wrap">
                            <span class="mi">star_border</span>
                        </div>
                        <p class="empty-title">No favourite screens yet</p>
                        <p class="empty-sub">Click ? on any screen to save it here for quick access.</p>
                    </div>
                </div>

                <!-- FULL-PAGE SUBMENU OVERLAY -->
                <div class="submenu-overlay" :class="{ open: submenuOpen }"
                    :style="{ backgroundImage: `url(${background})` }">

                    <div class="sm-body" :class="'view-' + smViewMode">
                        <Transition name="tab-slide" mode="out-in">
                            <div :key="smAnimKey" class="sm-body-inner">

                                <!-- Favourites tab -->
                                <template v-if="smTab === 'Fav'">
                                    <div class="sm-fav-section sm-bg-0" v-if="smFavLinks.length">
                                        <div class="sm-sec-hd">
                                            <div class="sm-sec-icon warn"><span class="mi">star</span></div>
                                            <div class="sm-sec-title">Favourites</div>
                                            <div class="sm-sec-chip">{{ smFavLinks.length }}</div>
                                            <div class="sm-sec-line" />
                                            <div class="sm-view-toggle">
                                                <button class="sm-view-btn" :class="{ on: smViewMode === 'grid' }"
                                                    @click="smViewMode = 'grid'" title="Grid view">
                                                    <span class="mi">grid_view</span>
                                                </button>
                                                <button class="sm-view-btn" :class="{ on: smViewMode === 'table' }"
                                                    @click="smViewMode = 'table'" title="Table view">
                                                    <span class="mi">table_rows</span>
                                                </button>
                                            </div>
                                        </div>
                                        <div :class="smViewMode === 'grid' ? 'sm-fav-grid' : 'sm-fav-table-modern'">
                                            <div v-for="(x, idx) in smFavLinks" :key="x.screen" class="basket-card"
                                                :class="{ 'table-row': smViewMode === 'table' }"
                                                :style="getCardStyle(idx)" @click="selectScreen(x)" tabindex="0"
                                                @keydown.enter.space="selectScreen(x)">
                                                <template v-if="smViewMode === 'grid'">
                                                    <div class="basket-card-glow"></div>
                                                    <div class="basket-card-header">
                                                        <div class="basket-icon-wrapper"><span class="mi">{{ x.icon
                                                                }}</span></div>
                                                        <div class="basket-title-wrapper">
                                                            <h3 class="basket-title">{{ x.screen }}</h3>
                                                        </div>
                                                    </div>
                                                    <div class="basket-card-footer">
                                                        <span class="basket-type-badge" :class="x.sub.toLowerCase()">{{
                                                            x.sub }}</span>
                                                        <button class="basket-star-btn is-saved"
                                                            @click.stop="toggleFav(x)">
                                                            <span class="mi">star</span><span class="btn-text">Favourite
                                                            </span>
                                                        </button>
                                                    </div>
                                                </template>
                                                <template v-else>
                                                    <div class="table-content-left">
                                                        <div class="table-icon-box"><span class="mi">{{ x.icon }}</span>
                                                        </div>
                                                        <div class="table-info">
                                                            <span class="table-label">{{ x.screen }}</span>
                                                            <span class="table-sub">Saved module</span>
                                                        </div>
                                                    </div>
                                                    <div class="table-actions">
                                                        <button class="table-star-btn is-saved"
                                                            @click.stop="toggleFav(x)">
                                                            <span class="mi">star</span>
                                                        </button>
                                                    </div>
                                                </template>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-else class="sm-empty">
                                        <div class="empty-icon-wrap"><span class="mi">star_border</span></div>
                                        <p class="empty-title">No favourites yet</p>
                                        <p class="empty-sub">Star screens to pin them here.</p>
                                    </div>
                                </template>

                                <!-- Reports tab -->
                                <template v-if="smTab === 'Report'">
                                    <div class="sm-fav-section sm-bg-3" v-if="smReports.length > 0">
                                        <div class="sm-sec-hd">
                                            <!-- <div class="sm-sec-icon inf"><span class="mi">assessment</span></div> -->
                                            <!-- <div class="sm-sec-title">Reports</div> -->
                                            <!-- <div class="sm-sec-chip inf">{{ smReports.length }}</div> -->
                                            <div class="sm-sec-line" />
                                            <div class="sm-view-toggle">
                                                <button class="sm-view-btn" :class="{ on: smViewMode === 'grid' }"
                                                    @click="smViewMode = 'grid'" title="Grid view">
                                                    <span class="mi">grid_view</span>
                                                </button>
                                                <button class="sm-view-btn" :class="{ on: smViewMode === 'table' }"
                                                    @click="smViewMode = 'table'" title="Table view">
                                                    <span class="mi">table_rows</span>
                                                </button>
                                            </div>
                                        </div>
                                        <div :class="smViewMode === 'grid' ? 'sm-fav-grid' : 'sm-fav-table-modern'">
                                            <div v-for="(x, idx) in smReports" :key="x.screen" class="basket-card"
                                                :class="{ 'table-row': smViewMode === 'table' }"
                                                :style="getCardStyle(idx)" @click="selectScreen(x)" tabindex="0"
                                                @keydown.enter.space="selectScreen(x)">
                                                <template v-if="smViewMode === 'grid'">
                                                    <div class="basket-card-glow"></div>
                                                    <div class="basket-card-header">
                                                        <div class="basket-icon-wrapper"><span class="mi">{{ x.icon
                                                                }}</span></div>
                                                        <div class="basket-title-wrapper">
                                                            <h3 class="basket-title">{{ x.screen }}</h3>
                                                        </div>
                                                    </div>
                                                    <div class="basket-card-footer">
                                                        <!-- <span class="basket-type-badge report">Report</span> -->
                                                        <button class="basket-star-btn"
                                                            :class="{ 'is-saved': isFav(x) }"
                                                            @click.stop="toggleFav(x)">
                                                            <span class="mi">{{ isFav(x) ? 'star' : 'star_border'
                                                                }}</span>
                                                            <span class="btn-text">{{ isFav(x) ? 'Favourite ' :
                                                                'Favourite '
                                                                }}</span>
                                                        </button>
                                                    </div>
                                                </template>
                                                <template v-else>
                                                    <div class="table-content-left">
                                                        <div class="table-icon-box"><span class="mi">{{ x.icon }}</span>
                                                        </div>
                                                        <div class="table-info">
                                                            <span class="table-label">{{ x.screen }}</span>
                                                        </div>
                                                    </div>
                                                    <div class="table-actions">
                                                        <button class="table-star-btn" :class="{ 'is-saved': isFav(x) }"
                                                            @click.stop="toggleFav(x)">
                                                            <span class="mi">{{ isFav(x) ? 'star' : 'star_border'
                                                                }}</span>
                                                        </button>
                                                    </div>
                                                </template>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-else class="sm-empty">
                                        <span class="mi" style="font-size:48px;color:var(--tx4)">search_off</span>
                                        <p>{{ smQuery ? `No reports matching "${smQuery}"` : 'No reports available.' }}
                                        </p>
                                    </div>
                                </template>

                                <!-- Entries tab -->
                                <template v-if="smTab === 'Entry'">
                                    <div class="sm-fav-section sm-bg-7" v-if="smEntries.length > 0">
                                        <div class="sm-sec-hd">
                                            <div class="sm-sec-line" />
                                            <div class="sm-view-toggle">
                                                <button class="sm-view-btn" :class="{ on: smViewMode === 'grid' }"
                                                    @click="smViewMode = 'grid'" title="Grid view">
                                                    <span class="mi">grid_view</span>
                                                </button>
                                                <button class="sm-view-btn" :class="{ on: smViewMode === 'table' }"
                                                    @click="smViewMode = 'table'" title="Table view">
                                                    <span class="mi">table_rows</span>
                                                </button>
                                            </div>
                                        </div>
                                        <div :class="smViewMode === 'grid' ? 'sm-fav-grid' : 'sm-fav-table-modern'">
                                            <div v-for="(x, idx) in smEntries" :key="x.screen" class="basket-card"
                                                :class="{ 'table-row': smViewMode === 'table' }"
                                                :style="getCardStyle(idx)" @click="selectScreen(x)" tabindex="0"
                                                @keydown.enter.space="selectScreen(x)">
                                                <template v-if="smViewMode === 'grid'">
                                                    <div class="basket-card-glow"></div>
                                                    <div class="basket-card-header">
                                                        <div class="basket-icon-wrapper"><span class="mi">{{ x.icon
                                                                }}</span></div>
                                                        <div class="basket-title-wrapper">
                                                            <h3 class="basket-title">{{ x.screen }}</h3>
                                                        </div>
                                                    </div>
                                                    <div class="basket-card-footer">
                                                        <!-- <span class="basket-type-badge entry">Entry</span> -->
                                                        <button class="basket-star-btn"
                                                            :class="{ 'is-saved': isFav(x) }"
                                                            @click.stop="toggleFav(x)">
                                                            <span class="mi">{{ isFav(x) ? 'star' : 'star_border'
                                                                }}</span>
                                                            <span class="btn-text">{{ isFav(x) ? 'Favourite ' :
                                                                'Favourite '
                                                                }}</span>
                                                        </button>
                                                    </div>
                                                </template>
                                                <template v-else>
                                                    <div class="table-content-left">
                                                        <div class="table-icon-box"><span class="mi">{{ x.icon }}</span>
                                                        </div>
                                                        <div class="table-info">
                                                            <span class="table-label">{{ x.screen }}</span>
                                                        </div>
                                                    </div>
                                                    <div class="table-actions">
                                                        <button class="table-star-btn" :class="{ 'is-saved': isFav(x) }"
                                                            @click.stop="toggleFav(x)">
                                                            <span class="mi">{{ isFav(x) ? 'star' : 'star_border'
                                                                }}</span>
                                                        </button>
                                                    </div>
                                                </template>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-else class="sm-empty">
                                        <span class="mi" style="font-size:48px;color:var(--tx4)">search_off</span>
                                        <p>{{ smQuery ? `No entries matching "${smQuery}"` : 'No entries available.' }}
                                        </p>
                                    </div>
                                </template>

                            </div>
                        </Transition>
                    </div>

                    <!-- CLOSE BUTTON BELOW SM-BODY -->
                    <div class="sm-close-footer" v-if="submenuOpen">
                        <button class="sm-close-btn-large" @click="closeSubmenu" title="Close Submenu">
                            <span class="mi">close</span>
                        </button>
                    </div>
                </div>
            </main>
        </div>

        <!-- SETTINGS PANEL -->
        <Transition name="panel">
            <div v-if="settingsPanelOpen" class="settings-panel open">
                <div class="sp-head">
                    <div class="sp-head-left">
                        <div class="sp-head-icon"><span class="mi">settings</span></div>
                        <div>
                            <div class="sp-title">Settings</div>
                            <div class="sp-subtitle">Customize your workspace</div>
                        </div>
                    </div>
                    <button class="hdr-btn" @click="closeAll"><span class="mi">close</span></button>
                </div>
                <div class="sp-body">
                    <div class="sp-sec">
                        <div class="sp-sec-lbl">Theme Mode</div>
                        <div class="sp-theme-row">
                            <div class="sp-theme-opt" :class="{ on: theme === 'light' }" @click="setTheme('light')"
                                tabindex="0" @keydown.enter.space="setTheme('light')">
                                <div class="sp-theme-preview sp-preview-light">
                                    <div class="sp-prev-bar"></div>
                                    <div class="sp-prev-content">
                                        <div class="sp-prev-line"></div>
                                        <div class="sp-prev-line short"></div>
                                    </div>
                                </div>
                                <div class="sp-theme-lbl"><span class="mi">wb_sunny</span> Light<span
                                        v-if="theme === 'light'" class="sp-check"><span
                                            class="mi">check_circle</span></span></div>
                            </div>
                            <div class="sp-theme-opt" :class="{ on: theme === 'dark' }" @click="setTheme('dark')"
                                tabindex="0" @keydown.enter.space="setTheme('dark')">
                                <div class="sp-theme-preview sp-preview-dark">
                                    <div class="sp-prev-bar dark"></div>
                                    <div class="sp-prev-content dark">
                                        <div class="sp-prev-line dark"></div>
                                        <div class="sp-prev-line short dark"></div>
                                    </div>
                                </div>
                                <div class="sp-theme-lbl"><span class="mi">nights_stay</span> Dark<span
                                        v-if="theme === 'dark'" class="sp-check"><span
                                            class="mi">check_circle</span></span></div>
                            </div>
                        </div>
                    </div>
                    <div class="sp-sec">
                        <div class="sp-sec-lbl">Sidebar Style</div>
                        <div class="sp-pill-group">
                            <div class="sp-pill" :class="{ on: navStyle === 'dark' }" @click="setNavStyle('dark')"
                                tabindex="0"><span class="mi">nights_stay</span> Dark</div>
                            <div class="sp-pill" :class="{ on: navStyle === 'light' }" @click="setNavStyle('light')"
                                tabindex="0"><span class="mi">wb_sunny</span> Light</div>
                            <div class="sp-pill" :class="{ on: navStyle === 'accent' }" @click="setNavStyle('accent')"
                                tabindex="0"><span class="mi">palette</span> Accent</div>
                        </div>
                    </div>
                    <div class="sp-sec">
                        <div class="sp-sec-lbl">Navigation Layout</div>
                        <div class="sp-layout-row">
                            <div class="sp-layout-opt" :class="{ on: navMode === 'side' }" @click="setNavMode('side')"
                                tabindex="0">
                                <div class="sp-layout-preview">
                                    <div class="sp-lp-sidebar"></div>
                                    <div class="sp-lp-main">
                                        <div class="sp-lp-topbar"></div>
                                    </div>
                                </div>
                                <span>Sidebar</span>
                            </div>
                            <div class="sp-layout-opt" :class="{ on: navMode === 'top' }" @click="setNavMode('top')"
                                tabindex="0">
                                <div class="sp-layout-preview">
                                    <div class="sp-lp-full">
                                        <div class="sp-lp-topbar full"></div>
                                    </div>
                                </div>
                                <span>Top Bar</span>
                            </div>
                        </div>
                    </div>
                    <div class="sp-sec">
                        <div class="sp-sec-lbl">Accent Color</div>
                        <div class="sp-color-row">
                            <div v-for="c in ACCENTS" :key="c.key" class="sp-color-chip"
                                :class="{ on: accent === c.key }" :style="{ '--chip-color': c.color }"
                                :title="c.label || c.key" @click="setAccent(c.key)" tabindex="0">
                                <div class="sp-color-inner" :style="{ background: c.color }">
                                    <span v-if="accent === c.key" class="mi">check</span>
                                </div>
                                <span class="sp-color-name">{{ c.label || c.key }}</span>
                            </div>
                        </div>
                    </div>
                    <div class="sp-sec">
                        <div class="sp-sec-lbl">Font Size</div>
                        <div class="sp-fs-row">
                            <div v-for="f in FONT_SCALES" :key="f.key" class="sp-fs-btn"
                                :class="{ on: fontSize === f.key }" @click="setFs(f.key)" tabindex="0">
                                <span class="sp-fs-preview" :style="{ fontSize: f.size }">Ag</span>
                                <span class="sp-fs-label">{{ f.label }}</span>
                                <span class="sp-fs-px">{{ f.px }}</span>
                            </div>
                        </div>
                    </div>
                    <div class="sp-sec">
                        <div class="sp-sec-lbl">Display Options</div>
                        <div class="sp-tog-list">
                            <div class="sp-tog-row">
                                <div class="sp-tog-ico-wrap"><span class="mi">fullscreen</span></div>
                                <div class="sp-tog-text">
                                    <div class="sp-tog-lbl">Full Screen</div>
                                    <div class="sp-tog-desc">Immersive mode, hides OS chrome</div>
                                </div>
                                <div class="sp-tog" :class="{ on: isFullscreen }" @click="toggleFS" tabindex="0">
                                    <div class="sp-tog-knob"></div>
                                </div>
                            </div>
                            <div class="sp-tog-row">
                                <div class="sp-tog-ico-wrap"><span class="mi">animation</span></div>
                                <div class="sp-tog-text">
                                    <div class="sp-tog-lbl">Reduce Motion</div>
                                    <div class="sp-tog-desc">Disable transitions & animations</div>
                                </div>
                                <div class="sp-tog" :class="{ on: reduceMotion }" @click="reduceMotion = !reduceMotion"
                                    tabindex="0">
                                    <div class="sp-tog-knob"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="sp-actions-sec">
                        <button class="sp-save-btn" @click="saveAllSettings"><span class="mi">save</span> Save
                            Settings</button>
                        <button class="sp-reset-btn" @click="resetSettings"><span class="mi">restart_alt</span> Reset to
                            Default</button>
                    </div>
                </div>
            </div>
        </Transition>

        <!-- PROFILE PANEL -->
        <Transition name="panel">
            <div v-if="profilePanelOpen" class="profile-panel open">
                <div class="pp-cover">
                    <div class="pp-cover-mesh"></div>
                    <div class="pp-cover-rings">
                        <div class="pp-ring pp-ring-1"></div>
                        <div class="pp-ring pp-ring-2"></div>
                        <div class="pp-ring pp-ring-3"></div>
                    </div>
                    <button class="pp-close-abs" @click="closeAll"><span class="mi">close</span></button>
                </div>
                <div class="pp-user-row">
                    <div class="pp-av-wrap">
                        <div class="pp-av"><span class="pp-av-initials">MK</span></div>
                        <div class="pp-av-status"></div>
                    </div>
                    <div class="pp-user-meta">
                        <div class="pp-name">Manikandan A</div>
                        <div class="pp-role">Developer</div>
                        <div class="pp-org"><span class="mi">apartment</span> Integrated Enterprises</div>
                    </div>
                </div>
                <div class="pp-body">
                    <div class="pp-stats-row">
                        <div class="pp-stat">
                            <div class="pp-stat-val">{{ specificFav.length }}</div>
                            <div class="pp-stat-lbl">Favourites</div>
                        </div>
                        <div class="pp-stat">
                            <div class="pp-stat-val">{{ formattedLinks.length }}</div>
                            <div class="pp-stat-lbl">Modules</div>
                        </div>
                        <div class="pp-stat">
                            <div class="pp-stat-val">{{ totalScreens }}</div>
                            <div class="pp-stat-lbl">Screens</div>
                        </div>
                    </div>
                    <div class="pp-sec">
                        <div class="pp-sec-lbl">Contact</div>
                        <div class="pp-contact-list">
                            <div class="pp-contact-row">
                                <div class="pp-contact-ico blue"><span class="mi">mail</span></div>
                                <div class="pp-contact-info">
                                    <div class="pp-contact-label">Email</div>
                                    <div class="pp-contact-val">mani@enterprise.io</div>
                                </div>
                            </div>
                            <div class="pp-contact-row">
                                <div class="pp-contact-ico green"><span class="mi">phone</span></div>
                                <div class="pp-contact-info">
                                    <div class="pp-contact-label">Phone</div>
                                    <div class="pp-contact-val">+91 98765 43210</div>
                                </div>
                            </div>
                            <div class="pp-contact-row">
                                <div class="pp-contact-ico amber"><span class="mi">location_on</span></div>
                                <div class="pp-contact-info">
                                    <div class="pp-contact-label">Location</div>
                                    <div class="pp-contact-val">Chennai, Tamil Nadu</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button class="pp-logout" @click="triggerLogout">
                        <span class="mi">logout</span> Sign Out
                    </button>
                </div>
            </div>
        </Transition>
    </div>
    <div v-else>
        <RouterView v-if="!loginflag" />
    </div>
</template>

<script setup>
    import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
    // import './navbar.css';
    // import minilogo from '../../assets/minilogo.png';
    // import background from '../../assets/DBBg.png';
    import minilogo from '../assets/minilogo.png';
    import background from '../assets/DBBg.png';
    import '@fontsource/plus-jakarta-sans/300.css';
    import '@fontsource/plus-jakarta-sans/400.css';
    import '@fontsource/plus-jakarta-sans/500.css';
    import '@fontsource/plus-jakarta-sans/600.css';
    import '@fontsource/plus-jakarta-sans/700.css';
    import '@fontsource/plus-jakarta-sans/800.css';
    import '@fontsource/jetbrains-mono/400.css';
    import '@fontsource/jetbrains-mono/500.css';
    import 'material-icons/iconfont/round.css';
    import { iconList, menuConfig, FS_MAP, DEFAULT_SETTINGS, ACCENTS, FONT_SCALES, smTabs, notifs } from './navbar.js';
    import { DPAPI } from "@/services/CommonAPI";
    import { useSettings } from './useSetting.js';
    import { useRouter, useRoute } from 'vue-router';
    // import { registerDynamicRoutes } from '../../router';
    import { registerDynamicRoutes } from '../router';
    const router = useRouter();
    let route;
    try { route = useRoute(); } catch (e) { console.warn("useRoute not available") }

    const {
        theme, navStyle, navMode, accent, fontSize, reduceMotion, smViewMode,
        setTheme, setNavStyle, setNavMode, setAccent, setFs,
        saveAllSettings, resetSettings, initSettings
    } = useSettings();

    const formattedLinks = ref([]);
    const isCollapsed = ref(false);
    const isMobOpen = ref(false);
    const immersiveMode = ref(false);
    const isFullscreen = ref(false);
    const imgflag = ref(false);

    // -- State Split Fix --
    const currentAppModule = ref(''); // Safe layout state (what module contains the open screen)
    const activeModule = ref(""); // Temporary browsing state (what module is active in submenu)
    const activeScreen = ref('');

    const submenuOpen = ref(false);
    const smTab = ref('Entry');
    const smQuery = ref('');
    const smSearchRef = ref(null);

    const settingsPanelOpen = ref(false);
    const profilePanelOpen = ref(false);
    const notifOpen = ref(false);
    const toastVisible = ref(false);
    const toastMsg = ref('');
    let toastTimer = null;
    const smAnimKey = ref(0);
    const favs = ref([]);

    function showToast(msg) {
        toastMsg.value = msg;
        toastVisible.value = true;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastVisible.value = false, 2800);
    }

    // --- RouterFlag Fix: hides Favourites when any screen is active ---
    const RouterFlag = computed(() => activeScreen.value === '');


    // 4. COMPUTED PROPERTIES    
    const filteredNavGroups = computed(() => {
        return formattedLinks.value;
    });

    const activeItem = computed(() => {
        if (formattedLinks.value.length === 0) return null;
        for (let i = 0; i < formattedLinks.value.length; i++) {
            if (formattedLinks.value[i].id === activeModule.value) {
                return formattedLinks.value[i];
            }
        }
        return null;
    });

    const activeModuleName = computed(() => {
        return activeItem.value !== null ? activeItem.value.label : '';
    });

    // Helper safely retrieve the name of the *actual* running App Module (For Breadcrumbs)
    const currentAppModuleName = computed(() => {
        if (!currentAppModule.value || formattedLinks.value.length === 0) return '';
        const mod = formattedLinks.value.find(m => m.id === currentAppModule.value);
        return mod ? mod.label : '';
    });

    const smReports = computed(() => {
        if (activeItem.value === null) return [];
        return smFilter(activeItem.value.reports);
    });

    const smEntries = computed(() => {
        if (activeItem.value === null) return [];
        return smFilter(activeItem.value.entries);
    });

    const smFavLinks = computed(() => {
        if (activeItem.value === null) return [];
        let results = [];
        let links = activeItem.value.allLinks;
        for (let i = 0; i < links.length; i++) {
            if (isFav(links[i].screen)) results.push(links[i]);
        }
        return smFilter(results);
    });

    function smFilter(list) {
        if (smQuery.value === '') return list;
        let result = [];
        let searchText = smQuery.value.toLowerCase();
        for (let i = 0; i < list.length; i++) {
            let item = list[i];
            if (item.screen.toLowerCase().includes(searchText)) {
                result.push(item);
            }
        }
        return result;
    }

    const specificFav = computed(() => {
        let results = [];
        if (!formattedLinks.value) return results;
        for (let i = 0; i < formattedLinks.value.length; i++) {
            let links = formattedLinks.value[i].allLinks;


            if (links && Array.isArray(links)) {
                for (let j = 0; j < links.length; j++) {
                    console.log(links[j]);
                    if (isFav(links[j])) results.push(links[j]);
                }
            }
        }
        return results;
    });

    const totalScreens = computed(() => {
        let count = 0;
        for (let i = 0; i < formattedLinks.value.length; i++) {
            count = count + formattedLinks.value[i].allLinks.length;
        }
        return count;
    });

    const hasOverlay = computed(() => {
        if (settingsPanelOpen.value === true) return true;
        if (profilePanelOpen.value === true) return true;
        if (isMobOpen.value === true) return true;
        return false;
    });

    const appClasses = computed(() => ({
        'top-mode': navMode.value === 'top',
        'collapsed': isCollapsed.value,
        'mob-open': isMobOpen.value,
        'has-overlay': hasOverlay.value,
        'is-immersive': immersiveMode.value
    }));

    const unreadCount = computed(() => {
        let count = 0;
        for (let i = 0; i < notifs.value.length; i++) {
            if (notifs.value[i].unread === true) count++;
        }
        return count;
    });

    // --- Page Refresh State Tracking logic ---
    function syncStateFromRoute() {
        if (!route || !route.path) return;

        // Reset if we're hitting root
        if (route.path === '/' || route.path === '/dashboard') {
            currentAppModule.value = "";
            activeScreen.value = "";
            if (!submenuOpen.value) activeModule.value = "";
            return;
        }

        if (formattedLinks.value.length === 0) return;

        const pathLower = route.path.toLowerCase();
        for (let i = 0; i < formattedLinks.value.length; i++) {
            const mod = formattedLinks.value[i];
            for (let j = 0; j < mod.allLinks.length; j++) {
                const link = mod.allLinks[j];
                const screenNoSpace = (link.screen || '').replace(/\s+/g, '').toLowerCase();
                const routeNameLower = (link.route || '').toLowerCase();

                if (
                    (route.name && route.name === link.route) ||
                    (routeNameLower && pathLower.includes(routeNameLower)) ||
                    (screenNoSpace && pathLower.includes(screenNoSpace))
                ) {
                    currentAppModule.value = mod.id;
                    activeScreen.value = link.screen;
                    if (!submenuOpen.value) {
                        activeModule.value = mod.id;
                    }
                    return;
                }
            }
        }
        const storedAppMod = sessionStorage.getItem('nav_app_module');
        const storedScreen = sessionStorage.getItem('nav_active_screen');
        if (storedAppMod && storedScreen && !activeScreen.value) {
            currentAppModule.value = storedAppMod;
            activeScreen.value = storedScreen;
            if (!submenuOpen.value) activeModule.value = storedAppMod;
        }
    }

    watch(() => route?.path, () => {
        syncStateFromRoute();
    });

    onMounted(async () => {
        initSettings();
        const storedLoginState = sessionStorage.getItem('isLoggedIn');
        console.log(storedLoginState);


        const earlyMod = sessionStorage.getItem('nav_app_module');
        const earlyScreen = sessionStorage.getItem('nav_active_screen');
        if (earlyMod && earlyScreen) {
            currentAppModule.value = earlyMod;
            activeScreen.value = earlyScreen;
            activeModule.value = earlyMod;
        }

        const payload = { Emp_Id: "M00701" };

        try {
            const response = await DPAPI({
                con: "SD001CN-DDE5D82AA53BCA8C749DB8DC8B41D480",
                action: "MenuNavbar",
                process: "TopSideNav",
                payload
            });
            const rawData = response.PayLoad || response || [];
            const data = buildNavFromAPI(rawData);
            sessionStorage.setItem('menuData', JSON.stringify(rawData));
            formattedLinks.value = data;
            const allLinksFlat = data.flatMap(module => module.allLinks);
            console.log(allLinksFlat);
            sessionStorage.setItem('user_menu_links', JSON.stringify(allLinksFlat));
            registerDynamicRoutes(allLinksFlat);
            // syncStateFromRoute();

        } catch (error) {
            console.error("Failed to load navigation data:", error);
        }

        try {
            const retriveResponse = await DPAPI({
                con: "SD001CN-DDE5D82AA53BCA8C749DB8DC8B41D480",
                action: "MenuNavbar",
                process: "RetriveFavourites",
                payload
            })
            favs.value = retriveResponse.PayLoad;
        } catch (error) { }

        document.addEventListener('keydown', onKeydown);
        document.addEventListener('fullscreenchange', () => {
            if (!document.fullscreenElement) isFullscreen.value = false;
        });
    });
    const loginflag = ref(false)
    watch(() => route?.path, (newPath) => {
        if (newPath === '/' || newPath === '/login') {
            loginflag.value = false;
        }
        else {
            loginflag.value = sessionStorage.getItem('isLoggedIn') === 'true';
        }

        syncStateFromRoute();
    }, { immediate: true }); // added immediate: true to catch the very first load
    onUnmounted(() => {
        document.removeEventListener('keydown', onKeydown);
        clearTimeout(toastTimer);
    });

    function buildNavFromAPI(apiData) {
        if (!apiData) return [];
        let resultNav = [];

        for (let i = 0; i < apiData.length; i++) {
            let main = apiData[i];
            let mainName = main.Menu_Name;
            if (!mainName) continue;

            let key = mainName.toUpperCase();
            let config = menuConfig[key] || { icon: 'folder', desc: 'No description available' };

            let subMenusList = main.SubMenus || [];
            let entryLinks = [];
            let reportLinks = [];
            let allModuleLinks = [];

            for (let j = 0; j < subMenusList.length; j++) {
                let sub = subMenusList[j];
                let subCategory = (sub.Menu_Name || 'Misc').trim();
                let childrenList = sub.Children || '';

                for (let k = 0; k < childrenList.length; k++) {
                    let child = childrenList[k];
                    let screenName = child.Menu_Name;
                    const randomIcon = iconList[Math.floor(Math.random() * iconList.length)].icon;
                    let newLink = {
                        id: child.Menu_Id,
                        Parent_Menu_Id: main.Menu_Id,
                        screen: screenName,
                        icon: randomIcon,
                        route: child.Component_Key || '',
                        menu_path: child.Menu_Path || '',
                        sub: subCategory
                    };

                    allModuleLinks.push(newLink);
                    if (subCategory === 'Entry') entryLinks.push(newLink);
                    else if (subCategory === 'Report') reportLinks.push(newLink);
                }
            }

            if (subMenusList.length > 0) {
                resultNav.push({
                    id: mainName.toLowerCase().replace(/ /g, '_'),
                    label: mainName,
                    icon: config.icon,
                    desc: config.desc,
                    entries: entryLinks,
                    reports: reportLinks,
                    allLinks: allModuleLinks
                });
            }
        }
        return resultNav;
    }

    function getCardStyle(idx) { return { '--i': idx }; }

    function selectScreen(screenName) {

        const targetPath = screenName.route.startsWith('/') ? screenName.route : `/${screenName.route}`;


        router.push({ path: targetPath }).catch((err) => {

            if (err.name !== 'NavigationDuplicated') {
                console.error("Router error:", err);
            }
        });


        currentAppModule.value = activeModule.value;
        activeScreen.value = screenName.screen;

        sessionStorage.setItem('nav_app_module', currentAppModule.value);
        sessionStorage.setItem('nav_active_screen', activeScreen.value);

        submenuOpen.value = false;
        isMobOpen.value = false;
        showToast(`Opening ${screenName.screen}`);
    }

    function goHome() {
        activeModule.value = "";
        currentAppModule.value = "";
        activeScreen.value = "";

        sessionStorage.removeItem('nav_app_module');
        sessionStorage.removeItem('nav_active_screen');

        closeSubmenu();
        router.push('/home').catch(() => { });
    }

    function isFav(menuItem) {
        if (!menuItem || !Array.isArray(favs.value)) return false;
        const targetParentId = menuItem.Parent_Menu_Id;
        const targetMenuId = menuItem.id;
        return favs.value.some((f) => f.Menu_Id == targetMenuId);
    }

    async function toggleFav(menuItem) {



        if (!Array.isArray(favs.value)) favs.value = [];
        const screenName = menuItem.screen;
        const targetParentId = menuItem.Parent_Menu_Id;
        const targetMenuId = menuItem.id;

        const payload = { Emp_Id: "M00701", Parent_Menu_Id: targetParentId, Menu_Id: targetMenuId };

        try {
            const response = await DPAPI({
                con: "SD001CN-DDE5D82AA53BCA8C749DB8DC8B41D480",
                action: "MenuNavbar",
                process: "Favourites",
                payload: payload
            });


            if (response?.Mess === "Inserted Successfully") {

                favs.value = [...favs.value, { Menu_Name: screenName, Parent_Menu_Id: targetParentId, Menu_Id: targetMenuId }];
                showToast(`"${screenName}" added.`);
            } else if (response?.Mess === "Removed Successfully") {
                favs.value = favs.value.filter(f => String(f.Menu_Id) !== String(targetMenuId));
                showToast(`"${screenName}" removed.`);
            }
        } catch (error) {
            console.error("API error:", error);
        }
    }

    function openSubmenu(id) {
        activeModule.value = id; // Menu is open and browsing elsewhere
        smTab.value = 'Entry';
        smQuery.value = '';
        submenuOpen.value = true;
        immersiveMode.value = false;
        if (window.innerWidth <= 768) isMobOpen.value = false;
    }

    function closeSubmenu() {
        submenuOpen.value = false;

        // --- Module Revert Fix ---
        if (activeScreen.value) {
            // Revert background highlighted activeModule back to the component safely mounted underneath!
            activeModule.value = currentAppModule.value;
        } else {
            activeModule.value = null;
        }

        isMobOpen.value = false;
        immersiveMode.value = false;
    }

    function exitImmersive() {
        immersiveMode.value = false;
        if (activeModule.value) {
            submenuOpen.value = true;
        }
    }

    function toggleSidebar() {
        if (window.innerWidth <= 768) {
            isMobOpen.value = !isMobOpen.value;
            if (isMobOpen.value) submenuOpen.value = false;
        } else {
            isCollapsed.value = !isCollapsed.value;
        }
    }

    function closeAll() {
        submenuOpen.value = false;
        settingsPanelOpen.value = false;
        profilePanelOpen.value = false;
        notifOpen.value = false;
        isMobOpen.value = false;
        immersiveMode.value = false;

        if (activeScreen.value) {
            activeModule.value = currentAppModule.value;
        } else {
            activeModule.value = null;
        }
    }

    function openSettings() { settingsPanelOpen.value = true; }
    function openProfile() { closeAll(); profilePanelOpen.value = true; }
    function toggleNotif() { notifOpen.value = !notifOpen.value; }
    function readNotif(i) { notifs.value[i].unread = false; }

    function markAllRead() {
        for (let i = 0; i < notifs.value.length; i++) notifs.value[i].unread = false;
        showToast('All notifications marked as read.');
    }

    function onAppClick(e) {
        if (notifOpen.value && !e.target.closest('.notif-drop') && !e.target.closest('.notif-btn')) {
            notifOpen.value = false;
        }
    }

    function onKeydown(e) {
        if (e.key === 'Escape') closeAll();
    }


    function triggerLogout() {
        closeAll();
        sessionStorage.setItem('isLoggedIn', 'false');
        loginflag.value = false;
        showToast('Signing out securely…');
        router.push('/login');
    }

    function toggleFS() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen?.();
            isFullscreen.value = true;
        } else {
            document.exitFullscreen?.();
            isFullscreen.value = false;
        }
    }

    watch(smTab, () => smAnimKey.value++);
    watch(isCollapsed, (v) => { imgflag.value = v });
</script>

<style scoped src="./navbar.css">

</style>