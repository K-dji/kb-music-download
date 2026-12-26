Object.assign(window.__MP_TPL__, {
  "components/app-bar/index": function(data, rt, scope) {
  let out = '';
  scope = scope || {};
    out += "<div" + " class=\"" + "bar" + "\"" + " style=\"" + rt.s("padding-top: " + rt.s(rt.x("statusBarHeight", data, scope)) + "px; height: " + rt.s(rt.x("barHeight", data, scope)) + "px;") + "\"" + ">";
    out += "<div" + " class=\"" + "bar__inner" + "\"" + " style=\"" + rt.s("height: " + rt.s(rt.x("navBarHeight", data, scope)) + "px; padding-right: " + rt.s(rt.x("capsuleRight", data, scope)) + "px;") + "\"" + ">";
    if (rt.x("back", data, scope)) {
      out += "<div" + " class=\"" + "bar__btn bar__btn--edge" + "\"" + " data-ev-tap=\"onBack\"" + ">";
      out += "<div" + " class=\"" + "ic-back" + "\"" + ">";
      out += "</div>";
      out += "</div>";
    }
    out += "<div" + " class=\"" + "bar__btn bar__btn--edge" + "\"" + " data-ev-tap=\"onMenu\"" + ">";
    out += "<div" + " class=\"" + "ic-menu" + "\"" + ">";
    out += "<div" + " class=\"" + "ic-menu__line" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "ic-menu__line" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "ic-menu__line" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "brand" + "\"" + " data-ev-tap=\"onHome\"" + ">";
    out += "<div" + " class=\"" + "brand__mark" + "\"" + ">";
    out += "<div" + " class=\"" + "brand__wave" + "\"" + ">";
    out += "<div" + " class=\"" + "brand__bar" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "brand__bar brand__bar--sh" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "brand__bar brand__bar--mid" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "brand__text" + "\"" + ">";
    out += "<span" + " class=\"" + "brand__name" + "\"" + ">";
    out += "Meting";
    out += "</span>";
    if (rt.x("!isSmall", data, scope)) {
      out += "<span" + " class=\"" + "brand__em" + "\"" + ">";
      out += "Player";
      out += "</span>";
    }
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "bar__btn bar__btn--search" + "\"" + " data-ev-tap=\"onSearch\"" + ">";
    out += "<div" + " class=\"" + "ic-search-local" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "bar__spacer" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    if (rt.x("!noPlaceholder", data, scope)) {
      out += "<div" + " class=\"" + "bar__placeholder" + "\"" + " style=\"" + rt.s("height: " + rt.s(rt.x("placeholderHeight", data, scope)) + "px;") + "\"" + ">";
      out += "</div>";
    }
  return out;
},
  "components/app-drawer/index": function(data, rt, scope) {
  let out = '';
  scope = scope || {};
    if (rt.x("show", data, scope)) {
      out += "<div" + " class=\"" + "drawer" + "\"" + ">";
      out += "<div" + " class=\"" + "drawer__mask" + "\"" + " data-ev-tap=\"onClose\"" + ">";
      out += "</div>";
      out += "<div" + " class=\"" + "drawer__panel" + "\"" + " data-ev-tap=\"noop\"" + " style=\"" + rt.s("padding-top: " + rt.s(rt.x("statusBarHeight + 24", data, scope)) + "px;") + "\"" + ">";
      out += "<div" + " class=\"" + "drawer__head" + "\"" + ">";
      out += "<div" + " class=\"" + "drawer__mark" + "\"" + ">";
      out += "<div" + " class=\"" + "wave" + "\"" + ">";
      out += "<div" + " class=\"" + "wave__bar" + "\"" + ">";
      out += "</div>";
      out += "<div" + " class=\"" + "wave__bar wave__bar--hi" + "\"" + ">";
      out += "</div>";
      out += "<div" + " class=\"" + "wave__bar wave__bar--mid" + "\"" + ">";
      out += "</div>";
      out += "</div>";
      out += "</div>";
      out += "<div" + " class=\"" + "drawer__id" + "\"" + ">";
      out += "<span" + " class=\"" + "drawer__name" + "\"" + ">";
      out += "Meting Player";
      out += "</span>";
      out += "<span" + " class=\"" + "drawer__sub" + "\"" + ">";
      out += "多音源在线音乐播放器 · " + rt.e(rt.x("version", data, scope));
      out += "</span>";
      out += "</div>";
      out += "</div>";
      out += "<div" + " class=\"" + "drawer__list" + "\"" + ">";
      {
        const __prevScope = scope;
        const __src_0_0 = rt.x("items", data, scope);
        scope = Object.assign({}, scope);
        for (const index of rt.keys(__src_0_0)) {
          scope["item"] = rt.at(__src_0_0, index);
          scope["index"] = index;
          out += "<div" + " class=\"" + rt.s("drawer__item " + rt.s(rt.x("active === item.key ? 'is-on' : ''", data, scope))) + "\"" + " data-index=\"" + rt.s(rt.s(rt.x("index", data, scope))) + "\"" + " data-ev-tap=\"onNav\"" + ">";
          out += "<span" + " class=\"" + "drawer__label" + "\"" + ">";
          out += rt.e(rt.x("item.label", data, scope));
          out += "</span>";
          if (rt.x("active === item.key", data, scope)) {
            out += "<div" + " class=\"" + "drawer__dot" + "\"" + ">";
            out += "</div>";
          }
          out += "</div>";
        }
        scope = __prevScope;
      }
      out += "</div>";
      out += "<div" + " class=\"" + "drawer__foot" + "\"" + ">";
      out += "<span" + " class=\"" + "drawer__foot-text" + "\"" + ">";
      out += "本地播放器";
      out += "</span>";
      out += "<span" + " class=\"" + "drawer__foot-sub" + "\"" + ">";
      out += "队列、收藏与搜索历史只存在本机";
      out += "</span>";
      out += "</div>";
      out += "</div>";
      out += "</div>";
    }
  return out;
},
  "components/empty-state/index": function(data, rt, scope) {
  let out = '';
  scope = scope || {};
    out += "<div" + " class=\"" + "empty" + "\"" + ">";
    out += "<div" + " class=\"" + "empty__badge" + "\"" + ">";
    out += "<div" + " class=\"" + "empty__wave" + "\"" + ">";
    out += "<div" + " class=\"" + "empty__bar" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "empty__bar empty__bar--hi" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "empty__bar empty__bar--mid" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "<span" + " class=\"" + "empty__title" + "\"" + ">";
    out += rt.e(rt.x("title", data, scope));
    out += "</span>";
    if (rt.x("desc", data, scope)) {
      out += "<span" + " class=\"" + "empty__desc" + "\"" + ">";
      out += rt.e(rt.x("desc", data, scope));
      out += "</span>";
    }
    if (rt.x("action", data, scope)) {
      out += "<div" + " class=\"" + "empty__action" + "\"" + " data-ev-tap=\"onAction\"" + ">";
      out += rt.e(rt.x("action", data, scope));
      out += "</div>";
    }
    out += "</div>";
  return out;
},
  "components/mini-player/index": function(data, rt, scope) {
  let out = '';
  scope = scope || {};
    out += "<div" + " class=\"" + rt.s("mini " + rt.s(rt.x("item ? '' : 'mini--empty'", data, scope)) + " " + rt.s(rt.x("aboveTab ? '' : 'mini--flat'", data, scope))) + "\"" + " data-ev-tap=\"onOpen\"" + ">";
    out += "<div" + " class=\"" + "mini__progress" + "\"" + ">";
    out += "<div" + " class=\"" + "mini__bar" + "\"" + " style=\"" + rt.s("width: " + rt.s(rt.x("item ? progress : 0", data, scope)) + "%") + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "mini__art" + "\"" + " style=\"" + rt.s(rt.s(rt.x("item ? item.coverStyle : ''", data, scope))) + "\"" + ">";
    if (rt.x("item && item.cover && !failed", data, scope)) {
      out += "<img" + " class=\"" + "cover__img" + "\"" + " src=\"" + rt.s(rt.s(rt.x("item.cover", data, scope))) + "\"" + " data-ev-error=\"onCoverError\"" + " style=\"object-fit:cover;\"" + ">";
    }
    out += "<span" + " class=\"" + "cover__initial" + "\"" + ">";
    out += rt.e(rt.x("item.initial", data, scope));
    out += "</span>";
    out += "<div" + " class=\"" + "mini__logo" + "\"" + ">";
    out += "<div" + " class=\"" + "mini__logo-bar" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "mini__logo-bar mini__logo-bar--hi" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "mini__logo-bar mini__logo-bar--mid" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "mini__text" + "\"" + ">";
    out += "<span" + " class=\"" + "mini__title" + "\"" + ">";
    out += rt.e(rt.x("item ? item.name : '还没有播放'", data, scope));
    out += "</span>";
    out += "<span" + " class=\"" + "mini__sub" + "\"" + ">";
    out += rt.e(rt.x("item ? item.artist : '去首页挑一首'", data, scope));
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + rt.s("mini__play " + rt.s(rt.x("loading ? 'is-loading' : ''", data, scope))) + "\"" + " data-ev-tap=\"onToggle\"" + ">";
    if (rt.x("loading", data, scope)) {
      out += "<div" + " class=\"" + "mini__spin" + "\"" + ">";
      out += "</div>";
    }
    out += "<div" + " class=\"" + "ic-pause" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "ic-play" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "mini__queue" + "\"" + " data-ev-tap=\"onQueue\"" + ">";
    out += "<div" + " class=\"" + "ic-queue" + "\"" + ">";
    out += "</div>";
    if (rt.x("queueCount > 0", data, scope)) {
      out += "<span" + " class=\"" + "mini__count" + "\"" + ">";
      out += rt.e(rt.x("queueCount", data, scope));
      out += "</span>";
    }
    out += "</div>";
    out += "</div>";
  return out;
},
  "components/song-item/index": function(data, rt, scope) {
  let out = '';
  scope = scope || {};
    out += "<div" + " class=\"" + rt.s("track " + rt.s(rt.x("active ? 'track--on' : ''", data, scope))) + "\"" + " data-ev-tap=\"onTap\"" + ">";
    if (rt.x("showIndex", data, scope)) {
      out += "<div" + " class=\"" + "track__index" + "\"" + ">";
      if (rt.x("active && playing", data, scope)) {
        out += "<div" + " class=\"" + "eq" + "\"" + ">";
        out += "<div" + " class=\"" + "eq__bar" + "\"" + ">";
        out += "</div>";
        out += "<div" + " class=\"" + "eq__bar" + "\"" + ">";
        out += "</div>";
        out += "<div" + " class=\"" + "eq__bar" + "\"" + ">";
        out += "</div>";
        out += "</div>";
      }
      out += "<span" + ">";
      out += rt.e(rt.x("item.indexLabel", data, scope));
      out += "</span>";
      out += "</div>";
    }
    if (rt.x("showCover", data, scope)) {
      out += "<div" + " class=\"" + "track__art" + "\"" + " style=\"" + rt.s(rt.s(rt.x("item.coverStyle", data, scope))) + "\"" + ">";
      if (rt.x("item.cover && !failed", data, scope)) {
        out += "<img" + " class=\"" + "cover__img" + "\"" + " src=\"" + rt.s(rt.s(rt.x("item.cover", data, scope))) + "\"" + " data-ev-error=\"onCoverError\"" + " style=\"object-fit:cover;\"" + ">";
      }
      out += "<span" + " class=\"" + "cover__initial" + "\"" + ">";
      out += rt.e(rt.x("item.initial", data, scope));
      out += "</span>";
      out += "</div>";
    }
    out += "<div" + " class=\"" + "track__main" + "\"" + ">";
    out += "<span" + " class=\"" + "track__name" + "\"" + ">";
    out += rt.e(rt.x("item.name", data, scope));
    out += "</span>";
    out += "<div" + " class=\"" + "track__meta" + "\"" + ">";
    out += "<span" + " class=\"" + "track__artist" + "\"" + ">";
    out += rt.e(rt.x("item.artist", data, scope));
    out += "</span>";
    if (rt.x("item.album", data, scope)) {
      out += "<span" + " class=\"" + "track__album" + "\"" + ">";
      out += "· " + rt.e(rt.x("item.album", data, scope));
      out += "</span>";
    }
    out += "</div>";
    out += "</div>";
    if (rt.x("item.durationText", data, scope)) {
      out += "<span" + " class=\"" + "track__time" + "\"" + ">";
      out += rt.e(rt.x("item.durationText", data, scope));
      out += "</span>";
    }
    out += "<div" + " class=\"" + "track__more" + "\"" + ">";
    out += "›";
    out += "</div>";
    out += "</div>";
  return out;
},
  "custom-tab-bar/index": function(data, rt, scope) {
  let out = '';
  scope = scope || {};
    out += "<div" + " class=\"" + rt.s("tabbar " + rt.s(rt.x("themeClass", data, scope))) + "\"" + ">";
    {
      const __prevScope = scope;
      const __src_0_0 = rt.x("tabs", data, scope);
      scope = Object.assign({}, scope);
      for (const index of rt.keys(__src_0_0)) {
        scope["item"] = rt.at(__src_0_0, index);
        scope["index"] = index;
        out += "<div" + " class=\"" + rt.s("tabbar__item " + rt.s(rt.x("selected === index ? 'is-active' : ''", data, scope))) + "\"" + " data-index=\"" + rt.s(rt.s(rt.x("index", data, scope))) + "\"" + " data-ev-tap=\"onSwitch\"" + ">";
        out += "<div" + " class=\"" + "tabbar__indicator" + "\"" + ">";
        out += "</div>";
        out += "<div" + " class=\"" + "tabbar__icon" + "\"" + ">";
        if (rt.x("item.key === 'home'", data, scope)) {
          out += "<div" + " class=\"" + "ic-home" + "\"" + ">";
          out += "</div>";
        }
        out += "<div" + " class=\"" + "ic-mag" + "\"" + ">";
        out += "</div>";
        out += "<div" + " class=\"" + "ic-user" + "\"" + ">";
        out += "</div>";
        out += "</div>";
        out += "<span" + " class=\"" + "tabbar__label" + "\"" + ">";
        out += rt.e(rt.x("item.label", data, scope));
        out += "</span>";
        out += "</div>";
      }
      scope = __prevScope;
    }
    out += "</div>";
  return out;
},
  "pages/artist/artist": function(data, rt, scope) {
  let out = '';
  scope = scope || {};
    out += "<div" + " class=\"" + rt.s("page-root " + rt.s(rt.x("themeClass", data, scope))) + "\"" + ">";
    out += rt.comp("app-bar", {"back":""}, {"back":"onBack","search":"onSearch","home":"onHome"}, {});
    out += "<div" + " class=\"" + "view" + "\"" + ">";
    out += "<div" + " class=\"" + "page" + "\"" + ">";
    out += "<div" + " class=\"" + "artist-head" + "\"" + ">";
    out += "<div" + " class=\"" + "artist-head__art" + "\"" + " style=\"" + rt.s(rt.s(rt.x("coverStyle", data, scope))) + "\"" + ">";
    out += "<span" + " class=\"" + "artist-head__initial" + "\"" + ">";
    out += rt.e(rt.x("initial", data, scope));
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "artist-head__main" + "\"" + ">";
    out += "<span" + " class=\"" + "artist-head__name" + "\"" + ">";
    out += rt.e(rt.x("name", data, scope));
    out += "</span>";
    out += "<span" + " class=\"" + "artist-head__meta" + "\"" + ">";
    out += "共 " + rt.e(rt.x("songs.length", data, scope)) + " 首相关歌曲";
    out += "</span>";
    out += "<div" + " class=\"" + "artist-head__actions" + "\"" + ">";
    out += "<div" + " class=\"" + "btn btn--solid" + "\"" + " data-ev-tap=\"onPlayAll\"" + ">";
    out += "<div" + " class=\"" + "ic-play" + "\"" + ">";
    out += "</div>";
    out += "<span" + ">";
    out += "播放全部";
    out += "</span>";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    if (rt.x("loading", data, scope)) {
      out += "<div" + " class=\"" + "skeleton-list" + "\"" + ">";
      {
        const __prevScope = scope;
        const __src_0_0 = rt.x("[1, 2, 3, 4, 5, 6]", data, scope);
        scope = Object.assign({}, scope);
        for (const index of rt.keys(__src_0_0)) {
          scope["item"] = rt.at(__src_0_0, index);
          scope["index"] = index;
          out += "<div" + " class=\"" + "skeleton sk-row" + "\"" + ">";
          out += "</div>";
        }
        scope = __prevScope;
      }
      out += "</div>";
    }
    out += "<div" + " class=\"" + "error-card" + "\"" + ">";
    out += "<span" + " class=\"" + "error-card__title" + "\"" + ">";
    out += "加载失败";
    out += "</span>";
    out += "<span" + " class=\"" + "error-card__text" + "\"" + ">";
    out += rt.e(rt.x("error", data, scope));
    out += "</span>";
    out += "<div" + " class=\"" + "btn btn--solid" + "\"" + " data-ev-tap=\"onRetry\"" + ">";
    out += "重试";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "tracklist" + "\"" + ">";
    {
      const __prevScope = scope;
      const __src_0_0 = rt.x("songs", data, scope);
      scope = Object.assign({}, scope);
      for (const si of rt.keys(__src_0_0)) {
        scope["item"] = rt.at(__src_0_0, si);
        scope["si"] = si;
        out += rt.comp("song-item", {"item":rt.x("item", data, scope),"active":rt.x("playerItem && playerItem.key === item.key", data, scope),"playing":rt.x("playerPlaying", data, scope)}, {"select":"onSelect"}, {"si":rt.x("si", data, scope)});
      }
      scope = __prevScope;
    }
    out += "</div>";
    out += "<div" + " class=\"" + "artist-empty" + "\"" + ">";
    out += "\n        没有找到这位歌手的歌曲，换一个音源试试。\n      ";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += rt.comp("mini-player", {"item":rt.x("playerItem", data, scope),"playing":rt.x("playerPlaying", data, scope),"loading":rt.x("playerLoading", data, scope),"progress":rt.x("playerProgress", data, scope),"queueCount":rt.x("queueCount", data, scope),"aboveTab":rt.x("false", data, scope)}, {"open":"onOpenPlayer","toggle":"onToggle","queue":"onOpenQueue"}, {});
    out += "</div>";
  return out;
},
  "pages/favorites/favorites": function(data, rt, scope) {
  let out = '';
  scope = scope || {};
    out += "<div" + " class=\"" + rt.s("page-root " + rt.s(rt.x("themeClass", data, scope))) + "\"" + ">";
    out += rt.comp("app-bar", {"back":""}, {"back":"onBack","home":"onHomeFallback","search":"onGoSearch"}, {});
    out += "<div" + " class=\"" + "view" + "\"" + ">";
    out += "<div" + " class=\"" + "page" + "\"" + ">";
    out += "<div" + " class=\"" + "fav-head" + "\"" + ">";
    out += "<div" + " class=\"" + "fav-head__text" + "\"" + ">";
    out += "<span" + " class=\"" + "fav-head__title" + "\"" + ">";
    out += "我的收藏";
    out += "</span>";
    out += "<span" + " class=\"" + "fav-head__sub" + "\"" + ">";
    out += "共 " + rt.e(rt.x("songs.length", data, scope)) + " 首 · " + rt.e(rt.x("syncLabel", data, scope));
    out += "</span>";
    out += "</div>";
    if (rt.x("songs.length > 0", data, scope)) {
      out += "<div" + " class=\"" + "btn btn--solid fav-head__play" + "\"" + " data-ev-tap=\"onPlayAll\"" + ">";
      out += "<div" + " class=\"" + "ic-play" + "\"" + ">";
      out += "</div>";
      out += "<span" + ">";
      out += "播放全部";
      out += "</span>";
      out += "</div>";
    }
    out += "</div>";
    if (rt.x("cloudHint", data, scope)) {
      out += "<div" + " class=\"" + "fav-hint" + "\"" + ">";
      out += "<span" + ">";
      out += rt.e(rt.x("cloudHint", data, scope));
      out += "</span>";
      out += "</div>";
    }
    if (rt.x("songs.length > 0", data, scope)) {
      out += "<div" + " class=\"" + "tracklist" + "\"" + ">";
      {
        const __prevScope = scope;
        const __src_0_0 = rt.x("songs", data, scope);
        scope = Object.assign({}, scope);
        for (const index of rt.keys(__src_0_0)) {
          scope["item"] = rt.at(__src_0_0, index);
          scope["index"] = index;
          out += "<div" + " class=\"" + "fav-row" + "\"" + ">";
          out += "<div" + " class=\"" + "fav-row__main" + "\"" + ">";
          out += rt.comp("song-item", {"item":rt.x("item", data, scope),"active":rt.x("playerItem && playerItem.key === item.key", data, scope),"playing":rt.x("playerPlaying", data, scope)}, {"select":"onSelect"}, {"si":rt.x("index", data, scope)});
          out += "</div>";
          out += "<div" + " class=\"" + rt.s("fav-row__remove " + rt.s(rt.x("removingKey === item.key ? 'is-busy' : ''", data, scope))) + "\"" + " data-si=\"" + rt.s(rt.s(rt.x("index", data, scope))) + "\"" + " data-ev-tap=\"onRemove\"" + ">";
          out += "<span" + ">";
          out += rt.e(rt.x("removingKey === item.key ? '移除中' : '移除'", data, scope));
          out += "</span>";
          out += "</div>";
          out += "</div>";
        }
        scope = __prevScope;
      }
      out += "</div>";
    }
    out += rt.comp("empty-state", {"wx:else":"","title":"收藏夹还是空的","desc":"在播放页点心形按钮，喜欢的歌就会收进这里","action":"去搜索"}, {"action":"onGoSearch"}, {});
    out += "</div>";
    out += "</div>";
    out += rt.comp("mini-player", {"item":rt.x("playerItem", data, scope),"playing":rt.x("playerPlaying", data, scope),"loading":rt.x("playerLoading", data, scope),"progress":rt.x("playerProgress", data, scope),"queueCount":rt.x("queueCount", data, scope),"aboveTab":rt.x("false", data, scope)}, {"open":"onOpenPlayer","toggle":"onToggle","queue":"onOpenQueue"}, {});
    out += "</div>";
  return out;
},
  "pages/index/index": function(data, rt, scope) {
  let out = '';
  scope = scope || {};
    out += "<div" + " class=\"" + rt.s("page-root " + rt.s(rt.x("themeClass", data, scope))) + "\"" + ">";
    out += rt.comp("app-bar", {}, {"menu":"onMenu","search":"onSearch","home":"onHome"}, {});
    out += "<div" + " class=\"" + "view" + "\"" + ">";
    out += "<div" + " class=\"" + "page" + "\"" + ">";
    if (rt.x("demo && notice", data, scope)) {
      out += "<div" + " class=\"" + "notice" + "\"" + ">";
      out += "<div" + " class=\"" + "notice__dot" + "\"" + ">";
      out += "!";
      out += "</div>";
      out += "<span" + " class=\"" + "notice__text" + "\"" + ">";
      out += rt.e(rt.x("notice", data, scope));
      out += "</span>";
      out += "</div>";
    }
    out += "<div" + " class=\"" + "refresh-bar" + "\"" + ">";
    out += "<span" + " class=\"" + "refresh-bar__text" + "\"" + ">";
    out += rt.e(rt.x("refreshing ? '正在换一批…' : '下拉刷新，换一批新歌'", data, scope));
    out += "</span>";
    out += "</div>";
    if (rt.x("loading && sections.length === 0", data, scope)) {
      out += "<div" + " class=\"" + "rail" + "\"" + ">";
      out += "<div" + " class=\"" + "skeleton chart-skeleton" + "\"" + ">";
      out += "</div>";
      out += "<div" + " class=\"" + "skeleton chart-skeleton" + "\"" + ">";
      out += "</div>";
      out += "<div" + " class=\"" + "skeleton chart-skeleton" + "\"" + ">";
      out += "</div>";
      out += "</div>";
    }
    out += "<div" + " class=\"" + "rail" + "\"" + ">";
    {
      const __prevScope = scope;
      const __src_0_0 = rt.x("charts", data, scope);
      scope = Object.assign({}, scope);
      for (const index of rt.keys(__src_0_0)) {
        scope["item"] = rt.at(__src_0_0, index);
        scope["index"] = index;
        out += "<div" + " class=\"" + "chart fade-in" + "\"" + " data-id=\"" + rt.s(rt.s(rt.x("item.id", data, scope))) + "\"" + " data-name=\"" + rt.s(rt.s(rt.x("item.name", data, scope))) + "\"" + " data-ev-tap=\"onPlaySection\"" + ">";
        out += "<div" + " class=\"" + "chart__cover" + "\"" + " style=\"" + rt.s(rt.s(rt.x("item.coverStyle", data, scope))) + "\"" + ">";
        out += "<span" + " class=\"" + "chart__glyph" + "\"" + ">";
        out += rt.e(rt.x("item.glyph", data, scope));
        out += "</span>";
        out += "<div" + " class=\"" + "chart__count" + "\"" + ">";
        out += "<span" + " class=\"" + "chart__note" + "\"" + ">";
        out += "♪";
        out += "</span>";
        out += rt.e(rt.x("item.count", data, scope));
        out += "</div>";
        out += "<div" + " class=\"" + "chart__play" + "\"" + ">";
        out += "<div" + " class=\"" + "ic-play" + "\"" + ">";
        out += "</div>";
        out += "</div>";
        out += "</div>";
        out += "<span" + " class=\"" + "chart__name" + "\"" + ">";
        out += rt.e(rt.x("item.name", data, scope));
        out += "</span>";
        out += "<span" + " class=\"" + "chart__meta" + "\"" + ">";
        out += rt.e(rt.x("item.desc", data, scope));
        out += "</span>";
        out += "</div>";
      }
      scope = __prevScope;
    }
    out += "</div>";
    if (rt.x("loading && sections.length === 0", data, scope)) {
      out += "<div" + " class=\"" + "section" + "\"" + ">";
      out += "<div" + " class=\"" + "skeleton sk-title" + "\"" + ">";
      out += "</div>";
      out += "<div" + " class=\"" + "section-loading" + "\"" + ">";
      {
        const __prevScope = scope;
        const __src_0_0 = rt.x("[1, 2, 3, 4]", data, scope);
        scope = Object.assign({}, scope);
        for (const index of rt.keys(__src_0_0)) {
          scope["item"] = rt.at(__src_0_0, index);
          scope["index"] = index;
          out += "<div" + " class=\"" + "skeleton sk-row" + "\"" + ">";
          out += "</div>";
        }
        scope = __prevScope;
      }
      out += "</div>";
      out += "</div>";
    }
    {
      const __prevScope = scope;
      const __src_0_80 = rt.x("sections", data, scope);
      scope = Object.assign({}, scope);
      for (const index of rt.keys(__src_0_80)) {
        scope["section"] = rt.at(__src_0_80, index);
        scope["index"] = index;
        out += "<div" + " class=\"" + "section" + "\"" + ">";
        out += "<div" + " class=\"" + "section-head" + "\"" + ">";
        out += "<div" + " class=\"" + "section-head__text" + "\"" + ">";
        out += "<span" + " class=\"" + "section-title" + "\"" + ">";
        out += rt.e(rt.x("section.title", data, scope));
        out += "</span>";
        out += "<span" + " class=\"" + "section-sub" + "\"" + ">";
        out += rt.e(rt.x("section.subtitle", data, scope));
        out += "</span>";
        out += "</div>";
        out += "<div" + " class=\"" + "link-btn" + "\"" + " data-id=\"" + rt.s(rt.s(rt.x("section.id", data, scope))) + "\"" + " data-name=\"" + rt.s(rt.s(rt.x("section.title", data, scope))) + "\"" + " data-ev-tap=\"onPlaySection\"" + ">";
        out += "<div" + " class=\"" + "ic-play link-play" + "\"" + ">";
        out += "</div>";
        out += "<span" + ">";
        out += "播放全部";
        out += "</span>";
        out += "</div>";
        out += "</div>";
        if (rt.x("!section.loaded", data, scope)) {
          out += "<div" + " class=\"" + "section-loading" + "\"" + ">";
          {
            const __prevScope = scope;
            const __src_1_0 = rt.x("[1, 2, 3, 4]", data, scope);
            scope = Object.assign({}, scope);
            for (const index of rt.keys(__src_1_0)) {
              scope["item"] = rt.at(__src_1_0, index);
              scope["index"] = index;
              out += "<div" + " class=\"" + "skeleton sk-row" + "\"" + ">";
              out += "</div>";
            }
            scope = __prevScope;
          }
          out += "</div>";
        }
        out += "<div" + " class=\"" + "section-empty" + "\"" + ">";
        out += "<span" + " class=\"" + "section-empty__text" + "\"" + ">";
        out += "这一栏暂时没有可播放曲目，点右上「换一批」再试";
        out += "</span>";
        out += "</div>";
        out += "<div" + " class=\"" + "tracklist" + "\"" + ">";
        {
          const __prevScope = scope;
          const __src_1_0 = rt.x("section.songs", data, scope);
          scope = Object.assign({}, scope);
          for (const si of rt.keys(__src_1_0)) {
            scope["item"] = rt.at(__src_1_0, si);
            scope["si"] = si;
            out += rt.comp("song-item", {"item":rt.x("item", data, scope),"active":rt.x("playerItem && playerItem.key === item.key", data, scope),"playing":rt.x("playerPlaying", data, scope)}, {"select":"onSelect"}, {"si":rt.x("si", data, scope),"section":rt.x("section.key", data, scope)});
          }
          scope = __prevScope;
        }
        out += "</div>";
        out += "</div>";
      }
      scope = __prevScope;
    }
    out += "<div" + " class=\"" + "section" + "\"" + ">";
    out += "<div" + " class=\"" + "section-head" + "\"" + ">";
    out += "<div" + " class=\"" + "section-head__text" + "\"" + ">";
    out += "<span" + " class=\"" + "section-title" + "\"" + ">";
    out += "精选歌单";
    out += "</span>";
    out += "<span" + " class=\"" + "section-sub" + "\"" + ">";
    out += rt.e(rt.x("playlistsAi ? 'AI 现编的主题，和榜单不重样' : 'AI 暂时没应答，先用这组备选'", data, scope));
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + rt.s("link-btn " + rt.s(rt.x("curating ? 'link-btn--busy' : ''", data, scope))) + "\"" + " data-ev-tap=\"onRefreshCuration\"" + ">";
    out += "<span" + ">";
    out += rt.e(rt.x("curating ? '编排中…' : '换一组'", data, scope));
    out += "</span>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "grid" + "\"" + ">";
    {
      const __prevScope = scope;
      const __src_0_0 = rt.x("playlists", data, scope);
      scope = Object.assign({}, scope);
      for (const index of rt.keys(__src_0_0)) {
        scope["item"] = rt.at(__src_0_0, index);
        scope["index"] = index;
        out += "<div" + " class=\"" + "pl fade-in" + "\"" + " data-keyword=\"" + rt.s(rt.s(rt.x("item.keyword", data, scope))) + "\"" + " data-name=\"" + rt.s(rt.s(rt.x("item.name", data, scope))) + "\"" + " data-ev-tap=\"onPlayCurated\"" + ">";
        out += "<div" + " class=\"" + "pl__cover" + "\"" + " style=\"" + rt.s(rt.s(rt.x("item.coverStyle", data, scope))) + "\"" + ">";
        out += "<span" + " class=\"" + "pl__glyph" + "\"" + ">";
        out += rt.e(rt.x("item.glyph", data, scope));
        out += "</span>";
        if (rt.x("item.ai", data, scope)) {
          out += "<div" + " class=\"" + "pl__badge" + "\"" + ">";
          out += "AI";
          out += "</div>";
        }
        out += "<div" + " class=\"" + "pl__play" + "\"" + ">";
        out += "<div" + " class=\"" + "ic-play" + "\"" + ">";
        out += "</div>";
        out += "</div>";
        out += "</div>";
        out += "<span" + " class=\"" + "pl__name" + "\"" + ">";
        out += rt.e(rt.x("item.name", data, scope));
        out += "</span>";
        out += "<span" + " class=\"" + "pl__meta" + "\"" + ">";
        out += rt.e(rt.x("item.meta", data, scope));
        out += "</span>";
        out += "</div>";
      }
      scope = __prevScope;
    }
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "footer" + "\"" + ">";
    out += "<span" + " class=\"" + "footer__text" + "\"" + ">";
    out += "Meting Player · 基于 Meting 协议";
    out += "</span>";
    out += "<span" + " class=\"" + "footer__sub" + "\"" + ">";
    out += "音频由各音乐平台提供，仅供学习交流";
    out += "</span>";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += rt.comp("mini-player", {"item":rt.x("playerItem", data, scope),"playing":rt.x("playerPlaying", data, scope),"loading":rt.x("playerLoading", data, scope),"progress":rt.x("playerProgress", data, scope),"queueCount":rt.x("queueCount", data, scope)}, {"open":"onOpenPlayer","toggle":"onToggle","queue":"onOpenQueue"}, {});
    out += rt.comp("app-drawer", {"show":rt.x("showDrawer", data, scope),"active":"home"}, {"close":"onCloseDrawer"}, {});
    out += "</div>";
  return out;
},
  "pages/me/me": function(data, rt, scope) {
  let out = '';
  scope = scope || {};
    out += "<div" + " class=\"" + rt.s("page-root " + rt.s(rt.x("themeClass", data, scope))) + "\"" + ">";
    out += rt.comp("app-bar", {}, {"menu":"onMenu","search":"onSearch","home":"onHome"}, {});
    out += "<div" + " class=\"" + "view" + "\"" + ">";
    out += "<div" + " class=\"" + "page" + "\"" + ">";
    out += "<div" + " class=\"" + "me-hero" + "\"" + ">";
    out += "<div" + " class=\"" + "me-hero__top" + "\"" + ">";
    out += "<div" + " class=\"" + "me-hero__mark" + "\"" + ">";
    out += "<div" + " class=\"" + "wave" + "\"" + ">";
    out += "<div" + " class=\"" + "wave__bar" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "wave__bar wave__bar--hi" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "wave__bar wave__bar--mid" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "me-hero__id" + "\"" + ">";
    out += "<span" + " class=\"" + "me-hero__name" + "\"" + ">";
    out += "Meting Player";
    out += "</span>";
    out += "<span" + " class=\"" + "me-hero__sub" + "\"" + " data-ev-tap=\"onLoginTap\"" + ">";
    out += rt.e(rt.x("loginText", data, scope));
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + rt.s("me-hero__badge " + rt.s(rt.x("loggedIn ? 'is-on' : ''", data, scope))) + "\"" + " data-ev-tap=\"onLoginTap\"" + ">";
    out += "<span" + ">";
    out += rt.e(rt.x("loggedIn ? '已登录' : '未登录'", data, scope));
    out += "</span>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "me-hero__stats" + "\"" + ">";
    out += "<div" + " class=\"" + "me-stat" + "\"" + " data-ev-tap=\"onOpenQueue\"" + ">";
    out += "<span" + " class=\"" + "me-stat__value" + "\"" + ">";
    out += rt.e(rt.x("queueCount", data, scope));
    out += "</span>";
    out += "<span" + " class=\"" + "me-stat__label" + "\"" + ">";
    out += "队列";
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "me-stat" + "\"" + " data-ev-tap=\"onScrollRecent\"" + ">";
    out += "<span" + " class=\"" + "me-stat__value" + "\"" + ">";
    out += rt.e(rt.x("recentCount", data, scope));
    out += "</span>";
    out += "<span" + " class=\"" + "me-stat__label" + "\"" + ">";
    out += "最近播放";
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "me-stat" + "\"" + " data-ev-tap=\"onFavorites\"" + ">";
    out += "<span" + " class=\"" + "me-stat__value" + "\"" + ">";
    out += rt.e(rt.x("favoriteCount", data, scope));
    out += "</span>";
    out += "<span" + " class=\"" + "me-stat__label" + "\"" + ">";
    out += "收藏";
    out += "</span>";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "notice" + "\"" + ">";
    out += "<span" + " class=\"" + "chip chip--warn" + "\"" + ">";
    out += "云端";
    out += "</span>";
    out += "<span" + " class=\"" + "notice__text" + "\"" + ">";
    out += "收藏已保存到云端，换手机登录同一个微信也能看到；播放记录和搜索历史仍只存在本机。";
    out += "</span>";
    out += "</div>";
    out += "<div" + " id=\"" + "recentCard" + "\"" + " class=\"" + "card me-card" + "\"" + ">";
    out += "<div" + " class=\"" + "me-card__head" + "\"" + ">";
    out += "<span" + " class=\"" + "me-card__title" + "\"" + ">";
    out += "最近播放";
    out += "</span>";
    if (rt.x("recentCount > 0", data, scope)) {
      out += "<span" + " class=\"" + "me-card__action" + "\"" + " data-ev-tap=\"onClearRecent\"" + ">";
      out += "清空";
      out += "</span>";
    }
    out += "</div>";
    if (rt.x("recent.length === 0", data, scope)) {
      out += "<div" + " class=\"" + "me-empty" + "\"" + ">";
      out += "\n          还没有播放记录，去首页或搜索里点一首试试。\n        ";
      out += "</div>";
    }
    out += "<div" + " class=\"" + "tracklist" + "\"" + ">";
    {
      const __prevScope = scope;
      const __src_0_0 = rt.x("recent", data, scope);
      scope = Object.assign({}, scope);
      for (const si of rt.keys(__src_0_0)) {
        scope["item"] = rt.at(__src_0_0, si);
        scope["si"] = si;
        out += rt.comp("song-item", {"item":rt.x("item", data, scope),"active":rt.x("playerItem && playerItem.key === item.key", data, scope),"playing":rt.x("playerPlaying", data, scope)}, {"select":"onRecentSelect"}, {"si":rt.x("si", data, scope)});
      }
      scope = __prevScope;
    }
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "card me-card me-card--tight" + "\"" + ">";
    out += "<span" + " class=\"" + "me-card__title" + "\"" + ">";
    out += "我的";
    out += "</span>";
    out += "<div" + " class=\"" + "me-row" + "\"" + " data-ev-tap=\"onFavorites\"" + ">";
    out += "<span" + " class=\"" + "me-row__label" + "\"" + ">";
    out += "我的收藏";
    out += "</span>";
    out += "<div" + " class=\"" + "me-row__right" + "\"" + ">";
    out += "<span" + " class=\"" + "me-row__hint" + "\"" + ">";
    out += rt.e(rt.x("favoriteCount", data, scope)) + " 首";
    out += "</span>";
    out += "<div" + " class=\"" + "arrow" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "card me-card me-card--tight" + "\"" + ">";
    out += "<span" + " class=\"" + "me-card__title" + "\"" + ">";
    out += "现在可用";
    out += "</span>";
    out += "<div" + " class=\"" + "me-row" + "\"" + " data-ev-tap=\"onOpenQueue\"" + ">";
    out += "<span" + " class=\"" + "me-row__label" + "\"" + ">";
    out += "播放队列";
    out += "</span>";
    out += "<div" + " class=\"" + "me-row__right" + "\"" + ">";
    out += "<span" + " class=\"" + "me-row__hint" + "\"" + ">";
    out += rt.e(rt.x("queueCount", data, scope)) + " 首";
    out += "</span>";
    out += "<div" + " class=\"" + "arrow" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "divider" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "me-row" + "\"" + " data-ev-tap=\"onSettings\"" + ">";
    out += "<span" + " class=\"" + "me-row__label" + "\"" + ">";
    out += "设置";
    out += "</span>";
    out += "<div" + " class=\"" + "me-row__right" + "\"" + ">";
    out += "<span" + " class=\"" + "me-row__hint" + "\"" + ">";
    out += rt.e(rt.x("serverName", data, scope)) + " · " + rt.e(rt.x("qualityLabel", data, scope));
    out += "</span>";
    out += "<div" + " class=\"" + "arrow" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "divider" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "me-row" + "\"" + " data-ev-tap=\"onAbout\"" + ">";
    out += "<span" + " class=\"" + "me-row__label" + "\"" + ">";
    out += "关于";
    out += "</span>";
    out += "<div" + " class=\"" + "me-row__right" + "\"" + ">";
    out += "<span" + " class=\"" + "me-row__hint" + "\"" + ">";
    out += "Meting 协议 · v0.2.0";
    out += "</span>";
    out += "<div" + " class=\"" + "arrow" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "me-foot" + "\"" + ">";
    out += "<span" + " class=\"" + "me-foot__text" + "\"" + ">";
    out += "收藏已同步到云端，播放记录只保存在本机";
    out += "</span>";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += rt.comp("mini-player", {"item":rt.x("playerItem", data, scope),"playing":rt.x("playerPlaying", data, scope),"loading":rt.x("playerLoading", data, scope),"progress":rt.x("playerProgress", data, scope),"queueCount":rt.x("queueCount", data, scope)}, {"open":"onOpenPlayer","toggle":"onToggle","queue":"onOpenQueue"}, {});
    out += rt.comp("app-drawer", {"show":rt.x("showDrawer", data, scope),"active":"me"}, {"close":"onCloseDrawer"}, {});
    out += "</div>";
  return out;
},
  "pages/player/player": function(data, rt, scope) {
  let out = '';
  scope = scope || {};
    out += "<div" + " class=\"" + rt.s("page-root theme-dark np " + rt.s(rt.x("cheap ? 'np--cheap' : ''", data, scope)) + " " + rt.s(rt.x("isSmall ? 'np--small' : ''", data, scope)) + " " + rt.s(rt.x("isLandscape ? 'np--landscape' : ''", data, scope))) + "\"" + ">";
    if (rt.x("item && item.cover && !coverFailed", data, scope)) {
      out += "<img" + " class=\"" + "np__bg" + "\"" + " src=\"" + rt.s(rt.s(rt.x("item.cover", data, scope))) + "\"" + " style=\"object-fit:cover;\"" + ">";
    }
    out += "<div" + " class=\"" + "np__bg np__bg--fallback" + "\"" + " style=\"" + rt.s(rt.s(rt.x("item ? item.coverStyle : ''", data, scope))) + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "np__scrim" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "np__inner" + "\"" + " style=\"" + rt.s("padding-top: " + rt.s(rt.x("statusBarHeight", data, scope)) + "px;") + "\"" + ">";
    out += "<div" + " class=\"" + "np__head" + "\"" + " style=\"" + rt.s("padding-right: " + rt.s(rt.x("capsuleRight", data, scope)) + "px;") + "\"" + ">";
    out += "<div" + " class=\"" + "np__icon" + "\"" + " data-ev-tap=\"onBack\"" + ">";
    out += "<div" + " class=\"" + "chev" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "<span" + " class=\"" + "np__head-title" + "\"" + ">";
    out += rt.e(rt.x("item ? platformName + (sourceSwitched ? ' · 已换源' : ' · 正在播放') : 'Meting Player'", data, scope));
    out += "</span>";
    out += "<div" + " class=\"" + "np__head-gap" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "np__stage" + "\"" + ">";
    out += "<div" + " class=\"" + rt.s("disc " + rt.s(rt.x("playing ? 'is-spin' : ''", data, scope))) + "\"" + " data-ev-tap=\"onOpenLyric\"" + ">";
    out += "<div" + " class=\"" + "disc__ring" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "disc__art" + "\"" + " style=\"" + rt.s(rt.s(rt.x("item ? item.coverStyle : ''", data, scope))) + "\"" + ">";
    if (rt.x("item && item.cover && !coverFailed", data, scope)) {
      out += "<img" + " class=\"" + "disc__img" + "\"" + " src=\"" + rt.s(rt.s(rt.x("item.cover", data, scope))) + "\"" + " data-ev-error=\"onCoverError\"" + " style=\"object-fit:cover;\"" + ">";
    }
    out += "<span" + " class=\"" + "disc__initial" + "\"" + ">";
    out += rt.e(rt.x("item.initial", data, scope));
    out += "</span>";
    out += "<div" + " class=\"" + "disc__brand" + "\"" + ">";
    out += "<div" + " class=\"" + "disc__bar" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "disc__bar disc__bar--hi" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "disc__bar disc__bar--mid" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    if (rt.x("resumeTip", data, scope)) {
      out += "<div" + " class=\"" + "resume-bar" + "\"" + ">";
      out += "<span" + " class=\"" + "resume-bar__text" + "\"" + ">";
      out += rt.e(rt.x("resumeTip", data, scope));
      out += "</span>";
      out += "<div" + " class=\"" + "resume-bar__btn" + "\"" + " data-ev-tap=\"onResume\"" + ">";
      out += "继续";
      out += "</div>";
      out += "<div" + " class=\"" + "resume-bar__close" + "\"" + " data-ev-tap=\"onResumeDismiss\"" + ">";
      out += "×";
      out += "</div>";
      out += "</div>";
    }
    if (rt.x("shortMusic", data, scope)) {
      out += "<div" + " class=\"" + "short-bar" + "\"" + ">";
      out += "<span" + " class=\"" + "short-bar__text" + "\"" + ">";
      out += "该音乐可能不是完整版，建议手动尝试切换";
      out += "</span>";
      out += "<div" + " class=\"" + "short-bar__btn" + "\"" + " data-ev-tap=\"onOpenSource\"" + ">";
      out += "换源";
      out += "</div>";
      out += "</div>";
    }
    out += "<div" + " class=\"" + "np__meta" + "\"" + ">";
    out += "<span" + " class=\"" + "np__name" + "\"" + ">";
    out += rt.e(rt.x("item ? item.name : '还没有播放'", data, scope));
    out += "</span>";
    out += "<span" + " class=\"" + "np__artist" + "\"" + ">";
    out += rt.e(rt.x("item ? item.artist : '去首页挑一首'", data, scope));
    out += "</span>";
    if (rt.x("error", data, scope)) {
      out += "<span" + " class=\"" + "np__error" + "\"" + " data-ev-tap=\"onRetry\"" + ">";
      out += rt.e(rt.x("error", data, scope)) + " · 点此重试";
      out += "</span>";
    }
    out += "</div>";
    if (rt.x("error", data, scope)) {
      out += "<div" + " class=\"" + rt.s("conn-bar conn-bar--" + rt.s(rt.x("connectivity", data, scope))) + "\"" + ">";
      if (rt.x("connectivity === 'idle'", data, scope)) {
        out += "<span" + " class=\"" + "conn-bar__text" + "\"" + ">";
        out += "音源加载失败，是否检测连通？";
        out += "</span>";
        out += "<div" + " class=\"" + "conn-bar__btn" + "\"" + " data-ev-tap=\"onCheckConnectivity\"" + ">";
        out += "检测连通";
        out += "</div>";
      }
      out += "<div" + " class=\"" + "spinner conn-bar__spinner" + "\"" + ">";
      out += "</div>";
      out += "<span" + " class=\"" + "conn-bar__text" + "\"" + ">";
      out += "正在检测连通…";
      out += "</span>";
      out += "<div" + " class=\"" + "spinner conn-bar__spinner" + "\"" + ">";
      out += "</div>";
      out += "<span" + " class=\"" + "conn-bar__text" + "\"" + ">";
      out += "正在重连…";
      out += "</span>";
      out += "<span" + " class=\"" + "conn-bar__text" + "\"" + ">";
      out += rt.e(rt.x("connectivityNote", data, scope));
      out += "</span>";
      out += "<div" + " class=\"" + "conn-bar__btn conn-bar__btn--warn" + "\"" + " data-ev-tap=\"onReconnect\"" + ">";
      out += "重连";
      out += "</div>";
      out += "</div>";
    }
    out += "<div" + " class=\"" + "np__lyric" + "\"" + " data-ev-tap=\"onOpenLyric\"" + ">";
    if (rt.x("lyricLines.length > 0", data, scope)) {
      out += "<span" + " class=\"" + "np__lyric-line" + "\"" + ">";
      out += rt.e(rt.x("lyricActive >= 0 ? lyricLines[lyricActive].text : '♪ 前奏'", data, scope));
      out += "</span>";
      if (rt.x("lyricActive + 1 < lyricLines.length", data, scope)) {
        out += "<span" + " class=\"" + "np__lyric-next" + "\"" + ">";
        out += rt.e(rt.x("lyricLines[lyricActive + 1].text", data, scope));
        out += "</span>";
      }
    }
    out += "<span" + " class=\"" + "np__lyric-hint" + "\"" + ">";
    out += "歌词加载中…";
    out += "</span>";
    out += "<span" + " class=\"" + "np__lyric-hint" + "\"" + ">";
    out += "暂无歌词 · 点唱片看大屏";
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "np__progress" + "\"" + ">";
    out += "<input" + " class=\"" + "np__slider" + "\"" + " min=\"" + "0" + "\"" + " max=\"" + rt.s(rt.s(rt.x("durationSeconds > 0 ? durationSeconds : 1", data, scope))) + "\"" + " step=\"" + "1" + "\"" + " value=\"" + rt.s(rt.s(rt.x("sliderValue", data, scope))) + "\"" + " data-ev-changing=\"onSeeking\"" + " data-ev-change=\"onSeek\"" + " type=\"range\"" + ">";
    out += "<div" + " class=\"" + "np__times" + "\"" + ">";
    out += "<span" + ">";
    out += rt.e(rt.x("currentText", data, scope));
    out += "</span>";
    out += "<span" + ">";
    out += rt.e(rt.x("durationText", data, scope));
    out += "</span>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "np__controls" + "\"" + ">";
    out += "<div" + " class=\"" + "np__side" + "\"" + " data-ev-tap=\"onMode\"" + ">";
    out += "<span" + " class=\"" + "np__mode" + "\"" + ">";
    out += rt.e(rt.x("modeLabel", data, scope));
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "np__btn" + "\"" + " data-ev-tap=\"onPrev\"" + ">";
    out += "<div" + " class=\"" + "ic-prev" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "np__main" + "\"" + " data-ev-tap=\"onToggle\"" + ">";
    if (rt.x("loading", data, scope)) {
      out += "<div" + " class=\"" + "spinner" + "\"" + ">";
      out += "</div>";
    }
    out += "<div" + " class=\"" + "pause" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "play" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "np__btn" + "\"" + " data-ev-tap=\"onNext\"" + ">";
    out += "<div" + " class=\"" + "ic-next" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "np__side np__side--right" + "\"" + " data-ev-tap=\"onFavorite\"" + ">";
    out += "<span" + " class=\"" + rt.s("heart " + rt.s(rt.x("favorited ? 'is-on' : ''", data, scope))) + "\"" + ">";
    out += rt.e(rt.x("favorited ? '♥' : '♡'", data, scope));
    out += "</span>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "np__chips" + "\"" + ">";
    out += "<div" + " class=\"" + "pchip" + "\"" + " data-ev-tap=\"onQueue\"" + ">";
    out += "<div" + " class=\"" + "ic-queue pchip__ic" + "\"" + ">";
    out += "</div>";
    out += "<span" + ">";
    out += "队列 " + rt.e(rt.x("queue.length", data, scope));
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "pchip" + "\"" + " data-ev-tap=\"onFavorite\"" + ">";
    out += "<span" + ">";
    out += rt.e(rt.x("favorited ? '已收藏' : '收藏'", data, scope));
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + rt.s("pchip " + rt.s(rt.x("sourceSwitched ? 'pchip--warn' : ''", data, scope))) + "\"" + " data-ev-tap=\"onOpenSource\"" + ">";
    out += "<span" + ">";
    out += rt.e(rt.x("platformName || '本地播放'", data, scope));
    out += "</span>";
    out += "<span" + " class=\"" + "pchip__switch" + "\"" + ">";
    out += "换源";
    out += "</span>";
    out += "</div>";
    out += "</div>";
    if (rt.x("durationNote", data, scope)) {
      out += "<div" + " class=\"" + "np__note" + "\"" + ">";
      out += rt.e(rt.x("durationNote", data, scope));
      out += "</div>";
    }
    out += "</div>";
    if (rt.x("showQueue", data, scope)) {
      out += "<div" + " class=\"" + "mask" + "\"" + " data-ev-tap=\"onCloseQueue\"" + ">";
      out += "</div>";
    }
    if (rt.x("showQueue", data, scope)) {
      out += "<div" + " class=\"" + "sheet queue-sheet" + "\"" + " data-ev-tap=\"noop\"" + ">";
      out += "<div" + " class=\"" + "sheet__grab" + "\"" + ">";
      out += "</div>";
      out += "<div" + " class=\"" + "queue-head" + "\"" + ">";
      out += "<span" + " class=\"" + "queue-title" + "\"" + ">";
      out += "播放队列";
      out += "</span>";
      out += "<span" + " class=\"" + "queue-count" + "\"" + ">";
      out += rt.e(rt.x("queue.length", data, scope)) + " 首";
      out += "</span>";
      out += "</div>";
      out += "<div" + " class=\"" + "queue-list" + "\"" + ">";
      {
        const __prevScope = scope;
        const __src_0_0 = rt.x("queue", data, scope);
        scope = Object.assign({}, scope);
        for (const qi of rt.keys(__src_0_0)) {
          scope["item"] = rt.at(__src_0_0, qi);
          scope["qi"] = qi;
          out += rt.comp("song-item", {"item":rt.x("item", data, scope),"active":rt.x("queueIndex === qi", data, scope),"playing":rt.x("playing", data, scope)}, {"select":"onSelectQueue"}, {"qi":rt.x("qi", data, scope)});
        }
        scope = __prevScope;
      }
      if (rt.x("queue.length === 0", data, scope)) {
        out += "<div" + " class=\"" + "queue-empty" + "\"" + ">";
        out += "队列是空的，去首页挑一首吧。";
        out += "</div>";
      }
      out += "</div>";
      out += "</div>";
    }
    if (rt.x("showSource", data, scope)) {
      out += "<div" + " class=\"" + "mask" + "\"" + " data-ev-tap=\"onCloseSource\"" + ">";
      out += "</div>";
    }
    if (rt.x("showSource", data, scope)) {
      out += "<div" + " class=\"" + "sheet source-sheet" + "\"" + " data-ev-tap=\"noop\"" + ">";
      out += "<div" + " class=\"" + "sheet__grab" + "\"" + ">";
      out += "</div>";
      out += "<div" + " class=\"" + "queue-head" + "\"" + ">";
      out += "<span" + " class=\"" + "queue-title" + "\"" + ">";
      out += "换音源";
      out += "</span>";
      out += "<span" + " class=\"" + "queue-count" + "\"" + ">";
      out += "换到别的平台再试一次";
      out += "</span>";
      out += "</div>";
      out += "<div" + " class=\"" + "source-list" + "\"" + ">";
      {
        const __prevScope = scope;
        const __src_0_0 = rt.x("sourceOptions", data, scope);
        scope = Object.assign({}, scope);
        for (const index of rt.keys(__src_0_0)) {
          scope["item"] = rt.at(__src_0_0, index);
          scope["index"] = index;
          out += "<div" + " class=\"" + rt.s("source-row " + rt.s(rt.x("item.active ? 'is-active' : ''", data, scope))) + "\"" + " data-key=\"" + rt.s(rt.s(rt.x("item.key || ''", data, scope))) + "\"" + " data-ev-tap=\"onPickSource\"" + ">";
          out += "<div" + " class=\"" + "source-badge" + "\"" + " style=\"" + rt.s("background: " + rt.s(rt.x("item.color", data, scope)) + ";") + "\"" + ">";
          out += rt.e(rt.x("item.badge", data, scope));
          out += "</div>";
          out += "<div" + " class=\"" + "source-main" + "\"" + ">";
          out += "<span" + " class=\"" + "source-name" + "\"" + ">";
          out += rt.e(rt.x("item.name", data, scope));
          out += "</span>";
          if (rt.x("item.origin", data, scope)) {
            out += "<span" + " class=\"" + "source-tip" + "\"" + ">";
            out += "这首歌原本的音源";
            out += "</span>";
          }
          out += "</div>";
          if (rt.x("item.active", data, scope)) {
            out += "<span" + " class=\"" + "source-check" + "\"" + ">";
            out += "正在用";
            out += "</span>";
          }
          out += "</div>";
        }
        scope = __prevScope;
      }
      out += "</div>";
      out += "<div" + " class=\"" + "source-foot" + "\"" + ">";
      out += "换源只认歌名和歌手都一样的版本，不会放成翻唱。";
      out += "</div>";
      out += "</div>";
    }
    if (rt.x("showLyric", data, scope)) {
      out += "<div" + " class=\"" + "lyric-full" + "\"" + " data-ev-tap=\"noop\"" + ">";
      out += "<div" + " class=\"" + "lyric-full__head" + "\"" + " style=\"" + rt.s("padding-top: " + rt.s(rt.x("statusBarHeight", data, scope)) + "px;") + "\"" + ">";
      out += "<div" + " class=\"" + "np__icon" + "\"" + " data-ev-tap=\"onCloseLyric\"" + ">";
      out += "<div" + " class=\"" + "chev chev--down" + "\"" + ">";
      out += "</div>";
      out += "</div>";
      out += "<div" + " class=\"" + "lyric-full__title" + "\"" + ">";
      out += "<span" + " class=\"" + "lyric-full__name" + "\"" + ">";
      out += rt.e(rt.x("item ? item.name : ''", data, scope));
      out += "</span>";
      out += "<span" + " class=\"" + "lyric-full__artist" + "\"" + ">";
      out += rt.e(rt.x("item ? item.artist : ''", data, scope));
      out += "</span>";
      out += "</div>";
      out += "<div" + " class=\"" + "np__head-gap" + "\"" + ">";
      out += "</div>";
      out += "</div>";
      if (rt.x("lyricLines.length > 0", data, scope)) {
        out += "<div" + " class=\"" + "lyric-full__body" + "\"" + " style=\"" + rt.s("height: " + rt.s(rt.x("lyricViewHeight", data, scope)) + "px;") + "\"" + ">";
        out += "<div" + " class=\"" + "lyric-full__pad" + "\"" + ">";
        out += "</div>";
        {
          const __prevScope = scope;
          const __src_0_2 = rt.x("lyricLines", data, scope);
          scope = Object.assign({}, scope);
          for (const li of rt.keys(__src_0_2)) {
            scope["item"] = rt.at(__src_0_2, li);
            scope["li"] = li;
            out += "<div" + " class=\"" + rt.s("lyric-full__line " + rt.s(rt.x("lyricActive === li ? 'is-active' : ''", data, scope))) + "\"" + " data-li=\"" + rt.s(rt.s(rt.x("li", data, scope))) + "\"" + " data-ev-tap=\"onLyricTap\"" + ">";
            out += rt.e(rt.x("item.text || '♪'", data, scope));
            out += "</div>";
          }
          scope = __prevScope;
        }
        out += "<div" + " class=\"" + "lyric-full__pad" + "\"" + ">";
        out += "</div>";
        out += "</div>";
      }
      out += "<div" + " class=\"" + "lyric-full__empty" + "\"" + " style=\"" + rt.s("height: " + rt.s(rt.x("lyricViewHeight", data, scope)) + "px;") + "\"" + ">";
      out += "<span" + ">";
      out += rt.e(rt.x("lyricLoading ? '歌词加载中…' : '这首歌暂时没有歌词'", data, scope));
      out += "</span>";
      out += "</div>";
      out += "<div" + " class=\"" + "lyric-full__foot" + "\"" + ">";
      out += "<span" + " class=\"" + "lyric-full__time" + "\"" + ">";
      out += rt.e(rt.x("currentText", data, scope)) + " / " + rt.e(rt.x("durationText", data, scope));
      out += "</span>";
      out += "<div" + " class=\"" + "lyric-full__btn" + "\"" + " data-ev-tap=\"onToggle\"" + ">";
      if (rt.x("loading", data, scope)) {
        out += "<div" + " class=\"" + "spinner" + "\"" + ">";
        out += "</div>";
      }
      out += "<div" + " class=\"" + "pause" + "\"" + ">";
      out += "</div>";
      out += "<div" + " class=\"" + "play" + "\"" + ">";
      out += "</div>";
      out += "</div>";
      out += "</div>";
      out += "</div>";
    }
    out += "</div>";
  return out;
},
  "pages/search/search": function(data, rt, scope) {
  let out = '';
  scope = scope || {};
    out += "<div" + " class=\"" + rt.s("page-root " + rt.s(rt.x("themeClass", data, scope))) + "\"" + ">";
    out += rt.comp("app-bar", {}, {"menu":"onMenu","search":"onSearchTop","home":"onHome"}, {});
    out += "<div" + " class=\"" + "view" + "\"" + ">";
    out += "<div" + " class=\"" + "page" + "\"" + ">";
    out += "<div" + " class=\"" + "searchbar" + "\"" + ">";
    out += "<div" + " class=\"" + "searchbar__ic" + "\"" + ">";
    out += "<div" + " class=\"" + "ic-search" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "<input" + " class=\"" + "searchbar__input" + "\"" + " value=\"" + rt.s(rt.s(rt.x("keyword", data, scope))) + "\"" + " placeholder=\"" + "搜索歌曲、歌手" + "\"" + " data-ev-input=\"onInput\"" + " data-ev-confirm=\"onConfirm\"" + " autocomplete=\"off\"" + ">";
    if (rt.x("keyword", data, scope)) {
      out += "<div" + " class=\"" + "searchbar__clear" + "\"" + " data-ev-tap=\"onClear\"" + ">";
      out += "×";
      out += "</div>";
    }
    out += "<div" + " class=\"" + "searchbar__submit" + "\"" + " data-ev-tap=\"onSearchTap\"" + ">";
    out += "搜索";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "sources" + "\"" + ">";
    out += "<div" + " class=\"" + "sources__inner" + "\"" + ">";
    {
      const __prevScope = scope;
      const __src_0_0 = rt.x("sources", data, scope);
      scope = Object.assign({}, scope);
      for (const index of rt.keys(__src_0_0)) {
        scope["item"] = rt.at(__src_0_0, index);
        scope["index"] = index;
        out += "<div" + " class=\"" + rt.s("chip-btn " + rt.s(rt.x("source === item.key ? 'chip-btn--on' : ''", data, scope))) + "\"" + " data-key=\"" + rt.s(rt.s(rt.x("item.key", data, scope))) + "\"" + " data-ev-tap=\"onSource\"" + ">";
        out += rt.e(rt.x("item.label", data, scope));
        out += "</div>";
      }
      scope = __prevScope;
    }
    out += "</div>";
    out += "</div>";
    if (rt.x("searched", data, scope)) {
      out += "<div" + " class=\"" + "tabs" + "\"" + ">";
      {
        const __prevScope = scope;
        const __src_0_0 = rt.x("tabs", data, scope);
        scope = Object.assign({}, scope);
        for (const index of rt.keys(__src_0_0)) {
          scope["item"] = rt.at(__src_0_0, index);
          scope["index"] = index;
          out += "<div" + " class=\"" + rt.s("tabs__item " + rt.s(rt.x("activeTab === item.key ? 'is-on' : ''", data, scope))) + "\"" + " data-key=\"" + rt.s(rt.s(rt.x("item.key", data, scope))) + "\"" + " data-ev-tap=\"onTab\"" + ">";
          out += "<span" + " class=\"" + "tabs__text" + "\"" + ">";
          out += rt.e(rt.x("item.label", data, scope));
          out += "</span>";
          out += "<div" + " class=\"" + "tabs__line" + "\"" + ">";
          out += "</div>";
          out += "</div>";
        }
        scope = __prevScope;
      }
      out += "</div>";
    }
    if (rt.x("!searched", data, scope)) {
      out += "<div" + " class=\"" + "block" + "\"" + ">";
      out += "<span" + " class=\"" + "block__title" + "\"" + ">";
      out += "热门搜索";
      out += "</span>";
      out += "<div" + " class=\"" + "tags" + "\"" + ">";
      {
        const __prevScope = scope;
        const __src_0_0 = rt.x("hot", data, scope);
        scope = Object.assign({}, scope);
        for (const index of rt.keys(__src_0_0)) {
          scope["item"] = rt.at(__src_0_0, index);
          scope["index"] = index;
          out += "<div" + " class=\"" + "tag" + "\"" + " data-word=\"" + rt.s(rt.s(rt.x("item", data, scope))) + "\"" + " data-ev-tap=\"onHot\"" + ">";
          out += rt.e(rt.x("item", data, scope));
          out += "</div>";
        }
        scope = __prevScope;
      }
      out += "</div>";
      out += "</div>";
      if (rt.x("history.length > 0", data, scope)) {
        out += "<div" + " class=\"" + "block" + "\"" + ">";
        out += "<div" + " class=\"" + "block__head" + "\"" + ">";
        out += "<span" + " class=\"" + "block__title" + "\"" + ">";
        out += "搜索历史";
        out += "</span>";
        out += "<span" + " class=\"" + "block__action" + "\"" + " data-ev-tap=\"onClearHistory\"" + ">";
        out += "清空";
        out += "</span>";
        out += "</div>";
        out += "<div" + " class=\"" + "tags" + "\"" + ">";
        {
          const __prevScope = scope;
          const __src_0_0 = rt.x("history", data, scope);
          scope = Object.assign({}, scope);
          for (const index of rt.keys(__src_0_0)) {
            scope["item"] = rt.at(__src_0_0, index);
            scope["index"] = index;
            out += "<div" + " class=\"" + "tag" + "\"" + " data-word=\"" + rt.s(rt.s(rt.x("item", data, scope))) + "\"" + " data-ev-tap=\"onHot\"" + ">";
            out += rt.e(rt.x("item", data, scope));
            out += "</div>";
          }
          scope = __prevScope;
        }
        out += "</div>";
        out += "</div>";
      }
      out += "<div" + " class=\"" + "ai" + "\"" + ">";
      out += "<div" + " class=\"" + "ai__head" + "\"" + ">";
      out += "<div" + " class=\"" + "ai__badge" + "\"" + ">";
      out += "AI";
      out += "</div>";
      out += "<div" + " class=\"" + "ai__text" + "\"" + ">";
      out += "<span" + " class=\"" + "ai__title" + "\"" + ">";
      out += rt.e(rt.x("aiLoading ? '正在理解你的描述…' : '说不清想听什么？'", data, scope));
      out += "</span>";
      out += "<span" + " class=\"" + "ai__sub" + "\"" + ">";
      out += "用一句话描述场景、心情或风格，AI 帮你找歌";
      out += "</span>";
      out += "</div>";
      out += "</div>";
      out += "<div" + " class=\"" + "ai__input-row" + "\"" + ">";
      out += "<input" + " class=\"" + "ai__input" + "\"" + " value=\"" + rt.s(rt.s(rt.x("keyword", data, scope))) + "\"" + " placeholder=\"" + "例如：适合跑步的英文歌" + "\"" + " data-ev-input=\"onInput\"" + " data-ev-confirm=\"onAi\"" + " autocomplete=\"off\"" + ">";
      out += "<div" + " class=\"" + rt.s("ai__go " + rt.s(rt.x("aiLoading ? 'ai__go--busy' : ''", data, scope))) + "\"" + " data-ev-tap=\"onAi\"" + ">";
      out += rt.e(rt.x("aiLoading ? '思考中' : '帮我找'", data, scope));
      out += "</div>";
      out += "</div>";
      out += "<div" + " class=\"" + "ai__examples" + "\"" + ">";
      {
        const __prevScope = scope;
        const __src_0_0 = rt.x("aiExamples", data, scope);
        scope = Object.assign({}, scope);
        for (const index of rt.keys(__src_0_0)) {
          scope["item"] = rt.at(__src_0_0, index);
          scope["index"] = index;
          out += "<div" + " class=\"" + "ai__example" + "\"" + " data-word=\"" + rt.s(rt.s(rt.x("item", data, scope))) + "\"" + " data-ev-tap=\"onAiExample\"" + ">";
          out += rt.e(rt.x("item", data, scope));
          out += "</div>";
        }
        scope = __prevScope;
      }
      out += "</div>";
      out += "</div>";
      out += "<div" + " class=\"" + "hint-card" + "\"" + ">";
      out += "<span" + " class=\"" + "hint-card__title" + "\"" + ">";
      out += "关于版权";
      out += "</span>";
      out += "<span" + " class=\"" + "hint-card__text" + "\"" + ">";
      out += "搜索结果来自各音乐平台公开接口，部分曲目可能因为版权限制无法播放，可以切换音源再试。";
      out += "</span>";
      out += "</div>";
    }
    if (rt.x("aiNote", data, scope)) {
      out += "<div" + " class=\"" + "ai-note" + "\"" + ">";
      out += "<div" + " class=\"" + "ai-note__badge" + "\"" + ">";
      out += "AI";
      out += "</div>";
      out += "<div" + " class=\"" + "ai-note__main" + "\"" + ">";
      out += "<span" + " class=\"" + "ai-note__title" + "\"" + ">";
      out += rt.e(rt.x("aiNote", data, scope));
      out += "</span>";
      if (rt.x("aiKeywords.length > 1", data, scope)) {
        out += "<span" + " class=\"" + "ai-note__sub" + "\"" + ">";
        out += "试过：" + rt.e(rt.x("aiKeywords", data, scope));
        out += "</span>";
      }
      out += "</div>";
      out += "<div" + " class=\"" + "ai-note__action" + "\"" + " data-ev-tap=\"onAiRetry\"" + ">";
      out += "换个说法";
      out += "</div>";
      out += "</div>";
    }
    if (rt.x("loading", data, scope)) {
      out += "<div" + " class=\"" + "skeleton-list" + "\"" + ">";
      {
        const __prevScope = scope;
        const __src_0_0 = rt.x("[1, 2, 3, 4, 5]", data, scope);
        scope = Object.assign({}, scope);
        for (const index of rt.keys(__src_0_0)) {
          scope["item"] = rt.at(__src_0_0, index);
          scope["index"] = index;
          out += "<div" + " class=\"" + "skeleton sk-row" + "\"" + ">";
          out += "</div>";
        }
        scope = __prevScope;
      }
      out += "</div>";
    }
    out += "<div" + " class=\"" + "error-card" + "\"" + ">";
    out += "<span" + " class=\"" + "error-card__title" + "\"" + ">";
    out += "没能拿到结果";
    out += "</span>";
    out += "<span" + " class=\"" + "error-card__text" + "\"" + ">";
    out += rt.e(rt.x("error", data, scope));
    out += "</span>";
    out += "<div" + " class=\"" + "btn btn--solid" + "\"" + " data-ev-tap=\"onRetry\"" + ">";
    out += "重试";
    out += "</div>";
    out += "</div>";
    if (rt.x("artists.length > 0", data, scope)) {
      out += "<div" + " class=\"" + "artists" + "\"" + ">";
      {
        const __prevScope = scope;
        const __src_0_0 = rt.x("artists", data, scope);
        scope = Object.assign({}, scope);
        for (const index of rt.keys(__src_0_0)) {
          scope["item"] = rt.at(__src_0_0, index);
          scope["index"] = index;
          out += "<div" + " class=\"" + "artist-row" + "\"" + " data-name=\"" + rt.s(rt.s(rt.x("item.name", data, scope))) + "\"" + " data-source=\"" + rt.s(rt.s(rt.x("item.source", data, scope))) + "\"" + " data-ev-tap=\"onArtist\"" + ">";
          out += "<div" + " class=\"" + "artist-row__art" + "\"" + " style=\"" + rt.s(rt.s(rt.x("item.coverStyle", data, scope))) + "\"" + ">";
          if (rt.x("item.cover", data, scope)) {
            out += "<img" + " class=\"" + "cover__img" + "\"" + " src=\"" + rt.s(rt.s(rt.x("item.cover", data, scope))) + "\"" + " style=\"object-fit:cover;\"" + ">";
          }
          out += "<span" + " class=\"" + "cover__initial" + "\"" + ">";
          out += rt.e(rt.x("item.initial", data, scope));
          out += "</span>";
          out += "</div>";
          out += "<div" + " class=\"" + "artist-row__main" + "\"" + ">";
          out += "<span" + " class=\"" + "artist-row__name" + "\"" + ">";
          out += rt.e(rt.x("item.name", data, scope));
          out += "</span>";
          out += "<span" + " class=\"" + "artist-row__meta" + "\"" + ">";
          out += rt.e(rt.x("item.count", data, scope)) + " 首相关歌曲";
          out += "</span>";
          out += "</div>";
          out += "<div" + " class=\"" + "arrow" + "\"" + ">";
          out += "</div>";
          out += "</div>";
        }
        scope = __prevScope;
      }
      out += "</div>";
    }
    out += rt.comp("empty-state", {"wx:else":"","title":"没有匹配到艺人","desc":"试试只搜歌手名，或者切换到「单曲」看看","action":"重新输入"}, {"action":"onReset"}, {});
    if (rt.x("songs.length > 0", data, scope)) {
      out += "<div" + " class=\"" + "result-meta" + "\"" + ">";
      out += "<span" + " class=\"" + "result-meta__text" + "\"" + ">";
      out += "找到 " + rt.e(rt.x("songs.length", data, scope)) + " 首";
      out += "</span>";
      out += "<span" + " class=\"" + "result-meta__hint" + "\"" + ">";
      out += "点击任意一行开始播放";
      out += "</span>";
      out += "</div>";
    }
    if (rt.x("songs.length > 0", data, scope)) {
      out += "<div" + " class=\"" + "tracklist" + "\"" + ">";
      {
        const __prevScope = scope;
        const __src_0_0 = rt.x("songs", data, scope);
        scope = Object.assign({}, scope);
        for (const si of rt.keys(__src_0_0)) {
          scope["item"] = rt.at(__src_0_0, si);
          scope["si"] = si;
          out += rt.comp("song-item", {"item":rt.x("item", data, scope),"active":rt.x("playerItem && playerItem.key === item.key", data, scope),"playing":rt.x("playerPlaying", data, scope)}, {"select":"onSelect"}, {"si":rt.x("si", data, scope)});
        }
        scope = __prevScope;
      }
      out += "</div>";
    }
    if (rt.x("hasMore", data, scope)) {
      out += "<div" + " class=\"" + "more" + "\"" + " data-ev-tap=\"onLoadMore\"" + ">";
      out += rt.e(rt.x("loadingMore ? '正在加载…' : '加载更多'", data, scope));
      out += "</div>";
    }
    if (rt.x("songs.length === 0", data, scope)) {
      out += rt.comp("empty-state", {"title":"没有找到相关歌曲","desc":"换个关键词，或者切换音源再试一次","action":"重新输入"}, {"action":"onReset"}, {});
    }
    out += "</div>";
    out += "</div>";
    out += rt.comp("mini-player", {"item":rt.x("playerItem", data, scope),"playing":rt.x("playerPlaying", data, scope),"loading":rt.x("playerLoading", data, scope),"progress":rt.x("playerProgress", data, scope),"queueCount":rt.x("queueCount", data, scope)}, {"open":"onOpenPlayer","toggle":"onToggle","queue":"onOpenQueue"}, {});
    out += rt.comp("app-drawer", {"show":rt.x("showDrawer", data, scope),"active":"search"}, {"close":"onCloseDrawer"}, {});
    out += "</div>";
  return out;
},
  "pages/settings/settings": function(data, rt, scope) {
  let out = '';
  scope = scope || {};
    out += "<div" + " class=\"" + rt.s("page-root " + rt.s(rt.x("themeClass", data, scope))) + "\"" + ">";
    out += rt.comp("app-bar", {"back":""}, {"back":"onBack","search":"onSearch","home":"onHome"}, {});
    out += "<div" + " class=\"" + "view" + "\"" + ">";
    out += "<div" + " class=\"" + "page" + "\"" + ">";
    out += "<div" + " class=\"" + "seg" + "\"" + ">";
    out += "<div" + " class=\"" + "seg__inner" + "\"" + ">";
    {
      const __prevScope = scope;
      const __src_0_0 = rt.x("tabs", data, scope);
      scope = Object.assign({}, scope);
      for (const index of rt.keys(__src_0_0)) {
        scope["item"] = rt.at(__src_0_0, index);
        scope["index"] = index;
        out += "<div" + " class=\"" + rt.s("seg__item " + rt.s(rt.x("tab === item.key ? 'is-on' : ''", data, scope))) + "\"" + " data-key=\"" + rt.s(rt.s(rt.x("item.key", data, scope))) + "\"" + " data-ev-tap=\"onTab\"" + ">";
        out += rt.e(rt.x("item.label", data, scope));
        out += "</div>";
      }
      scope = __prevScope;
    }
    out += "</div>";
    out += "</div>";
    if (rt.x("tab === 'play'", data, scope)) {
      out += "<div" + " class=\"" + "set-card" + "\"" + ">";
      out += "<span" + " class=\"" + "set-card__title" + "\"" + ">";
      out += "播放";
      out += "</span>";
      out += "<span" + " class=\"" + "set-card__sub" + "\"" + ">";
      out += "音质与连播偏好会保存在本机";
      out += "</span>";
      out += "<div" + " class=\"" + "divider set-divider" + "\"" + ">";
      out += "</div>";
      out += "<div" + " class=\"" + "set-block" + "\"" + ">";
      out += "<span" + " class=\"" + "set-label" + "\"" + ">";
      out += "音质";
      out += "</span>";
      out += "<span" + " class=\"" + "set-hint" + "\"" + ">";
      out += "请求 320K 时若音源仅提供 128K 会自动降级";
      out += "</span>";
      out += "<div" + " class=\"" + "segs" + "\"" + ">";
      {
        const __prevScope = scope;
        const __src_0_0 = rt.x("qualities", data, scope);
        scope = Object.assign({}, scope);
        for (const index of rt.keys(__src_0_0)) {
          scope["item"] = rt.at(__src_0_0, index);
          scope["index"] = index;
          out += "<div" + " class=\"" + rt.s("segs__item " + rt.s(rt.x("settings.quality === item.key ? 'is-on' : ''", data, scope))) + "\"" + " data-key=\"" + rt.s(rt.s(rt.x("item.key", data, scope))) + "\"" + " data-ev-tap=\"onQuality\"" + ">";
          out += rt.e(rt.x("item.label", data, scope));
          out += "</div>";
        }
        scope = __prevScope;
      }
      out += "</div>";
      out += "</div>";
      out += "<div" + " class=\"" + "divider" + "\"" + ">";
      out += "</div>";
      out += "<div" + " class=\"" + "set-row" + "\"" + ">";
      out += "<div" + " class=\"" + "set-row__text" + "\"" + ">";
      out += "<span" + " class=\"" + "set-label" + "\"" + ">";
      out += "自动播放下一首";
      out += "</span>";
      out += "<span" + " class=\"" + "set-hint" + "\"" + ">";
      out += "一曲结束后继续播放队列";
      out += "</span>";
      out += "</div>";
      out += rt.switch(rt.x("settings.autoNext", data, scope), "#0e7d8c", " data-ev-change=\"onAutoNext\"");
      out += "</div>";
      out += "<div" + " class=\"" + "divider" + "\"" + ">";
      out += "</div>";
      out += "<div" + " class=\"" + "set-block" + "\"" + ">";
      out += "<span" + " class=\"" + "set-label" + "\"" + ">";
      out += "默认播放模式";
      out += "</span>";
      out += "<div" + " class=\"" + "segs segs--wrap" + "\"" + ">";
      {
        const __prevScope = scope;
        const __src_0_0 = rt.x("modes", data, scope);
        scope = Object.assign({}, scope);
        for (const index of rt.keys(__src_0_0)) {
          scope["item"] = rt.at(__src_0_0, index);
          scope["index"] = index;
          out += "<div" + " class=\"" + rt.s("segs__item " + rt.s(rt.x("settings.playMode === item.key ? 'is-on' : ''", data, scope))) + "\"" + " data-key=\"" + rt.s(rt.s(rt.x("item.key", data, scope))) + "\"" + " data-ev-tap=\"onMode\"" + ">";
          out += rt.e(rt.x("item.label", data, scope));
          out += "</div>";
        }
        scope = __prevScope;
      }
      out += "</div>";
      out += "</div>";
      out += "</div>";
    }
    out += "<div" + " class=\"" + "set-card" + "\"" + ">";
    out += "<span" + " class=\"" + "set-card__title" + "\"" + ">";
    out += "默认音源";
    out += "</span>";
    out += "<span" + " class=\"" + "set-card__sub" + "\"" + ">";
    out += "决定搜索默认项与播放时优先使用的音源。首页榜单固定取网易云榜单数据，播放时再按这里的设置换源。";
    out += "</span>";
    out += "<div" + " class=\"" + "src-list" + "\"" + ">";
    {
      const __prevScope = scope;
      const __src_0_0 = rt.x("sources", data, scope);
      scope = Object.assign({}, scope);
      for (const index of rt.keys(__src_0_0)) {
        scope["item"] = rt.at(__src_0_0, index);
        scope["index"] = index;
        out += "<div" + " class=\"" + rt.s("src " + rt.s(rt.x("settings.defaultSource === item.key ? 'is-on' : ''", data, scope))) + "\"" + " data-key=\"" + rt.s(rt.s(rt.x("item.key", data, scope))) + "\"" + " data-ev-tap=\"onSource\"" + ">";
        out += "<div" + " class=\"" + "src__badge" + "\"" + ">";
        out += rt.e(rt.x("item.badge", data, scope));
        out += "</div>";
        out += "<div" + " class=\"" + "src__main" + "\"" + ">";
        out += "<span" + " class=\"" + "src__name" + "\"" + ">";
        out += rt.e(rt.x("item.name", data, scope));
        out += "</span>";
        if (rt.x("item.note", data, scope)) {
          out += "<span" + " class=\"" + "src__note" + "\"" + ">";
          out += rt.e(rt.x("item.note", data, scope));
          out += "</span>";
        }
        out += "</div>";
        if (rt.x("item.blocked", data, scope)) {
          out += "<div" + " class=\"" + "src__warn" + "\"" + ">";
          out += "暂不可用";
          out += "</div>";
        }
        out += "<div" + " class=\"" + rt.s("radio " + rt.s(rt.x("settings.defaultSource === item.key ? 'is-on' : ''", data, scope))) + "\"" + ">";
        out += "<div" + " class=\"" + "radio__dot" + "\"" + ">";
        out += "</div>";
        out += "</div>";
        out += "</div>";
      }
      scope = __prevScope;
    }
    out += "</div>";
    out += "<span" + " class=\"" + "set-hint" + "\"" + ">";
    out += "某个音源连续解析失败后会被自动暂停 10 分钟，播放时改由其它音源接手，不会影响听歌。";
    out += "</span>";
    out += "<div" + " class=\"" + "btn-row" + "\"" + ">";
    out += "<div" + " class=\"" + "btn btn--ghost" + "\"" + " data-ev-tap=\"onResetHealth\"" + ">";
    out += "重新检测音源";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "set-card" + "\"" + ">";
    out += "<span" + " class=\"" + "set-card__title" + "\"" + ">";
    out += "外部 Meting 地址";
    out += "</span>";
    out += "<span" + " class=\"" + "set-hint" + "\"" + ">";
    out += "地址需要包含 {server} / {type} / {id} 占位符，留空则用内置实例（kfjie → 清羽 → qijieya 依次兜底）。填了但不通也不会全灭，会自动往后切。";
    out += "</span>";
    out += "<input" + " class=\"" + "field" + "\"" + " value=\"" + rt.s(rt.s(rt.x("apiInput", data, scope))) + "\"" + " placeholder=\"" + "https://your-meting.example/api" + "\"" + " data-ev-input=\"onApiInput\"" + " autocomplete=\"off\"" + ">";
    if (rt.x("apiError", data, scope)) {
      out += "<span" + " class=\"" + "field-error" + "\"" + ">";
      out += rt.e(rt.x("apiError", data, scope));
      out += "</span>";
    }
    out += "<div" + " class=\"" + "btn-row" + "\"" + ">";
    out += "<div" + " class=\"" + "btn btn--ghost" + "\"" + " data-ev-tap=\"onResetApi\"" + ">";
    out += "恢复默认";
    out += "</div>";
    out += "<div" + " class=\"" + "btn btn--ghost" + "\"" + " data-ev-tap=\"onTestApi\"" + ">";
    out += "测试连接";
    out += "</div>";
    out += "<div" + " class=\"" + "btn btn--solid" + "\"" + " data-ev-tap=\"onSaveApi\"" + ">";
    out += "保存";
    out += "</div>";
    out += "</div>";
    if (rt.x("testMessage", data, scope)) {
      out += "<div" + " class=\"" + rt.s("test test--" + rt.s(rt.x("testState", data, scope))) + "\"" + ">";
      out += rt.e(rt.x("testMessage", data, scope));
      out += "</div>";
    }
    out += "</div>";
    out += "<div" + " class=\"" + "set-card" + "\"" + ">";
    out += "<span" + " class=\"" + "set-card__title" + "\"" + ">";
    out += "音源诊断";
    out += "</span>";
    out += "<span" + " class=\"" + "set-hint" + "\"" + ">";
    out += "逐层排查：接口能不能搜到歌 → 能不能解析出直链 → 直链在手机上能不能播 → 每家实例各自通不通 → iTunes 试听兜底通不通。放不出声时先跑一遍。";
    out += "</span>";
    out += "<div" + " class=\"" + "diag" + "\"" + ">";
    {
      const __prevScope = scope;
      const __src_0_0 = rt.x("diagSteps", data, scope);
      scope = Object.assign({}, scope);
      for (const index of rt.keys(__src_0_0)) {
        scope["item"] = rt.at(__src_0_0, index);
        scope["index"] = index;
        out += "<div" + " class=\"" + "diag__row" + "\"" + ">";
        out += "<div" + " class=\"" + rt.s("diag__dot diag__dot--" + rt.s(rt.x("item.status", data, scope))) + "\"" + ">";
        out += "</div>";
        out += "<div" + " class=\"" + "diag__text" + "\"" + ">";
        out += "<span" + " class=\"" + "diag__label" + "\"" + ">";
        out += rt.e(rt.x("item.label", data, scope));
        out += "</span>";
        out += "<span" + " class=\"" + "diag__detail" + "\"" + ">";
        out += rt.e(rt.x("item.detail", data, scope));
        out += "</span>";
        out += "</div>";
        out += "</div>";
      }
      scope = __prevScope;
    }
    if (rt.x("diagSteps.length === 0", data, scope)) {
      out += "<span" + " class=\"" + "diag__empty" + "\"" + ">";
      out += "还没跑过诊断";
      out += "</span>";
    }
    out += "</div>";
    if (rt.x("diagDownloadHosts.length > 0", data, scope)) {
      out += "<div" + " class=\"" + "diag__hosts" + "\"" + ">";
      out += "<span" + " class=\"" + "diag__hosts-title" + "\"" + ">";
      out += "需要加入 downloadFile 合法域名的地址";
      out += "</span>";
      {
        const __prevScope = scope;
        const __src_0_3 = rt.x("diagDownloadHosts", data, scope);
        scope = Object.assign({}, scope);
        for (const index of rt.keys(__src_0_3)) {
          scope["item"] = rt.at(__src_0_3, index);
          scope["index"] = index;
          out += "<div" + " class=\"" + "host" + "\"" + " data-host=\"" + rt.s(rt.s(rt.x("item", data, scope))) + "\"" + " data-ev-tap=\"onCopyHost\"" + ">";
          out += "<span" + " class=\"" + "host__text" + "\"" + ">";
          out += rt.e(rt.x("item", data, scope));
          out += "</span>";
          out += "<span" + " class=\"" + "host__copy" + "\"" + ">";
          out += "复制";
          out += "</span>";
          out += "</div>";
        }
        scope = __prevScope;
      }
      out += "<span" + " class=\"" + "diag__hosts-tip" + "\"" + ">";
      out += "小程序后台 → 开发管理 → 开发设置 → 服务器域名 → downloadFile 合法域名。酷狗走同源流，只需第一项；网易云会跳到 m7xx / m8xx 那 8 台，也必须一起加。";
      out += "</span>";
      out += "</div>";
    }
    if (rt.x("diagRequestHosts.length > 0", data, scope)) {
      out += "<div" + " class=\"" + "diag__hosts" + "\"" + ">";
      out += "<span" + " class=\"" + "diag__hosts-title" + "\"" + ">";
      out += "需要加入 request 合法域名的地址";
      out += "</span>";
      {
        const __prevScope = scope;
        const __src_0_3 = rt.x("diagRequestHosts", data, scope);
        scope = Object.assign({}, scope);
        for (const index of rt.keys(__src_0_3)) {
          scope["item"] = rt.at(__src_0_3, index);
          scope["index"] = index;
          out += "<div" + " class=\"" + "host" + "\"" + " data-host=\"" + rt.s(rt.s(rt.x("item", data, scope))) + "\"" + " data-ev-tap=\"onCopyHost\"" + ">";
          out += "<span" + " class=\"" + "host__text" + "\"" + ">";
          out += rt.e(rt.x("item", data, scope));
          out += "</span>";
          out += "<span" + " class=\"" + "host__copy" + "\"" + ">";
          out += "复制";
          out += "</span>";
          out += "</div>";
        }
        scope = __prevScope;
      }
      out += "<span" + " class=\"" + "diag__hosts-tip" + "\"" + ">";
      out += "同一页面里的「request 合法域名」，这几项都要加，少一个对应的备用源就用不上";
      out += "</span>";
      out += "</div>";
    }
    out += "<div" + " class=\"" + "btn-row" + "\"" + ">";
    out += "<div" + " class=\"" + "btn btn--solid" + "\"" + " data-ev-tap=\"onRunDiagnose\"" + ">";
    out += "\n              " + rt.e(rt.x("diagRunning ? '诊断中…' : '开始诊断'", data, scope)) + "\n            ";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "set-card" + "\"" + ">";
    out += "<span" + " class=\"" + "set-card__title" + "\"" + ">";
    out += "音频中转地址";
    out += "</span>";
    out += "<span" + " class=\"" + "set-hint" + "\"" + ">";
    out += "各平台 CDN 域名（" + rt.e(rt.x("whitelistTip", data, scope)) + " 等）经常变，逐个加白名单很难维护。自建一个 302 中转后只填这里，白名单里只需要你自己的域名。留空表示直连。";
    out += "</span>";
    out += "<input" + " class=\"" + "field" + "\"" + " value=\"" + rt.s(rt.s(rt.x("proxyInput", data, scope))) + "\"" + " placeholder=\"" + "https://your-domain.com/audio?url={url}" + "\"" + " data-ev-input=\"onProxyInput\"" + " autocomplete=\"off\"" + ">";
    out += "<div" + " class=\"" + "btn-row" + "\"" + ">";
    out += "<div" + " class=\"" + "btn btn--ghost" + "\"" + " data-ev-tap=\"onSaveProxy\"" + ">";
    out += "保存";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "set-card" + "\"" + ">";
    out += "<div" + " class=\"" + "set-row" + "\"" + ">";
    out += "<div" + " class=\"" + "set-row__text" + "\"" + ">";
    out += "<span" + " class=\"" + "set-label" + "\"" + ">";
    out += "AI 智能搜索";
    out += "</span>";
    out += "<span" + " class=\"" + "set-hint" + "\"" + ">";
    out += "使用 " + rt.e(rt.x("aiModel", data, scope)) + " 把一句话转换成搜索条件";
    out += "</span>";
    out += "</div>";
    out += rt.switch(rt.x("settings.aiEnabled", data, scope), "#0e7d8c", " data-ev-change=\"onAiToggle\"");
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "set-card" + "\"" + ">";
    out += "<span" + " class=\"" + "set-card__title" + "\"" + ">";
    out += "主题";
    out += "</span>";
    out += "<span" + " class=\"" + "set-card__sub" + "\"" + ">";
    out += "顶栏保持墨绿，内容区跟随深浅色切换";
    out += "</span>";
    out += "<div" + " class=\"" + "theme" + "\"" + " data-key=\"" + "system" + "\"" + " data-ev-tap=\"onTheme\"" + ">";
    out += "<div" + " class=\"" + "theme__preview theme__preview--auto" + "\"" + ">";
    out += "<div" + " class=\"" + "theme__half" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "theme__text" + "\"" + ">";
    out += "<span" + " class=\"" + "set-label" + "\"" + ">";
    out += "跟随系统";
    out += "</span>";
    out += "<span" + " class=\"" + "set-hint" + "\"" + ">";
    out += "随系统的深色模式自动切换";
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + rt.s("radio " + rt.s(rt.x("settings.theme === 'system' ? 'is-on' : ''", data, scope))) + "\"" + ">";
    out += "<div" + " class=\"" + "radio__dot" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "divider" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "theme" + "\"" + " data-key=\"" + "light" + "\"" + " data-ev-tap=\"onTheme\"" + ">";
    out += "<div" + " class=\"" + "theme__preview theme__preview--light" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "theme__text" + "\"" + ">";
    out += "<span" + " class=\"" + "set-label" + "\"" + ">";
    out += "浅色";
    out += "</span>";
    out += "<span" + " class=\"" + "set-hint" + "\"" + ">";
    out += "#f4f7fa 内容区，适合白天";
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + rt.s("radio " + rt.s(rt.x("settings.theme === 'light' ? 'is-on' : ''", data, scope))) + "\"" + ">";
    out += "<div" + " class=\"" + "radio__dot" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "divider" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "theme" + "\"" + " data-key=\"" + "dark" + "\"" + " data-ev-tap=\"onTheme\"" + ">";
    out += "<div" + " class=\"" + "theme__preview theme__preview--dark" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "theme__text" + "\"" + ">";
    out += "<span" + " class=\"" + "set-label" + "\"" + ">";
    out += "深色";
    out += "</span>";
    out += "<span" + " class=\"" + "set-hint" + "\"" + ">";
    out += "#0a1317 内容区，夜里更护眼";
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + rt.s("radio " + rt.s(rt.x("settings.theme === 'dark' ? 'is-on' : ''", data, scope))) + "\"" + ">";
    out += "<div" + " class=\"" + "radio__dot" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "set-card" + "\"" + ">";
    out += "<span" + " class=\"" + "set-card__title" + "\"" + ">";
    out += "配色说明";
    out += "</span>";
    out += "<span" + " class=\"" + "set-hint" + "\"" + ">";
    out += "墨绿渐变顶栏、浅蓝白内容区与青色强调色参考 Meting Player 网页版；榜单封面用渐变加单字代替版权图片。";
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "set-card" + "\"" + ">";
    out += "<div" + " class=\"" + "set-row" + "\"" + ">";
    out += "<span" + " class=\"" + "set-label" + "\"" + ">";
    out += "存储占用";
    out += "</span>";
    out += "<span" + " class=\"" + "set-value" + "\"" + ">";
    out += rt.e(rt.x("storageKB", data, scope)) + " KB";
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "divider" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "act" + "\"" + " data-ev-tap=\"onClearCache\"" + ">";
    out += "<span" + " class=\"" + "act__label" + "\"" + ">";
    out += "清空搜索缓存";
    out += "</span>";
    out += "<span" + " class=\"" + "act__hint" + "\"" + ">";
    out += "删除 10 分钟内缓存的结果";
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "divider" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "act" + "\"" + " data-ev-tap=\"onClearAudioCache\"" + ">";
    out += "<span" + " class=\"" + "act__label" + "\"" + ">";
    out += "清空播放地址缓存";
    out += "</span>";
    out += "<span" + " class=\"" + "act__hint" + "\"" + ">";
    out += "已缓存 " + rt.e(rt.x("audioCacheCount", data, scope)) + " 首 · 本地预下载 " + rt.e(rt.x("preloadFileCount", data, scope)) + " 首，清空后下次会重新解析";
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "divider" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "act" + "\"" + " data-ev-tap=\"onShowPlaybackLog\"" + ">";
    out += "<span" + " class=\"" + "act__label" + "\"" + ">";
    out += "后台连播自检";
    out += "</span>";
    out += "<span" + " class=\"" + "act__hint" + "\"" + ">";
    out += rt.e(rt.x("bgSummary", data, scope)) + "，点开看时间线";
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "divider" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "act" + "\"" + " data-ev-tap=\"onClearSearchHistory\"" + ">";
    out += "<span" + " class=\"" + "act__label" + "\"" + ">";
    out += "清空搜索历史";
    out += "</span>";
    out += "<span" + " class=\"" + "act__hint" + "\"" + ">";
    out += "首页搜索页的关键词记录";
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "divider" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "act" + "\"" + " data-ev-tap=\"onClearHistory\"" + ">";
    out += "<span" + " class=\"" + "act__label" + "\"" + ">";
    out += "清空播放记录";
    out += "</span>";
    out += "<span" + " class=\"" + "act__hint" + "\"" + ">";
    out += "最近播放列表";
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "divider" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "act" + "\"" + " data-ev-tap=\"onClearFavorites\"" + ">";
    out += "<span" + " class=\"" + "act__label act__label--danger" + "\"" + ">";
    out += "清空收藏";
    out += "</span>";
    out += "<span" + " class=\"" + "act__hint" + "\"" + ">";
    out += "已收藏的歌曲";
    out += "</span>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "set-card" + "\"" + ">";
    out += "<span" + " class=\"" + "set-card__title" + "\"" + ">";
    out += "恢复默认";
    out += "</span>";
    out += "<span" + " class=\"" + "set-hint" + "\"" + ">";
    out += "会重置接口地址、主题与全部本地记录，操作不可撤销。";
    out += "</span>";
    out += "<div" + " class=\"" + "btn btn--line btn--danger" + "\"" + " data-ev-tap=\"onResetAll\"" + ">";
    out += "\n            恢复默认设置\n          ";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "about-hero" + "\"" + ">";
    out += "<div" + " class=\"" + "about-hero__mark" + "\"" + ">";
    out += "<div" + " class=\"" + "about-wave" + "\"" + ">";
    out += "<div" + " class=\"" + "about-wave__bar" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "about-wave__bar about-wave__bar--hi" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "about-wave__bar about-wave__bar--mid" + "\"" + ">";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += "<span" + " class=\"" + "about-hero__name" + "\"" + ">";
    out += "Meting Player";
    out += "</span>";
    out += "<span" + " class=\"" + "about-hero__sub" + "\"" + ">";
    out += "多音源在线音乐播放器 · 微信小程序教育版";
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "set-card" + "\"" + ">";
    out += "<div" + " class=\"" + "set-row" + "\"" + ">";
    out += "<span" + " class=\"" + "set-label" + "\"" + ">";
    out += "版本";
    out += "</span>";
    out += "<span" + " class=\"" + "set-value" + "\"" + ">";
    out += "v" + rt.e(rt.x("appVersion", data, scope));
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "divider" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "set-row" + "\"" + ">";
    out += "<span" + " class=\"" + "set-label" + "\"" + ">";
    out += "AppID";
    out += "</span>";
    out += "<span" + " class=\"" + "set-value" + "\"" + ">";
    out += rt.e(rt.x("appId", data, scope));
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "divider" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "set-row" + "\"" + ">";
    out += "<span" + " class=\"" + "set-label" + "\"" + ">";
    out += "AI 模型";
    out += "</span>";
    out += "<span" + " class=\"" + "set-value" + "\"" + ">";
    out += rt.e(rt.x("aiModel", data, scope));
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "divider" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "set-row" + "\"" + ">";
    out += "<div" + " class=\"" + "set-row__text" + "\"" + ">";
    out += "<span" + " class=\"" + "set-label" + "\"" + ">";
    out += "Meting";
    out += "</span>";
    out += "<span" + " class=\"" + "set-hint" + "\"" + ">";
    out += "开源音乐 API 框架";
    out += "</span>";
    out += "</div>";
    out += "<span" + " class=\"" + "set-link" + "\"" + " data-url=\"" + "https://github.com/metowolf/Meting" + "\"" + " data-ev-tap=\"onCopyLink\"" + ">";
    out += "复制链接";
    out += "</span>";
    out += "</div>";
    out += "<div" + " class=\"" + "divider" + "\"" + ">";
    out += "</div>";
    out += "<div" + " class=\"" + "set-row" + "\"" + ">";
    out += "<div" + " class=\"" + "set-row__text" + "\"" + ">";
    out += "<span" + " class=\"" + "set-label" + "\"" + ">";
    out += "Meting-API";
    out += "</span>";
    out += "<span" + " class=\"" + "set-hint" + "\"" + ">";
    out += "标准化的 Meting 接口实现";
    out += "</span>";
    out += "</div>";
    out += "<span" + " class=\"" + "set-link" + "\"" + " data-url=\"" + "https://github.com/metowolf/Meting-API" + "\"" + " data-ev-tap=\"onCopyLink\"" + ">";
    out += "复制链接";
    out += "</span>";
    out += "</div>";
    out += "</div>";
    out += "<div" + " class=\"" + "about-note" + "\"" + ">";
    out += "<span" + " class=\"" + "about-note__text" + "\"" + ">";
    out += "音频与封面版权归各音乐平台所有，本项目仅用于学习与技术演示。数据保存在本机，不上传服务器。";
    out += "</span>";
    out += "</div>";
    out += "</div>";
    out += "</div>";
    out += rt.comp("mini-player", {"item":rt.x("playerItem", data, scope),"playing":rt.x("playerPlaying", data, scope),"loading":rt.x("playerLoading", data, scope),"progress":rt.x("playerProgress", data, scope),"queueCount":rt.x("queueCount", data, scope),"aboveTab":rt.x("false", data, scope)}, {"open":"onOpenPlayer","toggle":"onToggle","queue":"onOpenQueue"}, {});
    out += "</div>";
  return out;
},
});
