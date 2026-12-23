    (function () {
      "use strict";

      const CONFIG = {
        siteTitle: "د. أويس منصور",
        // different wording on purpose, so the two sections do not repeat each other or the nav labels
        aboutHeadings: {
          home: { eyebrow: "أهلًا بكم", title: "مع الدكتور أويس منصور" },
          page: { eyebrow: "نبذة تعريفية", title: "الدكتور أويس منصور" }
        },
        // replace with the final site description when approved
        footerDescription: "موقع يجمع خطب الجمعة وشروح الكتب والبرامج والأسئلة والمختارات في مكان واحد منظم، ويسهّل الوصول إلى المحتوى العلمي ومشاركته.",
        channelId: "UCEaeCkxU1dx4jZqCeGQJ1gQ",
        uploadsPlaylist: "UUEaeCkxU1dx4jZqCeGQJ1gQ",
        placeholderVideoId: "",      // user fills: an 11-character YouTube video ID
        showDurations: true,
        articlesPerPage: 8,        // set to 4 to test pagination while there are few articles
        // mock durations: replace with real values from the channel when videos are connected
        mockDurationsSec: [1260, 1500, 1800, 2100, 2700, 3300, 3600, 4320, 1980],
        youtubeChannel: "https://www.youtube.com/@OwaisMansourOfficial",
        youtubeApiKey: "PASTE_KEY_HERE",
        youtubeChannelUrl: "https://youtube.com/@owaismansourofficial",
        tiktok: "https://www.tiktok.com/@OwaisMansourOfficial",
        instagram: "https://www.instagram.com/OwaisMansourOfficial",
        facebook: "https://www.facebook.com/OwaisMansourOfficial",
        // placeholder messages: replace with a list approved by the Sheikh's team after scholarly review
        dailyMessages: [
          "اللهم بارك لنا في يومنا وأصلح لنا شأننا كله",
          "نسأل الله أن يجعل جمعتنا خيرًا وبركة",
          "اللهم اجعل القرآن ربيع قلوبنا",
          "نسأل الله لنا ولكم الهداية والتوفيق",
          "اللهم اغفر لنا ولوالدينا وللمسلمين",
          "نسأل الله أن يتقبل منا ومنكم صالح الأعمال",
          "اللهم ارزقنا علمًا نافعًا وعملًا صالحًا"
        ],
        videos: [
          {"id":"u_qLCQKB1Eo","title":"من خرج من رحمة الله فهو شقي","date":"2026-12-15"},
          {"id":"kCeHqvEbbOw","title":"لماذا احتجز الله رحمته؟","date":"2026-12-14"},
          {"id":"r_25JCWnDVg","title":"قول ابن الجوزي عن رحمة الله","date":"2026-12-14"},
          {"id":"3CN4UZvw8ao","title":"من كان فيه قسوة","date":"2026-12-13"},
          {"id":"Iib2xu9jm4k","title":"كتاب فقه السنة .. الحلقه 23","date":"2026-12-13"},
          {"id":"Lq6u_M0VEPs","title":"لله 100 رحمة","date":"2026-12-13"},
          {"id":"g_omZ8mEtJw","title":"ان رحمة الله فاقت كل شيء","date":"2026-12-12"},
          {"id":"6W2T5t4rDXQ","title":"صفة الرحمن","date":"2026-12-12"},
          {"id":"9ghWSk2zIzY","title":"من ضمن اسم الله الأعظم","date":"2026-12-11"},
          {"id":"ovSD6h1Od-A","title":"العدل بين الاولاد والبنات","date":"2026-12-11"},
          {"id":"4yOpoMssHuc","title":"كتاب فقه السنة .. الحلقه 22","date":"2026-12-11"},
          {"id":"q3En1WF89Jc","title":"اسم الله الأعظم","date":"2026-12-11"},
          {"id":"QI5fUuUWnMc","title":"نقرأ الفاتحة 40 مرة يومياً","date":"2026-12-10"},
          {"id":"9dyw_V0rf2s","title":"كتاب فقه السنة .. الحلقه 12","date":"2026-11-25"},
          {"id":"vMv2-mstRno","title":"كتاب فقه السنة .. الحلقه 11","date":"2026-11-24"},
          {"id":"pkvVqkJUppI","title":"كتاب فقه السنة .. الحلقه 10","date":"2026-11-22"},
          {"id":"nX8dX_GtJ5g","title":"كتاب فقه السنة .. الحلقه 8","date":"2026-11-18"},
          {"id":"gxRdvfSEwZw","title":"كتاب فقه السنة .. الحلقه 7","date":"2026-11-17"},
          {"id":"Hty1mJwtwVo","title":"كتاب فقه السنة .. الحلقه 6","date":"2026-11-15"},
          {"id":"ytg6sTDsyyw","title":"كتاب فقه السنة .. الحلقه 5","date":"2026-11-12"},
          {"id":"6VmdlZ5A5Vo","title":"كتاب فقه السنة .. الحلقه 4","date":"2026-11-11"},
          {"id":"IMnS0HUHB6g","title":"كتاب فقه السنة .. الحلقه 3","date":"2026-11-10"},
          {"id":"1CoAZiYd_8o","title":"كتاب فقه السنة .. الحلقه 2","date":"2026-11-09"},
          {"id":"KIAql5eQloE","title":"كتاب فقه السنة .. الحلقه 1","date":"2026-11-08"},
          {"id":"tqu5tL9ceTQ","title":"اسئلة عامة","date":"2026-11-06"},
          {"id":"c-vgQZixzm4","title":"كتاب لمعة الاعتقاد الحلقة (١٥)","date":"2026-10-13"},
          {"id":"pWzgwWNQocE","title":"كتب على الإنسان الذنوب","date":"2026-09-01"},
          {"id":"pF0ejGZimpY","title":"حلقة مع بشمهندس زياد عامر عن مسجد الغفران","date":"2026-08-25"},
          {"id":"aSLWsZO5JmY","title":"دخل النــ،ـار في ذبابة!","date":"2026-08-18"},
          {"id":"NYlxBaEYHI4","title":"صغائر الأعمال","date":"2026-08-11"},
          {"id":"JSJv-9vztP8","title":"خواتيم الأعمال","date":"2026-08-04"},
          {"id":"gjjf6h6A1gE","title":"من الفقير ومن الغني؟","date":"2026-07-28"},
          {"id":"yI79Za4dZ6M","title":"ما تظنه نجاة قد يكون هلاك","date":"2026-07-21"},
          {"id":"1VB6TyWw52s","title":"معجزة القرآن الكريم واخبار النبي ﷺ. عن الامم السابقه وعن احوال غيبيه ( الحلقة ١ )","date":"2026-07-14"},
          {"id":"7lbILMn-YqI","title":"4 شروط للتوبة","date":"2026-07-14"},
          {"id":"wbJKaVXFtd4","title":"قصص عن التوبة","date":"2026-07-07"},
          {"id":"DiPBhqF1mfE","title":"باب التوبة مفتوح","date":"2026-06-30"},
          {"id":"o2AGdc_afUo","title":"التوبة ومشتقاتها","date":"2026-06-22"},
          {"id":"vMaMfZb9ZU4","title":"البيوت الآمنه","date":"2026-06-18"},
          {"id":"6xcbEr5pNxQ","title":"اسئلة ومناقشات عامه","date":"2026-06-17"},
          {"id":"xfJWDKr6CTg","title":"توبة العبد","date":"2026-06-16"},
          {"id":"G2RztjVDBvU","title":"أعمال تجلب المغفرة","date":"2026-06-09"},
          {"id":"iUQDkG06i8A","title":"العفو، الغفران والصفح","date":"2026-06-02"},
          {"id":"vkP9y23DFmU","title":"نسائم الغفران كل يوم ثلاثاء على حسابات دكتور أويس منصور الساعة 11 مساًء","date":"2026-05-30"},
          {"id":"04m0urnfS18","title":"اسئلة ومناقشات عامة","date":"2026-05-02"},
          {"id":"pR2S_dk94rA","title":"خطبة الجمعة: الحفاظ على النعم حتى لا تفنى"},
          {"id":"X_EeHCHOmGo","title":"خطبة الجمعة 1 نوفمبر بعنوان: واعدوا لهم ما استطعتم من قوة"},
          {"id":"mE_iqL7C86I","title":"خطبة الجمعة 4 أكتوبر لدكتور أويس منصور بعنوان: وما النصر إلا من عند الله"},
          {"id":"n8iCXhnpcvs","title":"خطبة الجمعة 23 أغسطس 2024 حذيفة بن اليمان"},
          {"id":"o5ZHm82UMlE","title":"خطبة الجمعة بعنوان: دعوات الرسل على قومهم وما بين رسولنا الأكرم صلى الله عليه وسلم مع قومه"},
          {"id":"AIOJdw9ohTE","title":"خطبة الجمعة: اعمالنا الصالحه يوم القيامه"},
          {"id":"1Wf7ZqSyo1k","title":"خطبة الجمعة بعنوان: الجزاء من جنس العمل دنيا واخره"},
          {"id":"VhHEM5q2jRQ","title":"خطبة الجمعة للدكتور أويس منصور بعنوان: تعامل النبى صلى الله عليه وسلم مع المواقف"},
          {"id":"dCEPZn-SZys","title":"خطبة الجمعة: من خان حى على الصلاة خان حى على الكفاح"},
          {"id":"bcb51SPRWYs","title":"سؤال وجواب : هل يختار الانسان  قدره في السحر؟ ( الأخذ بالأسباب لعلاج السحر والحسد والهم ) !!!!!","date":"2023-08-04"},
          {"id":"x67ePoSW34Y","title":"خطبة الجمعة مصر معلومات قيمة بعنوان اقرأ كتابك","date":"2022-01-07"},
          {"id":"5z43xx5oc-o","title":"خطبة الجمعة مصر معلومات قيمة بعنوان ومر عام من حياتنا","date":"2021-12-31"},
          {"id":"hmX9LiUsfgw","title":"خطبة الجمعة مصر معلومات قيمة بعنوان اقرأ بإسم ربك","date":"2021-12-24"}
        ],
        books: [
          {
            id: 1,
            title: "الزواجر عن اقتراف الكبائر",
            overview: "يُعد كتاب «الزواجر عن اقتراف الكبائر» للإمام شهاب الدين أحمد بن محمد بن علي بن حجر الهيتمي (ت 974هـ) من أبرز وأوسع المصنفات الفقهية والتربوية في بيان الذنوب الكبيرة والتحذير من الوقوع فيها، وبيان مراتبها وأحكامها في ضوء الشريعة الإسلامية.\n\nاستهل المؤلف كتابه بمقدمة علمية وافية في حدّ الكبيرة وتعريفها وضابطها عند أئمة الفقه والحديث، وما وقع للناس من تساهل في بعض الذنوب، ثم أتبع ذلك ببيان منهجه في تقسيم الكتاب وترتيب أبوابه، مع خاتمة تمهيدية في التحذير من جملة المعاصي كبيرها وصغيرها وخطر الإصرار عليها.\n\nوقسّم الإمام الهيتمي مادة الكتاب إلى قسمين رئيسيين؛ تناول في الباب الأول الكبائر الباطنة المتعلقة بأعمال القلوب، مثل الشرك الأكبر والشرك الأصغر والرياء والكبر والغضب بالباطل وسائر أمراض القلوب، ثم خصّص الباب الثاني للكبائر الظاهرة المرتبطة بأعمال الجوارح وأبواب الفقه من العبادات والمعاملات والحدود، فجاءت مرتبة على الأبواب الفقهية بدءًا بكتاب الطهارة وأبواب الأحداث وقضاء الحاجة والوضوء والغسل ونحوها.\n\nويعتمد الكتاب في كل كبيرة على استقصاء الأدلة من القرآن الكريم والسنة النبوية الصحيحة وأقوال الصحابة والعلماء، مع إيضاح الآثار الدينية والأخلاقية والاجتماعية للمعاصي وعواقبها في الدنيا والآخرة، والحث على التوبة الصادقة والإقلاع عن الذنوب، بما يرسّخ الوعي الديني ويعزّز تزكية النفس والالتزام بتعاليم الشرع الحنيف.",
            author: "الإمام أحمد بن محمد بن علي بن حجر الهيتمي (ت 974هـ)",
            publisher: "دار الفكر",
            edition: "الأولى",
            year: "1407هـ – 1987م",
            pages: "881 صفحة (مجلدان)",
            note: "بيانات النشر وعدد الصفحات أعلاه تخص طبعة دار الفكر، وقد تختلف البيانات باختلاف الطبعات.",
            // titles from the Dar al-Fikr edition table of contents (Shamela); the full list of الكبائر can be added under الباب الأول later
            chapters: [
              { title: "خطبة الكتاب" },
              { title: "مقدمة في تعريف الكبيرة وما وقع للناس فيه" },
              { title: "خاتمة في التحذير من جملة المعاصي كبيرها وصغيرها" },
              { title: "الباب الأول في الكبائر الباطنة وما يتبعها" },
              { title: "الباب الثاني في الكبائر الظاهرة" },
              { title: "باب الأحداث" },
              { title: "باب قضاء الحاجة" },
              { title: "باب الوضوء" },
              { title: "باب الغسل" }
            ]
          }
        ],
        belal: {
          // replace with the official app description when available
          description: "تطبيق إسلامي للجوال يرافقك في يومك، حمّله الآن من App Store أو Google Play.",
          appStore: "https://apps.apple.com/eg/app/belal-%D8%A8%D9%84%D8%A7%D9%84/id6792458804",
          googlePlay: "https://play.google.com/store/apps/details?id=com.digitalbondmena.belal&pcampaignid=web_share"
        },
        contactEndpoint: "",         // empty = no network call (section 6.15)
        images: {
          logo: "",
          heroHome: "",
          heroPortrait: "assets/images/opt/hero-v3-640.webp",
          aboutPortrait: "assets/images/opt/about-v2-600.webp",
          belalIcon: "/assets/aistudio/opt/image_4ea2362b-128.webp",
          belalScreens: ["/assets/aistudio/opt/image_9be63238-360.webp", "/assets/aistudio/opt/image_1ca02af3-360.webp"],
          footerLogo: "/assets/aistudio/opt/white_27ce85b9-360.webp",
          bookCovers: [
            "/assets/aistudio/Arabic_Hardcover_Book_Set_17043b7c.png",
            "/assets/aistudio/Ornate_Arabic_Book_Collection_6882e25e.png",
            "/assets/aistudio/Modern_Textbook_and_Ornate_Arabic_Book_Set_1_6676c903.png",
            "/assets/aistudio/Ornate_Red_Arabic_Book_Set_55f51400.png",
            "/assets/aistudio/Arabic_Heritage_Book_Cover_0c9d2f16.png",
            "/assets/aistudio/Frame_183_01529d98.png",
            "/assets/aistudio/Ornate_Red_Arabic_Book_Set_55f51400.png",
            "/assets/aistudio/Modern_Textbook_and_Ornate_Arabic_Book_Set_1_6676c903.png"
          ],
          bookSlides: [],
          khutbaThumbs: [],
          explainThumbs: [],
          programThumbs: [],
          questionThumbs: [],
          selectionThumbs: [],
          blogThumbs: [
            "/assets/images/blog_study_books_1797495504755.jpg",
            "/assets/images/blog_hadith_library_1797495504805.jpg",
            "/assets/images/blog_mosque_courtyard_1797495505186.jpg",
            "/assets/images/blog_dialogue_hall_1797495506399.jpg",
            "/assets/images/blog_minaret_olive_1797495508572.jpg",
            "/assets/images/blog_prayer_hall_1797495508442.jpg",
            "/assets/images/blog_fiqh_arch_desk_1797495675397.jpg",
            "/assets/images/blog_open_manuscript_1797495675985.jpg",
            "/assets/images/blog_hour_lantern_1797495675798.jpg",
            "/assets/images/blog_stone_cloister_1797495676964.jpg",
            "/assets/images/blog_courtyard_arch_1797495677259.jpg",
            "/assets/images/blog_desert_dawn_1797495677010.jpg"
          ],
          categoryTiles: [
            "assets/images/opt/blog_prayer_hall_1797495508442-640.webp",
            "assets/images/opt/blog_study_books_1797495504755-640.webp",
            "assets/images/opt/blog_dialogue_hall_1797495506399-640.webp",
            "assets/images/opt/blog_hour_lantern_1797495675798-640.webp",
            "assets/images/opt/blog_minaret_olive_1797495508572-640.webp",
            "assets/images/opt/blog_hadith_library_1797495504805-640.webp"
          ]
        }
      };

      const NAV_ITEMS = [
        { label: "الرئيسية", path: "/" },
        { label: "عن الدكتور", path: "/about" },
        { label: "الكتب", path: "/books" },
        { label: "خطب الجمعة", path: "/khutab" },
        { label: "شروحات الكتب", path: "/book-explanations" },
        { label: "البرامج", path: "/programs" },
        { label: "الأسئلة والنقاشات", path: "/questions" },
        { label: "مختارات", path: "/selections" },
        { label: "المقالات", path: "/blog" },
        { label: "تواصل معنا", path: "/contact" }
      ];

      const BLOG_CATEGORIES = [
        { slug: "c1", name: "منهجية العلم" },
        { slug: "c2", name: "السنة والسيرة" },
        { slug: "c3", name: "السلوك والتربية" }
      ];

      const BLOG_DATES = [
        "2026-12-14", "2026-12-07", "2026-11-30",
        "2026-11-23", "2026-11-16", "2026-11-09",
        "2026-11-02", "2026-10-26", "2026-10-19",
        "2026-10-12", "2026-10-05", "2026-09-28"
      ];

      const SELECTION_CATEGORIES = [
        { id: "cat-1", slug: "cat-1", title: "تصنيف ١", name: "تصنيف ١" },
        { id: "cat-2", slug: "cat-2", title: "تصنيف ٢", name: "تصنيف ٢" },
        { id: "cat-3", slug: "cat-3", title: "تصنيف ٣", name: "تصنيف ٣" },
        { id: "cat-4", slug: "cat-4", title: "تصنيف ٤", name: "تصنيف ٤" }
      ];

      const KHUTBA_DATES = [
        "2026-12-11", "2026-12-04", "2026-11-27",
        "2026-11-20", "2026-11-13", "2026-11-06",
        "2026-10-30", "2026-10-23", "2026-10-16"
      ];

      function weeklyDates(startIso, count) {
        const out = [];
        const base = new Date(startIso + "T12:00:00Z");
        for (let i = 0; i < count; i++) {
          const d = new Date(base.getTime() - i * 7 * 86400000);
          out.push(d.toISOString().slice(0, 10));
        }
        return out;
      }

      const YOUTUBE_THUMB_FALLBACK_LADDER = ["maxresdefault", "mqdefault", "hqdefault", "default"];

      function isYouTubeThumbUrl(url) {
        return typeof url === "string" && /^https:\/\/i\d?\.ytimg\.com\/vi(?:_webp)?\//i.test(url.trim());
      }

      function extractYouTubeThumbId(url) {
        if (typeof url !== "string") return "";
        const m = url.trim().match(/^https:\/\/i\d?\.ytimg\.com\/vi(?:_webp)?\/([^/?#]+)\//i);
        return m ? m[1] : "";
      }

      function extractYouTubeVideoId(val) {
        if (typeof val !== "string") return "";
        const s = val.trim();
        if (!s) return "";
        const fromThumb = extractYouTubeThumbId(s);
        if (fromThumb) return fromThumb;
        if (/^[A-Za-z0-9_-]{6,15}$/.test(s) && !/^PL/i.test(s)) return s;
        return "";
      }

      function getSeriesCoverVideoId(pl) {
        if (!pl || typeof pl !== "object") return "";
        const direct = extractYouTubeVideoId(pl.coverVideoId);
        if (direct) return direct;
        if (typeof DATA !== "undefined" && Array.isArray(DATA.selectionVideos)) {
          const firstVid = DATA.selectionVideos.find((v) => v && v.playlistId === pl.id && extractYouTubeVideoId(v.youtubeId || v.video || (v.isReal ? v.id : "")));
          if (firstVid) return extractYouTubeVideoId(firstVid.youtubeId || firstVid.video || (firstVid.isReal ? firstVid.id : ""));
        }
        return extractYouTubeThumbId(pl.realCover || pl.cover || pl.thumb || "");
      }

      const YT_NO_MAXRES_KEY = "ytNoMaxresIds";
      const ytNoMaxres = Object.create(null);
      try {
        if (typeof sessionStorage !== "undefined") {
          const rawNoMax = sessionStorage.getItem(YT_NO_MAXRES_KEY);
          if (rawNoMax) {
            const parsedNoMax = JSON.parse(rawNoMax);
            if (parsedNoMax && typeof parsedNoMax === "object") {
              Object.keys(parsedNoMax).forEach((k) => {
                if (parsedNoMax[k]) ytNoMaxres[k] = 1;
              });
            }
          }
        }
      } catch {}

      function markYtNoMaxres(videoId) {
        const id = extractYouTubeVideoId(videoId);
        if (!id || ytNoMaxres[id]) return;
        ytNoMaxres[id] = 1;
        try {
          if (typeof sessionStorage !== "undefined") {
            sessionStorage.setItem(YT_NO_MAXRES_KEY, JSON.stringify(ytNoMaxres));
          }
        } catch {}
      }

      function ytThumbUrl(videoId, variant) {
        const id = extractYouTubeVideoId(videoId);
        if (!id) return "";
        const enc = encodeURIComponent(id);
        if (variant === "mq.webp") return `https://i.ytimg.com/vi_webp/${enc}/mqdefault.webp`;
        if (variant === "mq.jpg") return `https://i.ytimg.com/vi/${enc}/mqdefault.jpg`;
        if (ytNoMaxres[id]) return `https://i.ytimg.com/vi_webp/${enc}/mqdefault.webp`;
        return `https://i.ytimg.com/vi_webp/${enc}/maxresdefault.webp`;
      }

      function ytThumbChain(videoId, small, localCover, placeholder) {
        const safeLocal = (u) => typeof normalizeLocalImg === "function" ? normalizeLocalImg(u) : (typeof u === "string" && u && !/^(?:data:|blob:|https?:\/\/|\/\/|\/)/i.test(u) ? "/" + u : u);
        const chain = [];
        const add = (u) => {
          if (!u || typeof u !== "string") return;
          const clean = safeLocal(u.trim());
          if (clean && !chain.includes(clean)) chain.push(clean);
        };
        const id = extractYouTubeVideoId(videoId);
        if (id) {
          if (small || ytNoMaxres[id]) {
            add(ytThumbUrl(id, "mq.webp"));
            add(ytThumbUrl(id, "mq.jpg"));
          } else {
            add(ytThumbUrl(id, "maxres.webp"));
            add(ytThumbUrl(id, "mq.webp"));
            add(ytThumbUrl(id, "mq.jpg"));
          }
        } else {
          add(videoId);
        }
        if (localCover) add(localCover);
        if (placeholder) add(placeholder);
        return chain;
      }

      function ytThumbImg(idOrUrl, alt, opts) {
        const o = opts || {};
        const small = Boolean(o.small);
        const chain = ytThumbChain(idOrUrl || "", small, o.localCover || "", o.fallback || "");
        const primary = chain[0] || "";
        const rest = chain.slice(1);
        const isDataUri = typeof primary === "string" && primary.startsWith("data:");
        const clsAttr = o.className ? ` class="${escHtml(o.className)}"` : "";
        const styleAttr = o.style ? ` style="${escHtml(o.style)}"` : "";
        const w = o.width || 480;
        const h = o.height || 270;
        const isFirstHigh = Boolean(o.main) || (o.loading === "eager" && o.fetchpriority === "high");
        const loading = isFirstHigh ? "eager" : "lazy";
        const deferInitial = !o.main && loading === "lazy" && !isDataUri && !pageLoadIdleDone && o.useDataSrc !== false;
        const useLazySwap = deferInitial || (!o.main && loading === "lazy" && !isDataUri && Boolean(o.useDataSrc));
        const srcAttr = useLazySwap
          ? `src="${LAZY_IMG_PX}" data-src="${escHtml(primary)}"`
          : `src="${escHtml(primary)}"`;
        const chainAttr = rest.length ? ` data-fallback-chain="${escHtml(JSON.stringify(rest))}"` : "";
        const fbAttr = rest.length ? ` data-fallback-src="${escHtml(rest[0])}"` : "";
        const fpAttr = isFirstHigh ? ' fetchpriority="high"' : ' fetchpriority="low"';
        return `<img${clsAttr} ${srcAttr} alt="${escHtml(alt || "")}" width="${escHtml(String(w))}" height="${escHtml(String(h))}" loading="${loading}"${fpAttr} decoding="async" referrerpolicy="no-referrer"${styleAttr}${chainAttr}${fbAttr}>`;
      }

      function getYouTubeThumbUrl(videoId) {
        return ytThumbUrl(videoId, "maxres.webp");
      }

      function toYouTubeMqThumb(url) {
        const id = extractYouTubeThumbId(url);
        return id ? ytThumbUrl(id, "mq.webp") : url;
      }

      function getYouTubeThumbSrcset() {
        return "";
      }

      function toYouTubeHdThumb(url) {
        const id = extractYouTubeThumbId(url);
        return id ? ytThumbUrl(id, "maxres.webp") : url;
      }

      function toYouTubeFallbackThumb(url) {
        const id = extractYouTubeThumbId(url);
        return id ? ytThumbUrl(id, "mq.jpg") : "";
      }

      function buildThumbFallbackChain(source, localCover, placeholder) {
        return ytThumbChain(source, false, localCover, placeholder);
      }

      function renderYouTubeThumbImg(opts) {
        const o = opts || {};
        return ytThumbImg(o.source || o.src || "", o.alt || "", o);
      }

      const khutbaPlaceholderExcerpt = "الحمد لله رب العالمين، والصلاة والسلام على نبينا محمد وعلى آله وصحبه أجمعين. نتناول في خطبة هذا اليوم موضوعًا مهمًّا من موضوعات حياتنا، ونسأل الله أن ينفعنا بما نسمع...";

      function getKhutbaExcerpt(item) {
        if (item && item.excerpt && String(item.excerpt).trim()) {
          const raw = String(item.excerpt).trim();
          return raw.endsWith("...") ? raw : `${raw.replace(/[.،؛:]+$/, "")}...`;
        }
        const firstPara = item && Array.isArray(item.text) && item.text[0] ? String(item.text[0]).trim() : "";
        if (!firstPara) return "...";
        const clean = firstPara.replace(/[.،؛:]+$/, "").trim();
        if (clean.length <= 120) return `${clean}...`;
        const slice = clean.slice(0, 120);
        const lastSpace = slice.lastIndexOf(" ");
        const cut = lastSpace > 40 ? slice.slice(0, lastSpace) : slice;
        return `${cut.replace(/[.،؛:]+$/, "").trim()}...`;
      }

      const khutbaPlaceholderText = [
        "يُوضع هنا نص الخطبة كاملاً بعد مراجعته علميًا.",
        "يُوضع هنا نص الخطبة كاملاً بعد مراجعته علميًا.",
        "يُوضع هنا نص الخطبة كاملاً بعد مراجعته علميًا.",
        "يُوضع هنا نص الخطبة كاملاً بعد مراجعته علميًا."
      ];

      function demoArt(seed, kind) {
        const s = Math.abs(Math.floor(Number(seed) || 0));
        const dims = {
          video: [800, 500],
          arch: [800, 1000],
          book: [600, 800],
          tile: [800, 1000],
          slide: [1200, 600],
          wide: [1920, 1080]
        };
        const [w, h] = dims[kind] || dims.arch;
        const pairs = [
          ["#8B5E3C", "#3E2A1E"],
          ["#6F4A2F", "#3E2A1E"],
          ["#5A3A25", "#8B5E3C"],
          ["#C9A57B", "#6F4A2F"],
          ["#6F4A2F", "#5A3A25"],
          ["#8B5E3C", "#5A3A25"]
        ];
        const [c1, c2] = pairs[s % 6];
        const dirs = [
          'x1="0" y1="0" x2="1" y2="1"',
          'x1="0" y1="0" x2="0" y2="1"',
          'x1="1" y1="0" x2="0" y2="1"'
        ];
        const gradDir = dirs[s % 3];
        const pattern = '<defs>'
          + `<linearGradient id="bg" ${gradDir}><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient>`
          + '<pattern id="pat" width="80" height="80" patternUnits="userSpaceOnUse">'
          + '<g fill="none" stroke="#FAF5EC" stroke-opacity="0.09" stroke-width="1">'
          + '<path d="M40 4 L50 30 L76 40 L50 50 L40 76 L30 50 L4 40 L30 30 Z"/>'
          + '<circle cx="40" cy="40" r="10"/>'
          + '</g></pattern></defs>'
          + `<rect width="${w}" height="${h}" fill="url(#bg)"/>`
          + `<rect width="${w}" height="${h}" fill="url(#pat)"/>`;

        if (kind === "book") {
          const mx = Math.round(w * (0.25 + ((s * 19) % 50) / 100));
          const my = Math.round(h * 0.22);
          const mr = Math.round(w * 0.14);
          const cx = w / 2 + 10;
          const cy = h / 2 + 10;
          const body =
            `<circle cx="${mx}" cy="${my}" r="${mr}" fill="#B8873B" fill-opacity="0.18"/>`
            + `<rect x="44" y="40" width="${w - 88}" height="${h - 80}" rx="18" fill="#3E2A1E" fill-opacity="0.48" stroke="#B8873B" stroke-width="4"/>`
            + `<rect x="44" y="40" width="38" height="${h - 80}" rx="8" fill="#5A3A25" fill-opacity="0.85"/>`
            + `<line x1="82" y1="40" x2="82" y2="${h - 40}" stroke="#C9A57B" stroke-width="2" stroke-opacity="0.6"/>`
            + `<rect x="98" y="64" width="${w - 166}" height="${h - 128}" rx="10" fill="none" stroke="#C9A57B" stroke-width="1.5" stroke-opacity="0.55"/>`
            + `<circle cx="${cx}" cy="${cy}" r="118" fill="#8B5E3C" fill-opacity="0.3" stroke="#B8873B" stroke-width="2.5"/>`
            + `<circle cx="${cx}" cy="${cy}" r="98" fill="none" stroke="#F3E7D3" stroke-width="1" stroke-opacity="0.5"/>`
            + `<polygon points="${cx},${cy - 78} ${cx + 22},${cy - 22} ${cx + 78},${cy} ${cx + 22},${cy + 22} ${cx},${cy + 78} ${cx - 22},${cy + 22} ${cx - 78},${cy} ${cx - 22},${cy - 22}" fill="#B8873B" fill-opacity="0.35" stroke="#F3E7D3" stroke-width="2"/>`
            + `<path d="M${cx + 8} ${cy - 26} A26 26 0 1 0 ${cx + 22} ${cy + 14} A21 21 0 1 1 ${cx + 8} ${cy - 26} Z" fill="#FAF5EC" fill-opacity="0.9"/>`;
          const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${pattern}${body}</svg>`;
          return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
        }

        const moonX = Math.round(w * (0.2 + ((s * 23) % 60) / 100));
        const moonY = Math.round(h * (0.17 + ((s * 13) % 20) / 100));
        const moonR = Math.round(Math.min(w, h) * (0.11 + (s % 3) * 0.015));

        const cx = w / 2;
        const baseY = Math.round(h * 0.87);
        const span = Math.min(w * 0.72, h * 0.92);
        const domeW = Math.round(span * 0.34);
        const domeTopY = Math.round(baseY - Math.min(h * 0.34, span * 0.38));
        const mLeft = Math.round(cx - span * 0.42);
        const mRight = Math.round(cx + span * 0.42);
        const mW = Math.max(14, Math.round(span * 0.042));
        const mTop = Math.round(baseY - Math.min(h * 0.46, span * 0.5));

        const archSilhouette =
          `<circle cx="${moonX}" cy="${moonY}" r="${Math.round(moonR * 1.45)}" fill="#B8873B" fill-opacity="0.14"/>`
          + `<circle cx="${moonX}" cy="${moonY}" r="${moonR}" fill="#F3E7D3" fill-opacity="0.22" stroke="#C9A57B" stroke-opacity="0.45" stroke-width="2"/>`
          + `<g fill="#FAF5EC" fill-opacity="0.16" stroke="#C9A57B" stroke-opacity="0.42" stroke-width="2">`
          + `<rect x="${mLeft - mW / 2}" y="${mTop + 26}" width="${mW}" height="${baseY - mTop - 26}"/>`
          + `<polygon points="${mLeft - mW * 0.75},${mTop + 26} ${mLeft},${mTop} ${mLeft + mW * 0.75},${mTop + 26}"/>`
          + `<rect x="${mRight - mW / 2}" y="${mTop + 26}" width="${mW}" height="${baseY - mTop - 26}"/>`
          + `<polygon points="${mRight - mW * 0.75},${mTop + 26} ${mRight},${mTop} ${mRight + mW * 0.75},${mTop + 26}"/>`
          + `<path d="M${cx - domeW} ${baseY} C${cx - domeW} ${domeTopY + 35}, ${cx - domeW * 0.45} ${domeTopY + 10}, ${cx} ${domeTopY} C${cx + domeW * 0.45} ${domeTopY + 10}, ${cx + domeW} ${domeTopY + 35}, ${cx + domeW} ${baseY} Z"/>`
          + `<rect x="0" y="${baseY}" width="${w}" height="${h - baseY}" fill="#3E2A1E" fill-opacity="0.45" stroke="none"/>`
          + `</g>`
          + `<line x1="${cx}" y1="${domeTopY}" x2="${cx}" y2="${domeTopY - 26}" stroke="#B8873B" stroke-width="2.5"/>`
          + `<path d="M${cx + 4} ${domeTopY - 46} A13 13 0 1 0 ${cx + 12} ${domeTopY - 26} A10 10 0 1 1 ${cx + 4} ${domeTopY - 46} Z" fill="#FAF5EC" fill-opacity="0.9"/>`;

        let tileOverlay = "";
        if (kind === "tile") {
          const ty = 430;
          const iconPaths = [
            '<polygon points="376,392 436,430 376,468"/>',
            '<path d="M364 462 A18 18 0 0 1 382 444 H436 V394 H382 A18 18 0 0 0 364 412 Z"/><path d="M364 412 V462 H436"/>',
            '<polygon points="400,392 454,418 400,444 346,418"/><path d="M366 428 V456 C384 472 416 472 434 456 V428"/>',
            '<circle cx="400" cy="430" r="46"/><path d="M386 416 A14 14 0 0 1 414 420 C414 430 400 434 400 444"/><circle cx="400" cy="458" r="2" fill="#F3E7D3"/>',
            '<polygon points="400,384 413,414 446,418 421,440 428,472 400,456 372,472 379,440 354,418 387,414"/>'
          ];
          tileOverlay = `<circle cx="400" cy="${ty}" r="84" fill="#3E2A1E" fill-opacity="0.45" stroke="#B8873B" stroke-width="3"/>`
            + `<g fill="none" stroke="#F3E7D3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${iconPaths[s % 5]}</g>`;
        }

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${pattern}${archSilhouette}${tileOverlay}</svg>`;
        return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      }

      const DATA = (() => {
        const allVideos = Array.isArray(CONFIG.videos) ? CONFIG.videos.filter((v) => v && v.id) : [];
        const khutabPicked = allVideos.filter((v) => v.title && v.title.includes("خطبة")).slice(0, 9);
        const khutabIds = new Set(khutabPicked.map((v) => v.id));
        const remainingPool = allVideos.filter((v) => !khutabIds.has(v.id));
        while (khutabPicked.length < 9 && remainingPool.length) {
          khutabPicked.push(remainingPool.shift());
        }

        let remCursor = 0;
        const nextRemaining = () => (remCursor < remainingPool.length ? remainingPool[remCursor++] : null);

        const pickDurationSec = (entry, idx) => {
          if (entry && typeof entry.durationSec === "number" && entry.durationSec > 0) return entry.durationSec;
          if (CONFIG.showDurations && Array.isArray(CONFIG.mockDurationsSec) && CONFIG.mockDurationsSec.length) {
            return CONFIG.mockDurationsSec[idx % CONFIG.mockDurationsSec.length];
          }
          return null;
        };

        const KHUTBA_TEXTS = {
          "pR2S_dk94rA": [
            "تتناول هذه الخطبة قيمة النعم التي ينعم الله بها على العبد في حياته اليومية، من نعمة الإيمان والعافية والأمن والرزق، وتذكّر بأن استشعار هذه العطايا هو أول طريق الوفاء بها والمحافظة عليها.",
            "وتبيّن الخطبة أن دوام النعم يرتبط ارتباطًا وثيقًا بشكرها، وأن الشكر الحقيقي يقوم على ثلاث ركائز: اعتراف القلب بفضل المنعم، وثناء اللسان عليه، وصرف النعمة فيما يرضيه من وجوه الخير والنفع.",
            "كما تحذّر الخطبة من آفات تزول بسببها النعم وتنقلب إلى حسرات، وفي مقدمتها الغفلة، وإلف العطاء دون تأمل، والإسراف والتبذير، والاستهانة بحقوق المحتاجين والضعفاء.",
            "وتختم بالتوجيه إلى تعهّد النعم بالمحاسبة اليومية، وتقويم السلوك في البيت والعمل والمجتمع، وبذل المعروف ومواساة الناس، ليبقى العطاء مباركًا ومستمرًا في الدنيا وسببًا للرفعة في الآخرة."
          ],
          "X_EeHCHOmGo": [
            "ترسم هذه الخطبة معالم القوة التي ينبغي أن تبنيها الأمة في مسيرتها، مبينةً أن الإعداد المطلوب ليس ماديًا فحسب، بل يبدأ من بناء الإنسان الواعي الصالح في دينه وأخلاقه وعمله.",
            "وتوضح الخطبة أن القوة الحقيقية تتكامل فيها أركان مترابطة: قوة الإيمان والثبات على المبادئ، وقوة العلم والعمل وإتقان الأسباب، ثم قوة الترابط والتكافل بين أفراد المجتمع.",
            "كما تشدد على أهمية استثمار الطاقات المتاحة وعدم التفريط في الإمكانات أو تأجيل الواجبات، لأن الأخذ بالأسباب المشروعة واجب عملي يسبق التوكل ولا يتعارض معه.",
            "وتخلص إلى دعوة كل فرد لأن يؤدي دوره بإتقان ومسؤولية في موقعه، فصلاح المجموع ثمرة جهد مخلص يبدأ بإصلاح النفس وتربية النشء على الجد والهمة العالية."
          ],
          "mE_iqL7C86I": [
            "تركّز هذه الخطبة على تصحيح البوصلة في طلب التمكين والعون، وتذكّر القلوب بأن النصر والتوفيق والفتح كلها بيد الله وحده، وأن الأسباب مهما عظمت تبقى مفتقرة إلى إذن الله وتأييده.",
            "وتفصّل الخطبة العلاقة بين التوكل الصادق والعمل الجاد، فالمؤمن يأخذ بما أتيح له من أسباب الصلاح والإصلاح، مع تعليق قلبه بالله وحده دون اغترار بعدد أو عدة أو تدبير بشري.",
            "وتنبه إلى أن التضرع والإلحاح في الدعاء، وإصلاح ما بين العبد وربه، واجتناب المعاصي والفرقة، من أعظم أسباب نزول المعونة والثبات عند الشدائد وتقلب الأحوال.",
            "وتدعو في ختامها إلى تجديد الثقة بالله والتمسك بالصبر والمثابرة، والعمل الدؤوب على نشر الخير والعدل، بيقين راسخ بأن العاقبة لأهل الصدق والاستقامة."
          ],
          "n8iCXhnpcvs": [
            "تسلّط هذه الخطبة الضوء على سيرة الصحابي الجليل حذيفة بن اليمان، ومكانته في الوعي والبصيرة وحفظ الأمانة، وكيف قدّم نموذجًا رفيعًا في التبصّر بالفتن والتمييز بين سبل الخير ومزالق الشر.",
            "وتتناول الخطبة منهج اليقظة القلبية في أوقات الالتباس، حيث يحتاج المسلم إلى سؤال أهل العلم، والتحري قبل القول والعمل، والابتعاد عن مواطن الشبهة التي تُضعف الثبات.",
            "كما تستعرض مواقف تدل على عمق الإخلاص وحسن الطاعة والمسؤولية في أداء التكاليف الصعبة دون تردد أو تذمر، مع مراعاة مصلحة الجماعة والحرص على سلامة الصف.",
            "وتنتهي بدروس عملية للمسلم المعاصر في حفظ الأسرار، والتحلي بالشجاعة الرشيدة، واللجوء إلى الحق والسكينة عندما تتكاثر الفتن وتتزاحم الآراء."
          ],
          "o5ZHm82UMlE": [
            "تستعرض هذه الخطبة جانبًا مهمًا من قصص الأنبياء في دعوتهم لأقوامهم، وصبرهم الطويل على الأذى والتكذيب، والفرق بين مواقفهم ومواقف أممهم التي أصرّت على العناد والصدود.",
            "وتبرز الخطبة الرحمة الواسعة التي تحلّى بها خاتم المرسلين صلى الله عليه وسلم في تعامله مع قومه رغم شدة ما لقيه من الأذى، وتقديمه رجاء الهداية للأجيال القادمة على أي حظ عاجل.",
            "وتبيّن ما يحمله هذا الخلق النبوي من دروس عظيمة للدعاة والمربين في الرفق والحكمة، وسعة الصدر مع المخالفين، وتغليب جانب الإصلاح والهداية على الغضب والانتصار للنفس.",
            "وتختم بالتأكيد على أن الاقتداء بسيرة النبي صلى الله عليه وسلم في اللين والثبات والرحمة هو الطريق الأقوم لجمع القلوب ونشر القيم النبيلة بين الناس."
          ],
          "AIOJdw9ohTE": [
            "تدعو هذه الخطبة إلى استحضار قيمة الأعمال الصالحة وأثرها الباقي حين يقف العبد بين يدي ربه، مؤكدةً أن ما يقدّمه الإنسان من خير هو زاده الحقيقي الذي يرافقه ولا يفنى بفناء الدنيا.",
            "وتوضّح الخطبة شروط قبول العمل وصيانته، وفي مقدمتها إخلاص النية لله وحده، ومتابعة الهدي النبوي، والمحافظة على الطاعات من الرياء أو المنّ أو إبطال الأجر بالأذى.",
            "كما تحث على المداومة على العمل الصالح وإن قلّ، وتنوع أبواب الخير بين العبادات الخالصة وبين نفع الناس، وصلة الأرحام، وإصلاح ذات البين، وقضاء حوائج المحتاجين.",
            "وتوجّه إلى المسارعة إلى الخيرات قبل انقضاء العمر، وتجديد التوبة كلما وقع التقصير، ليلقى المسلم ربه بصحيفة زاخرة بالعمل النافع والذكر الحسن."
          ],
          "1Wf7ZqSyo1k": [
            "تشرح هذه الخطبة سنة إلهية راسخة في الحياة والآخرة، وهي أن الجزاء من جنس العمل، وأن كل ما يصدر عن الإنسان من خير أو إساءة يعود أثره عليه عدلًا وحكمة من الله.",
            "وتقدّم الخطبة أمثلة عملية من واقع التعامل اليومي، فكف الأذى والستر والرحمة والعدل مع الناس تجلب حفظ الله وتيسيره ولطفه، بينما يورث الظلم والقسوة ضيقًا وعقوبةً.",
            "وتنبه إلى أن آثار الأفعال لا تتأخر دائمًا إلى الآخرة، بل قد يرى العبد بشائر إحسانه أو تبعات تفريطه في دنياه، في سكينته وأسرته ومعاشه، قبل أن يلقى الجزاء الأوفى يوم الحساب.",
            "وتدعو في ختامها إلى محاسبة النفس قبل الإقدام على كل قول أو فعل، ومعاملة الناس بما يحب المرء أن يعامله الله به من العفو والصفح والصدق والوفاء."
          ],
          "VhHEM5q2jRQ": [
            "تقف هذه الخطبة عند الجانب العملي في الهدي النبوي، متأملةً كيف كان النبي صلى الله عليه وسلم يدير المواقف المختلفة بالحكمة والاتزان والرحمة، سواء في السلم أو الشدة أو التعامل مع القريب والبعيد.",
            "وتبرز الخطبة التمييز النبوي الدقيق بين الحزم في الحق والرفق بالناس، وحسن الاستماع، ومراعاة أحوال السائلين والمخطئين، واختيار الأسلوب الأنسب للتوجيه والتعليم دون جفاء أو تعنيف.",
            "كما تبيّن كيف انعكست السكينة وضبط النفس عند المواقف الطارئة على تماسك المجتمع، وبناء الثقة، وتجاوز الخلافات بأسلوب راقٍ يجمع الكلمة ويرفع الهمم.",
            "وتخلص إلى حاجة الفرد والأسرة اليوم إلى استلهام هذه الأسوة الحسنة في إدارة الخلافات وضغوط الحياة، والتحلي بالحلم والإنصاف والكلمة الطيبة في كل شأن."
          ],
          "dCEPZn-SZys": [
            "تربط هذه الخطبة بين أمانة العبادة وأمانة العمل في الحياة، مؤكدةً أن إقامة الصلاة بخشوعها ووقتها هي المدرسة الأولى التي تربي في المسلم الصدق والانضباط والوفاء بالمسؤولية.",
            "وتبيّن الخطبة أن الاستجابة لنداء الفلاح في المسجد تنعكس مباشرة على أداء الإنسان في ميادين السعي والكفاح الشريف، فمن فرّط في حق ربه وهو أيسر الحقوق كان أضعف عزيمةً في حمل الأمانات العامة.",
            "كما تحذّر من الفصل بين التدين والخلق العملي، إذ يقتضي الإيمان التزام الإتقان في العمل، والأمانة في التعامل، والثبات على المبادئ دون تهاون أو ازدواجية في السلوك.",
            "وتختم بدعوة صادقة إلى تعظيم شأن الصلاة في القلوب، واستمداد العون والسكينة منها لمواصلة الجهد والإصلاح والبناء النافع في الدنيا والآخرة."
          ]
        };

        const khutab = KHUTBA_DATES.map((mockDate, idx) => {
          const entry = khutabPicked[idx] || null;
          const video = (entry && entry.id) || CONFIG.placeholderVideoId || "";
          const seed = 100 + idx + 1;
          const fallbackThumb = demoArt(seed, "arch");
          const fallbackTexts = Object.values(KHUTBA_TEXTS);
          const sermonText = (entry && Array.isArray(entry.text) && entry.text.length && entry.text)
            || KHUTBA_TEXTS[video]
            || fallbackTexts[idx % fallbackTexts.length]
            || khutbaPlaceholderText.slice();
          return {
            id: idx + 1,
            seed,
            title: (entry && entry.title) || `خطبة الجمعة: عنوان الخطبة ${idx + 1}`,
            date: (entry && entry.date) || mockDate,
            durationSec: pickDurationSec(entry, idx),
            video,
            excerpt: khutbaPlaceholderExcerpt,
            text: sermonText.slice(),
            fallbackThumb,
            thumb: CONFIG.images.khutbaThumbs[idx] || getYouTubeThumbUrl(video) || fallbackThumb
          };
        });

        const explanationBooks = Array.from({ length: 4 }, (_, bIdx) => {
          const dates = weeklyDates("2026-12-08", 4);
          const seriesSeed = 300 + bIdx + 1;
          const seriesFallback = demoArt(seriesSeed, "book");
          const videos = dates.map((mockDate, vIdx) => {
            const lessonIdx = bIdx * 4 + vIdx;
            const entry = nextRemaining();
            const video = (entry && entry.id) || CONFIG.placeholderVideoId || "";
            const lessonSeed = 400 + bIdx * 10 + vIdx + 1;
            const lessonFallback = demoArt(lessonSeed, "arch");
            const lessonTitle = (entry && entry.title) || `الدرس ${vIdx + 1}`;
            return {
              id: vIdx + 1,
              seed: lessonSeed,
              title: lessonTitle,
              date: (entry && entry.date) || mockDate,
              durationSec: pickDurationSec(entry, lessonIdx),
              video,
              text: [
                `يتناول هذا الدرس بعنوان «${lessonTitle}» محاور الشرح العلمي والتأصيل المنهجي للمسائل المطروحة، مع توضيح معانيها ومقاصدها بأسلوب ميسّر ومتدرج.`,
                "ويستعرض الشرح أبرز الضوابط والفوائد المستخلصة من النصوص والأمثلة التطبيقية، مبينًا أثر الفهم الصحيح في تصحيح التصور والعمل.",
                "كما يختم الدرس بخلاصة مركّزة تعين طالب العلم والمتابع على استيعاب الفكرة الأساسية والانتفاع بها في العبادة والسلوك."
              ],
              fallbackThumb: lessonFallback,
              thumb: CONFIG.images.explainThumbs[lessonIdx] || getYouTubeThumbUrl(video) || lessonFallback
            };
          });
          const firstLesson = videos[0];
          const seriesVideo = (firstLesson && firstLesson.video) || CONFIG.placeholderVideoId || "";
          return {
            id: bIdx + 1,
            seed: seriesSeed,
            title: (firstLesson && firstLesson.video ? firstLesson.title : "") || `شرح كتاب ${bIdx + 1}`,
            date: (firstLesson && firstLesson.date) || dates[0],
            durationSec: (firstLesson && firstLesson.durationSec) || pickDurationSec(null, bIdx),
            video: seriesVideo,
            text: ["تُوضع هنا مقدمة تعريفية بسلسلة شرح الكتاب بعد اعتمادها."],
            fallbackThumb: seriesFallback,
            thumb: CONFIG.images.explainThumbs[bIdx] || getYouTubeThumbUrl(seriesVideo) || seriesFallback,
            videos
          };
        });

        const PROGRAM_TEXTS = [
          [
            "تتناول هذه الحلقة معنى البداية الجديدة في حياة المسلم، وكيف يستطيع الإنسان أن يفتح صفحة صادقة مع الله تعالى يتجاوز بها عثرات الماضي وآثار الغفلة، ليعيش بقلب حي وغاية واضحة.",
            "وتوضّح الحلقة أن التحوّل الحقيقي لا يقوم على الاندفاع المؤقت، بل يبدأ بتصحيح النية، والتخفف من العادات التي تسرق العمر، وإعادة ترتيب الأولويات حول ما ينفع في الدنيا والآخرة.",
            "كما تسلّط الضوء على خطوات عملية لبناء هذه المرحلة الجديدة، مثل المحافظة على الصلاة في أوقاتها، والمداومة على ورد يومي من الذكر والقرآن، واختيار الصحبة الصالحة التي تعين على الثبات.",
            "وتختم برسالة أمل بأن باب التوبة والتغيير مفتوح دائمًا ما دام القلب ينبض، وأن صدق العزيمة كفيل بأن يحوّل بقية العمر إلى حياة مطمئنة ومباركة."
          ],
          [
            "تتأمل هذه الحلقة في مواقف الابتلاء والشدة التي يمر بها الإنسان في رحلته مع الحق، مستلهمةً من قصة نبي الله موسى عليه السلام دروس اليقين والثبات حين تتكاثر المخاوف وتضيق السبل.",
            "وتبيّن الحلقة كيف يختبر الله قلوب عباده عند اشتداد الأزمات، وكيف يكون اللجوء الصادق إلى الله وحده هو المخرج الحقيقي حين تعجز الحسابات البشرية وتشتد الأمواج من كل جانب.",
            "كما تبرز الفارق الكبير بين النظرة المادية التي ترى الخطر محيطًا لا نجاة منه، ونظرة الإيمان المطمئن التي تدرك أن معية الله وعونه فوق كل الأسباب الظاهرة.",
            "وتدعو في ختامها إلى استحضار الثقة بوعد الله في مواقف الشدة الشخصية والاجتماعية، والثبات على المبادئ دون تراجع أو يأس مهما اشتدت التحديات."
          ],
          [
            "تقارن هذه الحلقة بين موقفين متقابلين في التعامل مع الزلل والخطأ: موقف الاعتراف والندم والاستغفار الذي سلكه آدم عليه السلام، وموقف الكبر والعناد والتبرير الذي أصرّ عليه الشيطان.",
            "وتشرح الحلقة خطورة الكبر باعتباره الداء الخفي الذي يمنع صاحبه من رؤية عيبه أو الرجوع إلى الحق، ويدفعه إلى تبرير الذنب وإلقاء اللوم على غيره بدل محاسبة النفس.",
            "وفي المقابل، تبرز جمال التواضع وسرعة الأوبة حين يقع الإنسان في التقصير، إذ يصبح الاعتراف بالخطأ بدايةً للارتقاء والرحمة، لا سببًا للقنوط أو الاستسلام للذنب.",
            "وتختم بدعوة عملية إلى فحص القلب باستمرار من آثار الغرور والعجب، وتدريب النفس على الاعتذار والتوبة الصادقة كلما زلّت القدم."
          ]
        ];

        const programs = weeklyDates("2026-12-09", 8).map((mockDate, idx) => {
          const entry = nextRemaining();
          const video = (entry && entry.id) || CONFIG.placeholderVideoId || "";
          const seed = 500 + idx + 1;
          const fallbackThumb = demoArt(seed, "arch");
          const title = idx === 0 ? "حياتي التانية" : idx === 1 ? "طوفان موسى" : idx === 2 ? "بين آدم والشيطان" : ((entry && entry.title) || `عنوان البرنامج ${idx + 1}`);
          const text = PROGRAM_TEXTS[idx] || [
            `تقدّم هذه الحلقة من برنامج «${title}» عرضًا منظمًا للمحاور العلمية والتربوية المرتبطة بالموضوع، مع تقريب معانيها بأسلوب واضح يجمع بين التأصيل والواقع العملي.`,
            "وتتناول الحلقة أبرز الجوانب السلوكية والإيمانية التي يحتاجها المسلم في حياته اليومية، مبيّنةً أثر الفهم الصحيح في استقامة العمل وصلاح القلب.",
            "كما تختم بجملة من التوجيهات العملية التي تعين المتابع على تحويل المعرفة إلى التزام ثابت، وتطبيق ما تعلّمه في أسرته ومحيطه."
          ];
          return {
            id: idx + 1,
            seed,
            title,
            date: (entry && entry.date) || mockDate,
            durationSec: pickDurationSec(entry, idx),
            video,
            text,
            fallbackThumb,
            thumb: CONFIG.images.programThumbs[idx] || getYouTubeThumbUrl(video) || fallbackThumb
          };
        });

        const questions = weeklyDates("2026-12-10", 6).map((mockDate, idx) => {
          const entry = nextRemaining();
          const video = (entry && entry.id) || CONFIG.placeholderVideoId || "";
          const seed = 600 + idx + 1;
          const fallbackThumb = demoArt(seed, "arch");
          const title = (entry && entry.title) || `عنوان السؤال ${idx + 1}`;
          return {
            id: idx + 1,
            seed,
            title,
            date: (entry && entry.date) || mockDate,
            durationSec: pickDurationSec(entry, idx),
            video,
            text: [
              `يتناول هذا النقاش موضوع «${title}» من خلال الإجابة عن التساؤلات العملية التي يطرحها السائلون، مع توضيح الضوابط الشرعية المرتبطة بالمسألة بصورة ميسّرة.`,
              "ويبيّن العرض الفروق الدقيقة التي تزيل اللبس عن الفهم، وتساعد القارئ والمستمع على التمييز بين الواجب والمستحب وما ينبغي تجنّبه في التطبيق اليومي.",
              "كما يختم بنصيحة جامعة تدعو إلى التثبّت في المسائل العلمية، وتحرّي الرفق والحكمة عند تطبيق الأحكام في واقع الحياة."
            ],
            fallbackThumb,
            thumb: CONFIG.images.questionThumbs[idx] || getYouTubeThumbUrl(video) || fallbackThumb
          };
        });

        const selections = weeklyDates("2026-12-07", 8).map((mockDate, idx) => {
          const cat = SELECTION_CATEGORIES[Math.floor(idx / 2)];
          const entry = nextRemaining();
          const video = (entry && entry.id) || CONFIG.placeholderVideoId || "";
          const seed = 700 + idx + 1;
          const fallbackThumb = demoArt(seed, "arch");
          const title = (entry && entry.title) || `مادة مختارة ${idx + 1}`;
          return {
            id: idx + 1,
            seed,
            categorySlug: cat.slug,
            categoryName: cat.name,
            title,
            date: (entry && entry.date) || mockDate,
            durationSec: pickDurationSec(entry, idx),
            video,
            text: [
              `تركّز هذه المادة المختارة حول «${title}» على تذكير القلب بالمعاني الإيمانية العميقة التي توقظ الوعي وتصلح مسار الإنسان في تعامله مع ربه ونفسه.`,
              "وتعرض الفكرة بأسلوب مركز يربط بين التوجيه التربوي والمواقف اليومية المتكررة، لتبقى العبرة حاضرة في القول والعمل دون تكلف.",
              "وتختم بدعوة إلى استثمار هذه المعاني في تهذيب السلوك، ومراجعة النفس باستمرار طلبًا للسكينة والثبات."
            ],
            fallbackThumb,
            thumb: CONFIG.images.selectionThumbs[idx] || getYouTubeThumbUrl(video) || fallbackThumb
          };
        });

        const configBooks = Array.isArray(CONFIG.books) ? CONFIG.books : [];
        const totalBooks = Math.max(6, configBooks.length);
        const books = Array.from({ length: totalBooks }, (_, idx) => {
          const bookId = idx + 1;
          const cfg = configBooks.find((b) => b && b.id === bookId) || configBooks[idx] || null;
          const seed = 200 + idx + 1;
          const fallbackThumb = demoArt(seed, "book");
          const coverEntry = nextRemaining() || allVideos[idx % (allVideos.length || 1)] || null;
          const coverVideo = (coverEntry && coverEntry.id) || CONFIG.placeholderVideoId || "";
          const title = (cfg && cfg.title) || (idx === 1 ? "فتح المبدي شرح مختصر الزبيدي" : (idx === 2 || idx === 7) ? "تكملة المجموع شرح المهذب" : (idx === 3 || idx === 6) ? "اختلاف علماء الأمصار في أحكام شرائع الإسلام" : idx === 4 ? "إثارة الحجون لزيارة الحجون" : idx === 5 ? "التاريخ .. المظفري" : `عنوان الكتاب ${idx + 1}`);
          const DEFAULT_BOOK_OVERVIEWS = {
            1: "يُعد كتاب «الزواجر عن اقتراف الكبائر» للإمام شهاب الدين أحمد بن محمد بن علي بن حجر الهيتمي (ت 974هـ) من أبرز وأوسع المصنفات الفقهية والتربوية في بيان الذنوب الكبيرة والتحذير من الوقوع فيها، وبيان مراتبها وأحكامها في ضوء الشريعة الإسلامية.",
            2: "كتاب «فتح المبدي بشرح مختصر الزبيدي» للإمام عبد الله بن حجازي الشرقاوي الشافعي الأزهري (ت 1227هـ / 1812م)، شيخ الأزهر الأسبق. هو شرح موجز وافٍ لكتاب «التجريد الصريح لأحاديث الجامع الصحيح» (مختصر الزبيدي) للإمام زين الدين أحمد الزبيدي (ت 893هـ)، يعتني ببيان غريب الألفاظ واستنباط الأحكام الفقهية والفوائد الحديثية والتربوية بالاعتماد على أمهات شروح صحيح البخاري كـ«فتح الباري» و«إرشاد الساري».\n\nيمتاز الشرح بوضوح العبارة وتيسير المعنى لطلبة العلم والقارئين، إذ يربط بين لفظ الحديث ومقاصده العملية، ويُنبّه على لطائف التراجم والمناسبات بين الأبواب، مع تحرير المواضع المشكلة وتوضيح وجوه الاستدلال عند الفقهاء.\n\nكما يجمع الكتاب بين دقة النقل واختصار المبنى، فجاء مرجعًا نافعًا لمن يروم قراءة مختصر صحيح البخاري قراءةً فاهمةً متأنيةً تعين على التدبر والعمل بالسنة النبوية.",
            3: "«تكملة المجموع شرح المهذب» هي الحلقة المتممة لموسوعة الفقه الشافعي الكبرى «المجموع شرح المهذب» للإمام النووي، بعد توقفه عند باب الربا وتوقف الإمام تقي الدين السبكي (ت 756هـ) أثناء كتاب التفليس. أتمّها الشيخ محمد نجيب المطيعي (ت 1407هـ / 1987م) سائرًا على منهج النووي في عرض الأدلة ومقارنة المذاهب، مع معالجة نوازل المعاملات المالية المعاصرة.\n\nوتتناول التكملة طائفةً واسعةً من أبواب الفقه في المعاملات والأنكحة والجنايات والحدود والقضاء، مع بسط أقوال الفقهاء وتحرير مذاهب الأئمة الأربعة وغيرهم، وبيان وجه الراجح من خلال الاستدلال بالكتاب والسنة وأقوال الصحابة والتابعين.\n\nوقد حظيت هذه الموسوعة بعناية خاصة من الباحثين والفقهاء المعاصرين لما جمعته من التحرير الفقهي المتأصل والربط الواعي بين النصوص التراثية والمستجدات العملية.",
            4: "كتاب «اختلاف علماء الأمصار في أحكام شرائع الإسلام» (المعروف بـ«اختلاف الفقهاء») للإمام أبي جعفر محمد بن جرير الطبري (ت 310هـ). يُعد من أقدم وأهم مصنفات الفقه المقارن، إذ يجمع آراء كبار فقهاء الأمصار — ومنهم أبو حنيفة وصاحباه ومالك والشافعي والثوري والأوزاعي وأبو ثور — ويعرض مواطن الاتفاق والاختلاف بينهم، وقد فُقد جُلّه وطُبعت أجزاؤه الباقية حديثًا.\n\nيعتمد الإمام الطبري في كتابه منهجًا علميًا دقيقًا يقوم على حكاية المذاهب بعبارة منصفة متوازنة، وبيان وجوه الاختلاف في الفروع الفقهية دون تعصب، مما يجعله مصدرًا أصيلًا لتوثيق آراء أئمة القرن الثاني والثالث الهجريين.\n\nوتبرز قيمة الكتاب للمتخصصين والدارسين في كونه يفتح نافذةً تاريخيةً موثوقةً على تطور الفقه الإسلامي في الأمصار الكبرى، ومناهج الاستدلال التي نشأت عليها المدارس الفقهية.",
            5: "رسالة تاريخية وتراجمية للإمام مجد الدين أبي طاهر محمد بن يعقوب الفيروزآبادي (ت 817هـ)، صاحب «القاموس المحيط». تتناول مقبرة الحجون بمكة المكرمة (مقبرة المعلاة) ومن دُفن فيها من الصحابة والتابعين والأعلام، وتبيّن أحكام وآداب زيارة القبور وما ورد فيها من الأحاديث والآثار، مع خاتمة في إيضاح بعض الألفاظ اللغوية.\n\nوقد جمع المصنّف مادةً نفيسةً تجمع بين التوثيق التاريخي والملاحظة الحديثية والضبط اللغوي، فرتّب الأسماء والمنازل بصورة موجزة تعين الزائر والباحث على معرفة معالم هذا الموضع المبارك وتاريخه.\n\nوتأتي أهمية الرسالة في جمعها بين صغر الحجم وغزارة الفائدة، إذ تقدّم خلاصةً محررةً يسهل الاطلاع عليها والرجوع إليها في باب السير والأخبار والآداب الشرعية.",
            6: "كتاب «التاريخ المظفري» للقاضي المؤرخ شهاب الدين إبراهيم بن عبد الله بن أبي الدم الحموي الشافعي (583–642هـ). يعرض تاريخًا إسلاميًا متسلسلًا حسب السنين بدءًا من السيرة النبوية والغزوات ثم الخلافة الراشدة والأموية وبدايات العصر العباسي، مع العناية بالأحداث السياسية والفتوح وتراجم أبرز الشخصيات والوفيات.\n\nيتسم أسلوب المؤلف بالاقتصاد في العبارة وحسن الترتيب الزمني، فيضع القارئ أمام لوحة تاريخية مترابطة تعينه على تتبّع مسار الدول الإسلامية وتحولاتها الكبرى من غير إطالة مملة أو إخلال بالمعلومات الأساسية.\n\nكما يفيد الكتاب الباحثين في التراجم والتاريخ المقارن لما يورده من أخبار معاصرة وملاحظات دقيقة حول أعلام الفقه والسياسة والأدب في القرون الأولى.",
            7: "كتاب «اختلاف علماء الأمصار في أحكام شرائع الإسلام» (المعروف بـ«اختلاف الفقهاء») للإمام أبي جعفر محمد بن جرير الطبري (ت 310هـ). يُعد من أقدم وأهم مصنفات الفقه المقارن، إذ يجمع آراء كبار فقهاء الأمصار — ومنهم أبو حنيفة وصاحباه ومالك والشافعي والثوري والأوزاعي وأبو ثور — ويعرض مواطن الاتفاق والاختلاف بينهم، وقد فُقد جُلّه وطُبعت أجزاؤه الباقية حديثًا.\n\nيعتمد الإمام الطبري في كتابه منهجًا علميًا دقيقًا يقوم على حكاية المذاهب بعبارة منصفة متوازنة، وبيان وجوه الاختلاف في الفروع الفقهية دون تعصب، مما يجعله مصدرًا أصيلًا لتوثيق آراء أئمة القرن الثاني والثالث الهجريين.\n\nوتبرز قيمة الكتاب للمتخصصين والدارسين في كونه يفتح نافذةً تاريخيةً موثوقةً على تطور الفقه الإسلامي في الأمصار الكبرى، ومناهج الاستدلال التي نشأت عليها المدارس الفقهية.",
            8: "«تكملة المجموع شرح المهذب» هي الحلقة المتممة لموسوعة الفقه الشافعي الكبرى «المجموع شرح المهذب» للإمام النووي، بعد توقفه عند باب الربا وتوقف الإمام تقي الدين السبكي (ت 756هـ) أثناء كتاب التفليس. أتمّها الشيخ محمد نجيب المطيعي (ت 1407هـ / 1987م) سائرًا على منهج النووي في عرض الأدلة ومقارنة المذاهب، مع معالجة نوازل المعاملات المالية المعاصرة.\n\nوتتناول التكملة طائفةً واسعةً من أبواب الفقه في المعاملات والأنكحة والجنايات والحدود والقضاء، مع بسط أقوال الفقهاء وتحرير مذاهب الأئمة الأربعة وغيرهم، وبيان وجه الراجح من خلال الاستدلال بالكتاب والسنة وأقوال الصحابة والتابعين.\n\nوقد حظيت هذه الموسوعة بعناية خاصة من الباحثين والفقهاء المعاصرين لما جمعته من التحرير الفقهي المتأصل والربط الواعي بين النصوص التراثية والمستجدات العملية."
          };
          const DEFAULT_BOOK_META = {"2":{"author":"الإمام عبد الله بن حجازي الشرقاوي (ت 1227هـ)","publisher":"دار المنهاج","edition":"الأولى","year":"1443هـ – 2022م","pages":"3856 صفحة (6 مجلدات)"},"3":{"author":"الشيخ محمد نجيب المطيعي (ت 1407هـ)","publisher":"دار الفكر","edition":"مصورة كاملة","year":"—","pages":"20 مجلدًا (الموسوعة كاملة)"},"4":{"author":"الإمام محمد بن جرير الطبري (ت 310هـ)","publisher":"دار عطاءات العلم","edition":"الأولى","year":"1445هـ – 2023م","pages":"1421 صفحة (3 مجلدات)"},"5":{"author":"الإمام مجد الدين الفيروزآبادي (ت 817هـ)","publisher":"مطبعة الترقي الماجدية","edition":"الأولى","year":"1332هـ","pages":"32 صفحة"},"6":{"author":"القاضي إبراهيم بن أبي الدم الحموي (ت 642هـ)","publisher":"دار اللؤلؤة","edition":"الأولى","year":"2018م","pages":"4 أجزاء"},"7":{"author":"الإمام محمد بن جرير الطبري (ت 310هـ)","publisher":"دار عطاءات العلم","edition":"الأولى","year":"1445هـ – 2023م","pages":"1421 صفحة (3 مجلدات)"},"8":{"author":"الشيخ محمد نجيب المطيعي (ت 1407هـ)","publisher":"دار الفكر","edition":"مصورة كاملة","year":"—","pages":"20 مجلدًا (الموسوعة كاملة)"}};
          const metaFallback = DEFAULT_BOOK_META[bookId] || {};
          const overview = (cfg && cfg.overview) || DEFAULT_BOOK_OVERVIEWS[bookId] || "تُوضع هنا نبذة تعريفية بمحتوى الكتاب وأهدافه العلمية بعد اعتمادها ومراجعتها.";
          const chapters = cfg && Array.isArray(cfg.chapters) ? cfg.chapters.slice() : [];
          return {
            id: bookId,
            seed,
            title,
            date: "",
            video: (cfg && cfg.video) || coverVideo || "",
            overview,
            author: (cfg && cfg.author) || metaFallback.author || "—",
            publisher: (cfg && cfg.publisher) || metaFallback.publisher || "—",
            edition: (cfg && cfg.edition) || metaFallback.edition || "—",
            year: (cfg && cfg.year) || metaFallback.year || "—",
            pages: (cfg && cfg.pages) || metaFallback.pages || "—",
            note: (cfg && cfg.note) || "",
            text: [overview],
            fallbackThumb,
            thumb: CONFIG.images.bookCovers[idx] || getYouTubeThumbUrl(coverVideo) || fallbackThumb,
            chapters
          };
        });

        const BLOG_ARTICLES_CONTENT = [
          {
            catIdx: 0,
            title: "منهجية طلب العلم الشرعي وبناء الملكة الفقهية",
            excerpt: "قواعد عملية لطالب العلم في التدرج المعرفي، وضبط الأصول قبل الفروع، والجمع بين التلقي والعمل.",
            body: [
              { type: "h2", text: "أولًا: أهمية التدرج وضبط الأصول" },
              { type: "p", text: "يبنى العلم الشرعي الرصين على التدرج المتوازن الذي يبدأ بضبط أمهات المسائل والمختصرات المعتبرة قبل التوسع في المطولات والخلافات الدقيقة، فالمتعجل الذي يقفز إلى المباحث الشائكة قبل إتقان الأساسيات يشتّت ذهنه ويصعب عليه الجمع بين النصوص." },
              { type: "p", text: "ومن أنفع ما يعين الطالب على تكوين ملكة علمية راسخة أن يعتني بفهم القواعد الكلية والمقاصد الجامعة لكل علم، مع المراجعة المستمرة والربط بين الأبواب المختلفة حتى تصير المسائل المتفرقة نسقًا مترابطًا واضح المعالم." },
              { type: "h2", text: "ثانيًا: ركائز التحصيل النافع" },
              { type: "p", text: "لا يقتصر التحصيل المثمر على كثرة القراءة المجردة، بل يتكامل فيه التلقي المباشر على أهل التخصص مع التدوين المنظم والمذاكرة الدائمة والعمل بما يفتحه الله من فهم." },
              { type: "list", items: [
                "إخلاص النية في طلب العلم وجعل الغاية تزكية النفس ونفع الناس.",
                "الاقتصار على كتاب معتمد في كل فن حتى يُتقن قبل الانتقال إلى غيره.",
                "المذاكرة مع الأقران وتلخيص الفوائد بأسلوب واضح يرسّخ التصور."
              ] },
              { type: "h2", text: "ثالثًا: التوازن بين التلقي والتطبيق" },
              { type: "p", text: "تزداد قيمة المعرفة حين تتجاوز صفحات الكتب إلى واقع الحياة، فيتدرّب الطالب على ربط الفهم النظري بالنوازل اليومية والالتزام بالأدب العلمي في الحكم والاستشارة." },
              { type: "h2", text: "رابعًا: المراجعة الدائمة وأدب العالم" },
              { type: "quote", text: "العلم يثبت بالتكرار والمراجعة، ويبارَك فيه بالعمل والتواضع وحسن الأدب." },
              { type: "p", text: "فمتى جمع الطالب بين الصبر على طول الطريق، وحسن الترتيب في القراءة، وسؤال أهل الخبرة عند الإشكال، آتاه الله بصيرة نافذة تعصمه من الاضطراب وتهديه إلى سواء الفهم." }
            ]
          },
          {
            catIdx: 1,
            title: "أهمية التثبت في الرواية ونقد المتون عند المحدثين",
            excerpt: "نظرة في المعايير الدقيقة التي أرساها علماء الحديث لصيانة السنة النبوية وتمييز الصحيح من الضعيف.",
            body: [
              { type: "h2", text: "دقة المنهج النقدي عند أهل الحديث" },
              { type: "p", text: "قدّم أئمة الحديث عبر القرون نموذجًا فريدًا في التثبت التاريخي والنقد العلمي، فلم يكتفوا بحسن الظن في الرواة، بل وضعوا قواعد صارمة تفحص سلسلة الإسناد طبقةً بعد طبقة، وتختبر ضبط الراوي وعدالته وموافقته لرواية الثقات." },
              { type: "p", text: "ولم يكن النقد عندهم مقتصرًا على ظاهر السند، إذ نظروا كذلك في سلامة المتن من الشذوذ والعلة الخفية، ووازنوا بين الطرق المتعددة للرواية الواحدة للكشف عن أي وهم أو تصحيف أو إدراج قد يقع في أثناء النقل." },
              { type: "h2", text: "ضوابط قبول الرواية وحمايتها" },
              { type: "p", text: "تنبع قيمة هذا التراث النقدي في أنه لم يترك مجالًا للتساهل في نسبة الأقوال أو تداول الأخبار بغير برهان، وهو درس متجدد في كل عصر للحفاظ على صدق الكلمة وأمانة النقل." },
              { type: "list", items: [
                "التحقق من اتصال السند وسماع كل راوٍ عمن روى عنه.",
                "مقارنة مرويات الراوي بمرويات حفاظ عصره لقياس دقة ضبطه.",
                "التنبه إلى العلل الخفية التي لا يدركها إلا أهل الاختصاص والجمع الواسع."
              ] },
              { type: "h2", text: "أثر نقد المتون في تمييز الشواذ" },
              { type: "p", text: "يُظهر الجمع الدقيق بين الروايات ومقابلة الألفاظ كيف التزم العلماء بالتثبت الموضوعي حتى في أدق الفوارق اللفظية والمعنوية، حمايةً للدين من أي وهم أو زيادة غير محفوظة." },
              { type: "h2", text: "التثبت العلمي في عصر المعلومات" },
              { type: "quote", text: "التثبت في النقل أمانة علمية تحفظ الدين من الدخيل، وتحمي الوعي من انتشار الأخبار الواهية." },
              { type: "p", text: "إن استلهام منهج المحدثين في التروي والتحقق يمنح القارئ المعاصر حصانة فكرية تجعله يزن كل خبر قبل نقله، ولا يندفع وراء الشائعات أو المقولات المنسوبة بغير توثيق." }
            ]
          },
          {
            catIdx: 2,
            title: "سكينة القلب وأثر الذكر والطمأنينة في حياة المسلم",
            excerpt: "تأملات تربوية في كيفية تحصيل السكينة وسط ضغوط الحياة المعاصرة وبناء صلة صادقة بالله.",
            body: [
              { type: "h2", text: "مصدر السكينة الحقيقية في زحام الحياة" },
              { type: "p", text: "يمر الإنسان في حياته اليومية بتحديات متلاحقة ومسؤوليات متشابكة قد تملأ صدره بالقلق والتشتت إذا غاب عنه التوازن الروحي، ولذلك يحتاج المؤمن إلى وقفات صادقة يراجع فيها علاقته بربه ويستمد منها السكينة والثبات." },
              { type: "p", text: "فالطمأنينة ليست انعزالًا عن العمل أو هروبًا من الواجبات، بل هي استقرار داخلي يجعل القلب حاضرًا مع الله في أثناء السعي، واثقًا بتدبيره ولطفه مهما تقلبت الأحوال." },
              { type: "h2", text: "أسباب عملية لإحياء القلب" },
              { type: "p", text: "تترسخ السكينة بالمداومة على القربات الهادئة التي تعيد للروح صفاءها وتوقظ في النفس معنى الرضا والشكر." },
              { type: "list", items: [
                "تخصيص ورد يومي ثابت للذكر وتلاوة القرآن بتدبر وحضور قلب.",
                "إقامة الصلاة في وقتها بخشوع وطمأنينة بعيدًا عن العجلة.",
                "التخفف من فضول الكلام والانشغال بما لا ينفع في الدنيا والآخرة."
              ] },
              { type: "h2", text: "دور الخلوة الإيمانية وتصفية الباطن" },
              { type: "p", text: "تمنح اللحظات الهادئة التي ينقطع فيها المرء عن ضجيج المهام اليومية فرصة لمحاسبة النفس وتجديد النية، فتزول رواسب التوتر ويعود للقلب صفوه وإقباله." },
              { type: "h2", text: "ثمرة السكينة في التعامل اليومي" },
              { type: "quote", text: "القلب الحي يجد راحته في القرب من ربه، ويرى في كل ابتلاء بابًا للثبات وحسن الظن." },
              { type: "p", text: "ومتى تعوّد المسلم على استحضار معية الله في خلواته وجلواته، انعكس ذلك هدوءًا في طبعه، ولينًا في تعامله مع أهله ومحيطه، وقدرةً أكبر على مواجهة الصعاب بروح مطمئنة." }
            ]
          },
          {
            catIdx: 0,
            title: "أدب الحوار والاختلاف العلمي في التراث الإسلامي",
            excerpt: "كيف جمع العلماء بين رسوخ الحجة وسعة الصدر مع المخالف، وحفظوا أخوة الدين رغم تنوع الاجتهادات.",
            body: [
              { type: "h2", text: "الفرق بين الخلاف العلمي والتنازع الشخصي" },
              { type: "p", text: "أدرك فقهاء الأمة ومحدثوها أن تنوع الأفهام في المسائل الاجتهادية أمر طبيعي يوسّع آفاق النظر العلمي، بشرط أن يظل محكومًا بأصول الاستدلال، بعيدًا عن التعصب للرأي أو الانتصار للذات." },
              { type: "p", text: "ومن أروع ما يلاحظه القارئ في كتب التراث أن العلماء كانوا يناقشون أقوال مخالفيهم بأدب جم، ويلتمسون المعاذير لأهل الاجتهاد، ويفرّقون بوضوح بين تخطئة القول العلمي وبين حفظ مكانة القائل وكرامته." },
              { type: "h2", text: "ضوابط النقاش البناء في مجلس العلم" },
              { type: "p", text: "إحياء هذه الآداب في مجالسنا العلمية ومنصاتنا الحوارية كفيل بتحويل الاختلاف من سبب للفرقة إلى فرصة لتعميق الفهم وتبادل الفائدة." },
              { type: "list", items: [
                "تحرير محل النزاع قبل البدء بالرد حتى لا يُنسب إلى المخالف ما لم يقله.",
                "اعتماد الألفاظ المهذبة والبعد التام عن السخرية أو سوء الظن بالنوايا.",
                "الاستعداد الصادق لقبول الصواب متى ظهر دليله على يد أي باحث."
              ] },
              { type: "h2", text: "حسن الاستماع وإنصاف المخالف" },
              { type: "p", text: "يقوم الحوار المثمر على الإنصات الواعي لحجة الطرف الآخر وفهم مأخذه قبل إصدار الحكم، مما يرفع من مستوى البحث ويبعد المجالس عن الجدل العقيم." },
              { type: "h2", text: "حفظ المودة مع تباين الآراء" },
              { type: "quote", text: "إنما يظهر رسوخ العالم حين يطرح حجته بوضوح وهدوء، ويصون لسانه عن التجريح في المخالفين." },
              { type: "p", text: "فمتى سادت روح الإنصاف والتواضع في الحوار العلمي، استنارت العقول بالحقيقة، وبقيت المودة والأخوة الإيمانية قائمة رغم تباين الآراء في الفروع." }
            ]
          },
          {
            catIdx: 2,
            title: "العمل الصالح وأثره في تزكية النفس واستقامة السلوك",
            excerpt: "مدخل عملي لفهم العلاقة الوثيقة بين العبادة الخالصة وحسن الخلق والانضباط في شؤون الحياة.",
            body: [
              { type: "h2", text: "ترابط الإيمان مع السلوك اليومي" },
              { type: "p", text: "ليس الدين شعائر منفصلة عن واقع الحياة، بل هو منهج متكامل يربط بين صفاء العقيدة واستقامة المعاملة، فالثمرة الصادقة للعبادة تظهر في أمانة الإنسان وصدقه ورحمته بالخلق وإتقانه لعمله." },
              { type: "p", text: "وحين يتعاهد المرء نفسه بالمحاسبة، يدرك أن الأعمال الصالحة المتتابعة—وإن بدت يسيرة—تهذّب الطباع، وتكسر حدة الأنانية، وتغرس في النفس محبة البذل والإحسان." },
              { type: "h2", text: "مجالات التزكية العملية" },
              { type: "p", text: "تحتاج تزكية النفس إلى مجاهدة مستمرة تجمع بين إصلاح الباطن ومراقبة الجوارح في التعامل مع القريب والبعيد." },
              { type: "list", items: [
                "أداء الأمانات في العمل والوفاء بالعهود والمواعيد بدقة وانضباط.",
                "حفظ اللسان عن الغيبة والجدل العقيم واستبداله بالكلمة الطيبة.",
                "المداومة على صلة الرحم ومساعدة المحتاجين وجبر خواطر الناس."
              ] },
              { type: "h2", text: "أهمية الاستمرار في القربات اليسيرة" },
              { type: "p", text: "تتراكم آثار الطاعات الثابتة في قلب المؤمن شيئًا فشيئًا حتى تصبح سجية راسخة تعينه على الثبات وقت الفتور وضغوط الحياة." },
              { type: "h2", text: "أثر الاستقامة في الأسرة والمجتمع" },
              { type: "quote", text: "أعظم برهان على نفع العبادة أن تترك في صاحبها رقة في القلب، وصدقًا في القول، وإحسانًا في العمل." },
              { type: "p", text: "وبهذا التكامل بين العبادة الخالصة والخلق القويم، يرتقي المسلم في مدارج الاستقامة، ويصبح حضوره في بيته ومجتمعه مصدر خير وطمأنينة للجميع." }
            ]
          },
          {
            catIdx: 1,
            title: "الرفق والحكمة النبوية في الدعوة إلى الله",
            excerpt: "دروس مستفادة من الهدي النبوي في مخاطبة القلوب، ومراعاة أحوال الناس، وتقديم الإصلاح بالتي هي أحسن.",
            body: [
              { type: "h2", text: "الرفق أصل راسخ في خطاب الهداية" },
              { type: "p", text: "يكشف التأمل في السيرة النبوية أن الرفق والحكمة كانا السمة البارزة في دعوة النبي صلى الله عليه وسلم وتوجيهه للناس، فقد كان يراعي تفاوت الأفهام والطبائع، ويقدّم البشارة والتيسير على التعنيف والتنفير." },
              { type: "p", text: "وليس الرفق ضعفًا في المبدأ أو تساهلًا في الحق، بل هو البصيرة التي تختار أصلح الأوقات وألطف العبارات لإيصال المعنى إلى قلب السامع دون جرح لكرامته أو إغلاق لباب القبول في وجهه." },
              { type: "h2", text: "معالم الحكمة في التوجيه والإصلاح" },
              { type: "p", text: "يحتاج المربي والداعية في كل زمان إلى استحضار هذه المعالم حتى يثمر نصحه هداية وتقريبًا لا نفورًا وبعدًا." },
              { type: "list", items: [
                "تقديم الأهم فالأهم عند تعليم الناس وتدرج الخطاب حسب حال المخاطَب.",
                "الستر على المخطئ والنصيحة له برفق بينه وبين ناصحه بعيدًا عن التشهير.",
                "تغليب روح الرحمة والشفقة على الخلق والرغبة الصادقة في نفعهم."
              ] },
              { type: "h2", text: "مراعاة حال المخاطَب والتدرج معه" },
              { type: "p", text: "يظهر الفقه الدعوي في تقدير ظروف الناس ومستوى وعيهم، والبدء ببناء القناعات الراسخة قبل مطالبتهم بالتفاصيل الدقيقة." },
              { type: "h2", text: "أثر الكلمة اللينة في جمع القلوب" },
              { type: "quote", text: "القلب لا يُفتح بالشدة والجفاء، وإنما ينقاد للكلمة الصادقة التي يغمرها الصبر والرحمة وحسن القصد." },
              { type: "p", text: "ومتى اقتدى المصلحون والمربون بهذا الهدي النبوي الكريم، أصبحت النصيحة جسرًا للمودة، واجتمعت القلوب على الخير بأسلوب يجمع بين الثبات واللين." }
            ]
          },
          {
            catIdx: 0,
            title: "القواعد الفقهية ودورها في ضبط الفهم الشرعي",
            excerpt: "كيف تجمع القواعد الكلية شتات الفروع المتفرقة وتعين الباحث على إدراك مقاصد الشريعة واتساق أحكامها.",
            body: [
              { type: "h2", text: "مكانة القواعد الكلية في بناء الفقيه" },
              { type: "p", text: "تمثل القواعد الفقهية خلاصة استقراء دقيق لموارد الشريعة وجزئياتها، فهي ترد المسائل المتناثرة في أبواب المعاملات والعبادات إلى أصول جامعة يسهل حفظها والقياس عليها عند تجدد الوقائع." },
              { type: "p", text: "ومن يعتني بدراسة هذه القواعد يفهم علل الأحكام ومقاصدها، فلا يقف عند ظاهر اللفظ منعزلًا عن روح التشريع ومراعاته لمصالح العباد ودفع الحرج والمشقة." },
              { type: "h2", text: "ثمرة الاستعانة بالقواعد في النظر والبحث" },
              { type: "p", text: "تُكسب القواعد طالب العلم ملكة التمييز بين النظائر المتشابهة والفروق المؤثرة في تنزيل الحكم." },
              { type: "list", items: [
                "رد الفروع الكثيرة إلى أصل كلي ييسر الاستحضار والمراجعة.",
                "إدراك اتساق الشريعة وتكامل أبوابها في حفظ الضروريات والحاجيات.",
                "ضبط الاجتهاد في المسائل المستجدة ضمن إطار المعايير المعتبرة."
              ] },
              { type: "h2", text: "الفرق بين القاعدة الفقهية والضابط والأصل" },
              { type: "p", text: "تتميز القاعدة بشمولها أبوابًا متعددة من الفقه، بخلاف الضابط الذي يختص بباب واحد، مما يمنح الباحث خريطة واضحة لحدود التعميم والاستثناء." },
              { type: "h2", text: "الربط بين حفظ النصوص وفهم المقاصد" },
              { type: "quote", text: "من ضبط القواعد الكلية استقامت له الفروع، ولم تضطرب عنده الأحكام بتبدل الصور." },
              { type: "p", text: "ولذا أوصى العلماء في كل عصر بالعناية بكتب القواعد والأشباه والنظائر بوصفها جسرًا يربط بين حفظ النصوص وفهم مقاصدها." }
            ]
          },
          {
            catIdx: 1,
            title: "شروح الحديث النبوي ومناهج العلماء في استنباط الفوائد",
            excerpt: "إطلالة على طرق الشراح في جمع الروايات وبيان الغريب وربط الدلالات اللغوية بالفقه والتربية.",
            body: [
              { type: "h2", text: "تكامل الرواية والدراية في شروح السنة" },
              { type: "p", text: "لم تقف عناية علماء الإسلام بالسنة النبوية عند جمع الأسانيد وتصحيحها، بل امتدت إلى إنشاء مدرسة عميقة في شرح الحديث تجمع بين تحقيق الألفاظ، وضم الروايات المفسّرة لبعضها، واستخلاص اللطائف الفقهية والسلوكية." },
              { type: "p", text: "فالشرح المنهجي يبدأ أولًا بجمع طرق الحديث لأن الرواية قد تكون مختصرة في موضع ومفصّلة في آخر، ثم يتجه إلى بيان دلالة اللغة العربية وإعرابها قبل الخوض في الفوائد العملية." },
              { type: "h2", text: "معالم القراءة الواعية لكتب الشروح" },
              { type: "p", text: "يستفيد القارئ من شروح الحديث أقصى نفع حين يلاحظ التنوع العلمي بين مدارس الشراح وأغراضهم." },
              { type: "list", items: [
                "الالتفات إلى تراجم الأبواب التي يضعها الأئمة لإبراز فقه الحديث.",
                "ملاحظة سياق ورود الحديث وسببه لفهم المراد الدقيق منه.",
                "الجمع بين الشروح المطولة والمختصرات المتقنة لبناء تصور متوازن."
              ] },
              { type: "h2", text: "أهمية الدلالات اللغوية وتنوع الأساليب" },
              { type: "p", text: "يساعد إدراك دقة الألفاظ النبوية، ومعرفة معاني الحروف والسياق البياني، على استنباط الفوائد دون تحميل النص ما لا يحتمله." },
              { type: "h2", text: "تحويل الفوائد الحديثية إلى عمل حي" },
              { type: "quote", text: "السنة تزداد وضوحًا كلما جُمعت طرقها وتأملت ألفاظها في ضوء لسان العرب وهدي السلف." },
              { type: "p", text: "وهكذا تبقى شروح الحديث كنزًا معرفيًا حيًا يغذي العقل بالبرهان ويربي القلب على الاقتداء العملي بالهدي النبوي." }
            ]
          },
          {
            catIdx: 2,
            title: "أهمية الوقت وترتيب الأولويات في حياة طالب العلم",
            excerpt: "توجيهات عملية في حفظ الأوقات من التشتت، وبناء جدول يومي متوازن للعبادة والقراءة والعمل.",
            body: [
              { type: "h2", text: "الوقت رأس مال المسلم في رحلة البناء" },
              { type: "p", text: "أعظم ما يملكه الإنسان في دنياه هو أنفاسه وساعاته، ومن حسنت رعايته لوقته بارك الله له في علمه وعمله، بينما يضيع العمر في المشتتات العابرة لمن لا يضع لنفسه خطة واضحة وهدفًا راشدًا." },
              { type: "p", text: "وليس تنظيم الوقت تقييدًا جامدًا للحياة، بل هو تحرير للقلب والعقل من العشوائية، حتى يُعطى كل حق حقه من طاعة الله وطلب العلم وخدمة الأسرة والناس." },
              { type: "h2", text: "خطوات عملية لحفظ البركة في اليوم" },
              { type: "p", text: "يمكن للمسلم أن يضبط إيقاع يومه بقواعد يسيرة إذا التزم بها استقام له برنامجه دون إرهاق." },
              { type: "list", items: [
                "استثمار ساعات البكور الأولى في الحفظ والمطالعة المركزة.",
                "تحديد ثلاث أولويات رئيسة لكل يوم وعدم تشتيت الذهن في الهوامش.",
                "تقنين أوقات متابعة الشاشات ومنصات التواصل بما يحفظ صفاء الذهن."
              ] },
              { type: "h2", text: "الوقاية من آفات المماطلة والتشتت" },
              { type: "p", text: "تساعد المراجعة الأسبوعية وتجزئة المشاريع العلمية الكبيرة إلى مهام يومية صغيرة على التغلب على التسويف واستعادة النشاط." },
              { type: "h2", text: "ثمرة الانضباط على المدى البعيد" },
              { type: "quote", text: "قليل دائم من الجهد المرتب يثمر في الأعوام ما تعجز عنه الهمم المتقطعة." },
              { type: "p", text: "فإذا استشعر المؤمن مسؤوليته عن عمره وأحسن ترتيب أولوياته، وجد في يومه سعة لم يكن يظنها، وسكينة ناتجة عن وضوح الطريق." }
            ]
          },
          {
            catIdx: 0,
            title: "قراءة التراث العلمي بين الإحياء المنهجي والفهم السليم",
            excerpt: "معالم القراءة الواعية لكتب المتقدمين بما يجمع بين تعظيم الأصول ومراعاة سياق التأليف واصطلاح العلماء.",
            body: [
              { type: "h2", text: "كيف نقرأ كتب التراث قراءة راشدة؟" },
              { type: "p", text: "تزخر المكتبة الإسلامية بنتاج علمي ثري خلّفه الأئمة في التفسير والحديث والفقه واللغة والتاريخ، غير أن الانتفاع الحق بهذا التراث يتطلب معرفة باصطلاحات كل مصنّف وطريقته في الترتيب والاستدلال." },
              { type: "p", text: "فالقراءة المتعجلة التي تقتطع عبارة من سياقها أو تحاكمها بمعزل عن مقدمات المؤلف تفضي إلى سوء الفهم، بينما تكشف القراءة المنهجية عن عمق التحرير ورصانة البحث لدى العلماء." },
              { type: "h2", text: "ضوابط الإحياء والانتفاع المعاصر" },
              { type: "p", text: "يتجدد عطاء التراث حين يُقرأ بعقل بصير يجمع بين الوفاء للأصول والقدرة على التنزيل الحكيم." },
              { type: "list", items: [
                "البدء بقراءة مقدمة الكتاب لفهم خطة مؤلفه ومصطلحاته الخاصة.",
                "الاعتماد على الطبعات المحققة الموثقة التي تصحح التصحيفات وتخرّج النصوص.",
                "استشارة المتخصصين عند استشكال العبارات الدقيقة أو الآراء الفريدة."
              ] },
              { type: "h2", text: "أهمية معرفة طبقات المؤلفين ومصادرهم" },
              { type: "p", text: "يمكّن تتبع العلاقة بين المصنفات المتقدمة والمتأخرة القارئ من تمييز النقل الأصلي عن الشرح والاختصار، وفهم تطور المباحث عبر القرون." },
              { type: "h2", text: "الجسر بين الأصالة ووعي الحاضر" },
              { type: "quote", text: "حسن فهم كلام العلماء فرع عن معرفة لغتهم وسياقهم ومقاصد تصانيفهم." },
              { type: "p", text: "وبهذا النهج المعتدل تصبح كتب الأئمة منارة تهدي الأجيال، وتجمع بين الأصالة المتينة والوعي بأسئلة الحاضر ومستجداته." }
            ]
          },
          {
            catIdx: 2,
            title: "بناء الأسرة المسلمة على المودة والرحمة والمسؤولية",
            excerpt: "أسس تربوية في ترسيخ الحوار الأسري، وغرس القيم الإيمانية في الأبناء، والتعامل بالحسنى داخل البيت.",
            body: [
              { type: "h2", text: "البيت سكن للروح ومدرسة للقيم" },
              { type: "p", text: "تمثل الأسرة اللبنة الأولى في صلاح المجتمع واستقراره، وحين تقوم العلاقة داخل البيت على المودة والرحمة والتفاهم المتبادل، يصبح المنزل واحة أمان تعين جميع أفراده على الطاعة والعطاء." },
              { type: "p", text: "ولا تقتصر رعاية الأسرة على توفير الحاجات المادية، بل جوهرها في الحضور العاطفي، وحسن الاستماع، ومشاركة اللحظات اليومية بروح هادئة تزرع الثقة والاحترام." },
              { type: "h2", text: "وسائل عملية لتقوية الروابط الأسرية" },
              { type: "p", text: "تترسخ المحبة في البيت بممارسات يومية صادقة يرى فيها الأبناء قدوة عملية قبل أن يسمعوا توجيهًا." },
              { type: "list", items: [
                "إشاعة اللطف والرفق في الحديث والبعد عن الغضب والانفعال السريع.",
                "تخصيص وقت منتظم للحوار الهادئ والاجتماع الأسري البعيد عن المشتتات.",
                "التربية بالقدوة الصالحة في الصدق والصلاة وبر الوالدين وصلة الرحم."
              ] },
              { type: "h2", text: "المشاركة في المسؤولية وحل المشكلات بحكمة" },
              { type: "p", text: "تتجاوز الأسرة المستقرة العقبات اليومية بالتشاور الهادئ وتوزيع الأدوار بعدل، بعيدًا عن اللوم أو تحميل أحد الطرفين فوق طاقته." },
              { type: "h2", text: "غرس القيم في نفوس النشء" },
              { type: "quote", text: "خير البيوت ما عمره الذكر والحوار الهادئ، وسادته الرحمة والتقدير المتبادل." },
              { type: "p", text: "ومتى اجتهد الوالدان في غرس هذه المعاني بالصبر والدعاء وحسن العشرة، نشأ جيل متوازن يعتز بقيمه ويحمل الخير إلى مجتمعه." }
            ]
          },
          {
            catIdx: 1,
            title: "معالم الصبر والثبات في السيرة النبوية الشريفة",
            excerpt: "وقفات مع المواقف الكبرى في السيرة النبوية وكيف تثبّت المؤمن عند تقلب الأحوال وتجدد التفاؤل.",
            body: [
              { type: "h2", text: "السيرة النبوية زاد للقلوب عند الشدائد" },
              { type: "p", text: "تحمل قراءة السيرة النبوية العطرة طاقة إيمانية عظيمة تعين المسلم على الصمود حين تشتد الظروف، لأنها تروي مسيرة عملية حقيقية امتزجت فيها الابتلاءات المتتالية باليقين الراسخ والتدبير الحكيم." },
              { type: "p", text: "فقد واجه النبي صلى الله عليه وسلم وأصحابه الكرام مراحل من التضييق والأذى وفقد الأحبة، ومع ذلك لم يهن عزمهم ولم يتغير صدقهم، بل ظلوا ثابتين على الحق واثقين بنصر الله وفرجه." },
              { type: "h2", text: "دروس الثبات والأمل من الهدي النبوي" },
              { type: "p", text: "تمنحنا هذه المواقف النبوية بصيرة متجددة في التعامل مع تحديات الحياة بروح متزنة لا تعرف اليأس." },
              { type: "list", items: [
                "الربط الدائم بين الصبر وحسن التوكل مع الأخذ بالأسباب المتاحة.",
                "المحافظة على التفاؤل وبث الأمل في نفوس المحيطين وقت الأزمات.",
                "الثبات على الأخلاق الكريمة والعدل حتى في ساعات العسر والاختبار."
              ] },
              { type: "h2", text: "الجمع بين اليقين والتخطيط الرشيد" },
              { type: "p", text: "تكشف أحداث السيرة النبوية توازنًا بديعًا بين الاعتماد التام على الله واستفراغ الجهد في التدبير والأخذ بأحسن الأسباب دون تواكل أو تسرع." },
              { type: "h2", text: "الاقتداء العملي في مواجهة التحديات" },
              { type: "quote", text: "الثبات الحقيقي هو أن يظل القلب مطمئنًا بربه، مستقيمًا على أمره، مهما اشتدت الرياح من حوله." },
              { type: "p", text: "وهكذا تظل السيرة النبوية نبعًا صافيًا يتزود منه المؤمن في كل زمان بالعزيمة والسكينة واليقين بحسن العاقبة." }
            ]
          }
        ];

        const articles = BLOG_DATES.map((date, idx) => {
          const item = BLOG_ARTICLES_CONTENT[idx] || BLOG_ARTICLES_CONTENT[0];
          const cat = BLOG_CATEGORIES[item.catIdx] || BLOG_CATEGORIES[Math.floor(idx / 2)];
          const seed = 800 + idx + 1;
          const fallbackThumb = demoArt(seed, "arch");
          const cfgImage = (CONFIG.images.blogThumbs && CONFIG.images.blogThumbs[idx]) || "";
          const updatedDate = new Date(Date.parse(date + "T12:00:00Z") + 2 * 86400000).toISOString().slice(0, 10);
          return {
            id: idx + 1,
            seed,
            title: item.title,
            date,
            updatedDate,
            category: { slug: cat.slug, name: cat.name },
            excerpt: item.excerpt,
            image: cfgImage,
            fallbackThumb,
            thumb: cfgImage || fallbackThumb,
            body: item.body.map((b) => (b.items ? { ...b, items: b.items.slice() } : { ...b }))
          };
        });

        const SEL_COVERS = [
          "assets/images/opt/blog_prayer_hall_1797495508442-640.webp",
          "assets/images/opt/blog_study_books_1797495504755-640.webp",
          "assets/images/opt/blog_dialogue_hall_1797495506399-640.webp",
          "assets/images/opt/blog_hour_lantern_1797495675798-640.webp",
          "assets/images/opt/blog_minaret_olive_1797495508572-640.webp",
          "assets/images/opt/blog_hadith_library_1797495504805-640.webp",
          "assets/images/opt/blog_courtyard_arch_1797495677259-640.webp",
          "assets/images/opt/blog_stone_cloister_1797495676964-640.webp"
        ];
        const TILAWAT_PLAYLIST = {
          id: "PLZ6gN_bGkG5LeYQBYI5TkIzeUPMJ6XMQR",
          title: "تلاوات",
          channel: "Owais Mansour",
          url: "https://www.youtube.com/playlist?list=PLZ6gN_bGkG5LeYQBYI5TkIzeUPMJ6XMQR",
          videos: [
            { order: 1, videoId: "3ym9Awqw_Do", isShort: true, title: 'الذين هم عن صلاتهم ساهون " سورة الماعون "', publishedAt: "2023-11-29T14:25:36+00:00", thumbnail: ytThumbUrl("3ym9Awqw_Do") },
            { order: 2, videoId: "NShN3EeTRhQ", isShort: true, title: 'آية الكرسي " سيدة آيات القرآن "', publishedAt: "2023-12-17T16:27:14+00:00", thumbnail: ytThumbUrl("NShN3EeTRhQ") }
          ]
        };
        const ALSHAFEI_PLAYLIST = {
          id: "PLZ6gN_bGkG5KwopQVVTK9LDHTU5Uw--BT",
          title: "سيرة الامام الشافعي",
          channel: "Owais Mansour",
          url: "https://www.youtube.com/playlist?list=PLZ6gN_bGkG5KwopQVVTK9LDHTU5Uw--BT",
          videos: [
            { order: 1, videoId: "_vr243ppBpU", title: "سيرة الامام الشافعى", publishedAt: "2023-04-04T10:25:16+00:00", thumbnail: ytThumbUrl("_vr243ppBpU") },
            { order: 2, videoId: "2z93-3KVANA", title: "الإمام الشافعى", publishedAt: "2023-04-08T13:39:24+00:00", thumbnail: ytThumbUrl("2z93-3KVANA") },
            { order: 3, videoId: "xKDPlMzpDME", title: "سيرة الإمام الشافعى", publishedAt: "2023-04-08T13:40:10+00:00", thumbnail: ytThumbUrl("xKDPlMzpDME") },
            { order: 4, videoId: "WVbdLDay2SE", title: "مناظرات الإمام الشافعى", publishedAt: "2023-04-09T11:05:31+00:00", thumbnail: ytThumbUrl("WVbdLDay2SE") }
          ]
        };
        const REHLA_ALNABI_PLAYLIST = {
          id: "PLZ6gN_bGkG5Ku8D7ev7qjxgRcOjIR6k75",
          title: "رحلة مع النبى",
          description: "جمال الروحانيات مع عبق التاريخ وشخص نبينا الاكرم صلى الله عليه وسلم وحكايات عن المسجد النبوى والبقيع وقباء وأُحد وغيرها",
          channel: "Owais Mansour",
          url: "https://www.youtube.com/playlist?list=PLZ6gN_bGkG5Ku8D7ev7qjxgRcOjIR6k75",
          videos: [
            { order: 1, videoId: "2qTlSyDMsys", title: "وصلاة فى مسجدى هذا ب الف صلاة فيما سواه", publishedAt: "2021-12-17T16:19:35+00:00", thumbnail: ytThumbUrl("2qTlSyDMsys") },
            { order: 2, videoId: "WXYFYUIet7Q", title: "نبينا الاكرم صلى الله عليه وسلم", publishedAt: "2021-12-17T17:17:13+00:00", thumbnail: ytThumbUrl("WXYFYUIet7Q") },
            { order: 3, videoId: "36431NGboh0", title: "ثلاث جمادات تنتقل من دنيانا الى الجنه منهم جبل احد", publishedAt: "2021-12-18T10:06:28+00:00", thumbnail: ytThumbUrl("36431NGboh0") },
            { order: 4, videoId: "X3i7_3PzpaI", title: "ركعتين فى قباء كعمره", publishedAt: "2021-12-18T04:24:38+00:00", thumbnail: ytThumbUrl("X3i7_3PzpaI") },
            { order: 5, videoId: "hqndqkKKpTw", title: "انا اول شافع صلى الله عليه وسلم", publishedAt: "2021-12-23T14:27:41+00:00", thumbnail: ytThumbUrl("hqndqkKKpTw") },
            { order: 6, videoId: "vA7AVQSSX70", title: "الرسول هيتجوز السيده مريم واسيه امراة فرعون ؟؟؟؟؟؟.", publishedAt: "2022-01-18T17:14:41+00:00", thumbnail: ytThumbUrl("vA7AVQSSX70") },
            { order: 7, videoId: "8ItctDlZuwE", title: "اشتاق الينا رسول الله!!!!!", publishedAt: "2022-02-09T05:25:46+00:00", thumbnail: ytThumbUrl("8ItctDlZuwE") }
          ]
        };
        const BEDAYAT_ALWAHY_PLAYLIST = {
          id: "PLZ6gN_bGkG5JiSiKCuOErClclky0zjiHM",
          title: "بداية الوحى",
          description: "مقاطع نتحدث فيها عن بدايات الوحى وأحداث حدثت بالكعبه وما تطور بناءها؟ وما حدث حولها؟",
          channel: "Owais Mansour",
          url: "https://www.youtube.com/playlist?list=PLZ6gN_bGkG5JiSiKCuOErClclky0zjiHM",
          videos: [
            { order: 1, videoId: "EyhHF4JgNtM", title: "اول ما بدئ به رسول الله من الوحى", publishedAt: "2021-12-20T18:16:01+00:00", thumbnail: ytThumbUrl("EyhHF4JgNtM") },
            { order: 2, videoId: "1e32VRAn-TU", title: "حول الكعبه ٣٦٠ صنما ماذا فعل الرسول بهم", publishedAt: "2021-12-21T05:37:14+00:00", thumbnail: ytThumbUrl("1e32VRAn-TU") },
            { order: 3, videoId: "mStsZy8ViW0", title: "اول ايه جعلت نبينا الاكرم صلى الله عليه وسلم نبيا ؟؟", publishedAt: "2021-12-22T11:26:38+00:00", thumbnail: ytThumbUrl("mStsZy8ViW0") },
            { order: 4, videoId: "t7znwEiZZGc", title: "تفاصيل مهمه حول الكعبه", publishedAt: "2021-12-21T20:36:09+00:00", thumbnail: ytThumbUrl("t7znwEiZZGc") },
            { order: 5, videoId: "ZVyBkUnVvdw", title: "الاتفاق على قتل محمد فى حجر الكعبه !!!؟؟؟", publishedAt: "2022-01-23T18:48:45+00:00", thumbnail: ytThumbUrl("ZVyBkUnVvdw") }
          ]
        };
        const A3MAL_ALNAR_PLAYLIST = {
          id: "PLZ6gN_bGkG5J3TIJqVQBCHI_CJu9nudJT",
          title: "اعمال تدخل النار",
          channel: "Owais Mansour",
          url: "https://www.youtube.com/playlist?list=PLZ6gN_bGkG5J3TIJqVQBCHI_CJu9nudJT",
          videos: [
            { order: 1, videoId: "K9yhTvfoSUw", title: "اعمال تدخل النار", publishedAt: "2022-12-18T14:04:09+00:00", thumbnail: ytThumbUrl("K9yhTvfoSUw") },
            { order: 2, videoId: "DSykbC7-f3s", title: "اعمال تدخل النار الجزء الثاني", publishedAt: "2022-12-20T10:24:07+00:00", thumbnail: ytThumbUrl("DSykbC7-f3s") },
            { order: 3, videoId: "XiE2sQn_c34", title: "اعمال تدخل النار الجزء الثالث", publishedAt: "2022-12-21T08:57:29+00:00", thumbnail: ytThumbUrl("XiE2sQn_c34") }
          ]
        };
        const A3MAL_ALJANNA_PLAYLIST = {
          id: "PLZ6gN_bGkG5Jafz-hRFjZ2RFTZRJyc564",
          title: "اعمال تدخل الجنة",
          channel: "Owais Mansour",
          url: "https://www.youtube.com/playlist?list=PLZ6gN_bGkG5Jafz-hRFjZ2RFTZRJyc564",
          videos: [
            { order: 1, videoId: "qLKY_Hd6aTQ", title: "اعمال تدخل الجنة الجزء الاول", publishedAt: "2022-12-13T09:33:39+00:00", thumbnail: ytThumbUrl("qLKY_Hd6aTQ") },
            { order: 2, videoId: "7ppL3YG3i2c", title: "اعمال تدخل الجنة الجزء الثاني", publishedAt: "2022-12-14T12:06:12+00:00", thumbnail: ytThumbUrl("7ppL3YG3i2c") }
          ]
        };
        const UMMAHAT_PLAYLIST = {
          id: "PLZ6gN_bGkG5LHzci8vqrdXM3r77Hh2MF7",
          title: "أمهات المؤمنين",
          channel: "Owais Mansour",
          url: "https://www.youtube.com/playlist?list=PLZ6gN_bGkG5LHzci8vqrdXM3r77Hh2MF7",
          videos: [
            { order: 1,  videoId: "YnbO2WUzATM", title: "عائشة بنت ابى بكر رضي الله عنها", publishedAt: "2023-05-06T15:57:51+00:00", thumbnail: ytThumbUrl("YnbO2WUzATM") },
            { order: 2,  videoId: "a5vJpIcidvM", title: "عائشة بنت ابى بكر رضي الله عنها", publishedAt: "2023-05-04T12:42:39+00:00", thumbnail: ytThumbUrl("a5vJpIcidvM") },
            { order: 3,  videoId: "JdYc4-VEAh4", title: "عائشة بنت ابى بكر رضي الله عنها", publishedAt: "2023-05-07T09:22:36+00:00", thumbnail: ytThumbUrl("JdYc4-VEAh4") },
            { order: 4,  videoId: "aw3UuzDWI7c", title: "عائشة بنت ابى بكر رضي الله عنها", publishedAt: "2023-05-08T10:03:27+00:00", thumbnail: ytThumbUrl("aw3UuzDWI7c") },
            { order: 5,  videoId: "oi130mOzdAg", title: "ام حبيبه رضي الله عنها", publishedAt: "2023-05-03T14:05:47+00:00", thumbnail: ytThumbUrl("oi130mOzdAg") },
            { order: 6,  videoId: "S1fKLc-ua5Y", title: "صفية بنت حى رضى الله عنها", publishedAt: "2023-05-02T10:10:05+00:00", thumbnail: ytThumbUrl("S1fKLc-ua5Y") },
            { order: 7,  videoId: "HUmFT1pVcp8", title: "جويرية بنت الحارث رضى الله عنها", publishedAt: "2023-05-01T16:34:43+00:00", thumbnail: ytThumbUrl("HUmFT1pVcp8") },
            { order: 8,  videoId: "TByMnj6X2rQ", title: "زينب بنت جحش رضى الله عنها", publishedAt: "2023-04-30T10:46:33+00:00", thumbnail: ytThumbUrl("TByMnj6X2rQ") },
            { order: 9,  videoId: "E2cPsGJRgjg", title: "ام سلمه رضى الله عنها", publishedAt: "2023-04-30T10:45:43+00:00", thumbnail: ytThumbUrl("E2cPsGJRgjg") },
            { order: 10, videoId: "0EcWn-SU8M4", title: "عائشة بنت ابى بكر رضي الله عنها", publishedAt: "2023-05-10T11:39:36+00:00", thumbnail: ytThumbUrl("0EcWn-SU8M4") },
            { order: 11, videoId: "fkbOkt0YfEU", title: "ريحانة بنت زيد رضى الله عنها", publishedAt: "2023-05-14T12:47:10+00:00", thumbnail: ytThumbUrl("fkbOkt0YfEU") },
            { order: 12, videoId: "PUsPX5ku_eU", title: "ميمونه بنت الحارث", publishedAt: "2023-05-11T08:36:01+00:00", thumbnail: ytThumbUrl("PUsPX5ku_eU") },
            { order: 13, videoId: "z_n5Kz3tiyA", title: "ريحانه بنت زيد رضى الله عنها", publishedAt: "2023-05-16T02:19:54+00:00", thumbnail: ytThumbUrl("z_n5Kz3tiyA") },
            { order: 14, videoId: "VH4Y7r2uvnY", title: "ماريه بنت شمعون ام المؤمنين رضي الله عنها", publishedAt: "2023-05-18T09:04:00+00:00", thumbnail: ytThumbUrl("VH4Y7r2uvnY") }
          ]
        };
        const UMRAH_PLAYLIST = {
          id: "PLZ6gN_bGkG5Llnx_m-1UIvWieeyepx3nO",
          title: "شعائر العمرة",
          description: "تفاصيل عن العمره وكيفية اداءها مع ذكر بعض من فوائدها واساسيات اركانها",
          channel: "Owais Mansour",
          url: "https://www.youtube.com/playlist?list=PLZ6gN_bGkG5Llnx_m-1UIvWieeyepx3nO",
          videos: [
            { order: 1, videoId: "4yRI_I4I1y8", title: "ما هو اساس السعى بين الصفا والمروه", duration: "6:54", publishedAt: "2021-12-19T22:50:29+00:00", thumbnail: ytThumbUrl("4yRI_I4I1y8") },
            { order: 2, videoId: "B-rsphLAqMc", title: "الاحرام والطواف", duration: "5:08", publishedAt: "2021-12-19T17:13:13+00:00", thumbnail: ytThumbUrl("B-rsphLAqMc") },
            { order: 3, videoId: "HXY9kmzqADo", title: "العمرة تنفى الفقر", duration: "4:49", publishedAt: "2021-12-19T01:54:10+00:00", thumbnail: ytThumbUrl("HXY9kmzqADo") },
            { order: 4, videoId: "DySCiFMQ5X4", title: "اول من اعتمر فى الاسلام وعدد عمرات الرسول صلى الله عليه وسلم", duration: "2:44", publishedAt: "2021-12-18T15:58:26+00:00", thumbnail: ytThumbUrl("DySCiFMQ5X4") },
            { order: 5, videoId: "X3i7_3PzpaI", title: "ركعتين فى قباء كعمره", duration: "2:10", publishedAt: "2021-12-18T04:24:38+00:00", thumbnail: ytThumbUrl("X3i7_3PzpaI") },
            { order: 6, videoId: "t7znwEiZZGc", title: "تفاصيل مهمه حول الكعبه", duration: "8:35", publishedAt: "2021-12-21T20:36:09+00:00", thumbnail: ytThumbUrl("t7znwEiZZGc") }
          ]
        };
        const STATIC_PLAYLISTS_BY_ID = { 1: UMMAHAT_PLAYLIST, 2: A3MAL_ALNAR_PLAYLIST, 3: BEDAYAT_ALWAHY_PLAYLIST, 4: REHLA_ALNABI_PLAYLIST, 5: UMRAH_PLAYLIST, 6: A3MAL_ALJANNA_PLAYLIST, 7: ALSHAFEI_PLAYLIST, 8: TILAWAT_PLAYLIST };
        const SEL_COUNTS = [UMMAHAT_PLAYLIST.videos.length, A3MAL_ALNAR_PLAYLIST.videos.length, BEDAYAT_ALWAHY_PLAYLIST.videos.length, REHLA_ALNABI_PLAYLIST.videos.length, UMRAH_PLAYLIST.videos.length, A3MAL_ALJANNA_PLAYLIST.videos.length, ALSHAFEI_PLAYLIST.videos.length, TILAWAT_PLAYLIST.videos.length];
        const SELECTION_PLAYLISTS_META = [
          { title: "أمهات المؤمنين", youtubePlaylistId: "PLZ6gN_bGkG5LHzci8vqrdXM3r77Hh2MF7", youtubePlaylistUrl: "https://www.youtube.com/playlist?list=PLZ6gN_bGkG5LHzci8vqrdXM3r77Hh2MF7", coverVideoId: "" },
          { title: "اعمال تدخل النار", youtubePlaylistId: "PLZ6gN_bGkG5J3TIJqVQBCHI_CJu9nudJT", youtubePlaylistUrl: "https://www.youtube.com/playlist?list=PLZ6gN_bGkG5J3TIJqVQBCHI_CJu9nudJT", coverVideoId: "" },
          { title: "بداية الوحى", youtubePlaylistId: "PLZ6gN_bGkG5JiSiKCuOErClclky0zjiHM", youtubePlaylistUrl: "https://www.youtube.com/playlist?list=PLZ6gN_bGkG5JiSiKCuOErClclky0zjiHM", coverVideoId: "" },
          { title: "رحلة مع النبى", youtubePlaylistId: "PLZ6gN_bGkG5Ku8D7ev7qjxgRcOjIR6k75", youtubePlaylistUrl: "https://www.youtube.com/playlist?list=PLZ6gN_bGkG5Ku8D7ev7qjxgRcOjIR6k75", coverVideoId: "" },
          { title: "شعائر العمرة", youtubePlaylistId: "PLZ6gN_bGkG5Llnx_m-1UIvWieeyepx3nO", youtubePlaylistUrl: "https://www.youtube.com/playlist?list=PLZ6gN_bGkG5Llnx_m-1UIvWieeyepx3nO", coverVideoId: "" },
          { title: "اعمال تدخل الجنة", youtubePlaylistId: "PLZ6gN_bGkG5Jafz-hRFjZ2RFTZRJyc564", youtubePlaylistUrl: "https://www.youtube.com/playlist?list=PLZ6gN_bGkG5Jafz-hRFjZ2RFTZRJyc564", coverVideoId: "" },
          { title: "سيرة الامام الشافعي", youtubePlaylistId: "PLZ6gN_bGkG5KwopQVVTK9LDHTU5Uw--BT", youtubePlaylistUrl: "https://www.youtube.com/playlist?list=PLZ6gN_bGkG5KwopQVVTK9LDHTU5Uw--BT", coverVideoId: "" },
          { title: "تلاوات", youtubePlaylistId: "PLZ6gN_bGkG5LeYQBYI5TkIzeUPMJ6XMQR", youtubePlaylistUrl: "https://www.youtube.com/playlist?list=PLZ6gN_bGkG5LeYQBYI5TkIzeUPMJ6XMQR", coverVideoId: "" }
        ];
        const selectionCategories = SELECTION_CATEGORIES.map((c) => ({ ...c }));
        const selectionVideos = [];
        let selVidId = 1;
        const selectionPlaylists = Array.from({ length: 8 }, (_, pIdx) => {
          const plId = pIdx + 1;
          const cat = selectionCategories[Math.floor(pIdx / 2)];
          const plMeta = SELECTION_PLAYLISTS_META[pIdx];
          const count = SEL_COUNTS[pIdx] || 6;
          const cover = SEL_COVERS[pIdx % SEL_COVERS.length];
          const fallbackThumb = demoArt(700 + plId, "book");
          const dates = weeklyDates("2026-12-10", count);
          const staticPl = STATIC_PLAYLISTS_BY_ID[plId];
          if (staticPl) {
            staticPl.videos.forEach((uv) => {
              const vidNum = selVidId++;
              selectionVideos.push({
                id: uv.videoId,
                order: uv.order,
                playlistId: plId,
                seed: 1000 + vidNum,
                title: uv.title,
                description: "",
                youtubeId: uv.videoId,
                video: uv.videoId,
                date: uv.publishedAt,
                publishedAt: uv.publishedAt,
                duration: uv.duration || "",
                durationSec: 0,
                thumb: uv.thumbnail,
                thumbnail: uv.thumbnail,
                fallbackThumb: cover,
                isReal: true,
                isStaticThumb: true,
                isShort: Boolean(uv.isShort)
              });
            });
          } else {
          for (let vIdx = 0; vIdx < count; vIdx++) {
            const vidNum = selVidId++;
            const poolEntry = allVideos.length ? allVideos[(vidNum - 1) % allVideos.length] : null;
            const ytId = ""; // TODO: real id
            const dSec = pickDurationSec(poolEntry, vidNum - 1);
            const vThumb = ytId ? getYouTubeThumbUrl(ytId) : cover;
            selectionVideos.push({
              id: vidNum,
              playlistId: plId,
              seed: 1000 + vidNum,
              title: `مقطع مختار ${vIdx + 1} – قائمة ${plId}`,
              description: `وصف موجز محايد لهذا المقطع المختار رقم ${vIdx + 1} ضمن القائمة رقم ${plId}. يُستبدل هذا النص بالوصف الفعلي عند ربط بيانات يوتيوب.`,
              youtubeId: ytId, // TODO: real id
              video: ytId,
              date: dates[vIdx] || "2026-12-01",
              duration: "",
              durationSec: dSec,
              thumb: vThumb,
              fallbackThumb: demoArt(1000 + vidNum, "arch"),
              text: [`وصف موجز محايد لهذا المقطع المختار رقم ${vIdx + 1} ضمن القائمة رقم ${plId}. يُستبدل هذا النص بالوصف الفعلي عند ربط بيانات يوتيوب.`]
            });
          }
          }
          return {
            id: plId,
            seed: 750 + plId,
            categoryId: cat.id,
            title: plMeta.title,
            description: staticPl ? (staticPl.description || "") : `مجموعة مختارة من المقاطع المصنفة ضمن ${cat.title}. يُستبدل هذا الوصف بالبيانات الفعلية لاحقًا.`,
            cover,
            thumb: cover,
            fallbackThumb,
            youtubePlaylistId: staticPl ? staticPl.id : plMeta.youtubePlaylistId,
            youtubePlaylistUrl: staticPl ? staticPl.url : plMeta.youtubePlaylistUrl,
            coverVideoId: staticPl ? staticPl.videos[0].videoId : plMeta.coverVideoId,
            realCover: staticPl ? staticPl.videos[0].thumbnail : "",
            realVideosCount: staticPl ? staticPl.videos.length : null,
            isStaticReal: Boolean(staticPl)
          };
        });
        return { khutab, books, explanationBooks, programs, questions, selections, selectionCategories, selectionPlaylists, selectionVideos, articles };
      })();

      // placeholder content: replace with facts approved from a reliable source
      const TIMELINE_ITEMS = [
        {
          title: "البدايات العلمية",
          text: "تُذكر هنا مرحلة الطلب الأولى والمؤسسة التعليمية."
        },
        {
          title: "التخصص في الحديث",
          text: "يُذكر هنا مسار دراسة الحديث وعلومه."
        },
        {
          title: "الدكتوراه",
          text: "تُذكر هنا الجامعة وعنوان الرسالة بعد اعتماد المعلومة."
        }
      ];

      const MOSQUE_LINEART_SVG = `<div class="mosque-lineart" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 160" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="2"><path d="M0 159H1200"/><path d="M120 159V110a40 40 0 0 1 80 0V159"/><path d="M160 70V40"/><path d="M300 159V90a70 70 0 0 1 140 0V159"/><path d="M370 20V0"/><path d="M500 159V60h14V159"/><path d="M507 60V30"/><path d="M620 159V100a60 60 0 0 1 120 0V159"/><path d="M680 40V20"/><path d="M840 159V50h14V159"/><path d="M847 50V24"/><path d="M960 159V105a50 50 0 0 1 100 0V159"/></svg></div>`;

      const SECTION_MOSQUE_SVG = `<svg class="section-mosque-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 27h24"/><path d="M7 27V13m0-3v3m-2 0h4"/><path d="M25 27V13m0-3v3m-2 0h4"/><path d="M10 27v-7a6 6 0 0 1 12 0v7"/><path d="M16 14v-3"/><path d="M16 8c1 1.2 1.5 2 1.5 2.5a1.5 1.5 0 0 1-3 0c0-.5.5-1.3 1.5-2.5z"/></svg>`;

      const BRAND_EMBLEM_SVG = `<svg class="brand-emblem" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 30V17a11 11 0 0 1 22 0v13Z"/><path d="M21 12.5a5 5 0 1 0 3 7.5 4 4 0 0 1-3-7.5Z" fill="currentColor" stroke="none"/></svg>`;

      const ICONS = {
        image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5L5 20"/></svg>`,
        book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
        play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
        playSolid: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7 4 20 12 7 20 7 4"/></svg>`,
        cap: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10l-10-5L2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
        question: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.8.8c0 1.7-2.3 2.2-2.3 3.7"/><circle cx="12" cy="17.5" r=".7" fill="currentColor"/></svg>`,
        star: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>`,
        tilePlay: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="7 5 19 12 7 19 7 5"/></svg>`,
        tileBook: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
        bookOpen: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
        building: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18M4 10h16M6 10v8M10 10v8M14 10v8M18 10v8M12 3l9 5H3l9-5z"/></svg>`,
        calendar: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
        clock: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>`,
        share: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"/></svg>`,
        arrowRight: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
        arrowLeft: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>`,
        sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
        moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
        crescent: `<svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
        apple: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.36 13.06c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.18-1.73-1.34-.14-2.64.8-3.32.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.58 2.18-1.54 2.67-.4 6.62 1.09 8.79.73 1.06 1.6 2.24 2.74 2.2 1.1-.04 1.52-.71 2.86-.71 1.33 0 1.71.71 2.87.69 1.19-.02 1.94-1.08 2.66-2.14.84-1.23 1.18-2.42 1.2-2.48-.03-.01-2.31-.89-2.35-3.53zM14.2 6.62c.6-.74 1.01-1.76.9-2.78-.87.04-1.93.58-2.55 1.31-.56.64-1.05 1.69-.92 2.69.97.08 1.96-.49 2.57-1.22z"/></svg>`,
        playStore: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.61 1.814L13.793 12 3.61 22.186a1.7 1.7 0 0 1-.61-1.31V3.124c0-.51.23-.99.61-1.31zm1.25-.715l11.27 6.49-2.79 2.79-8.48-9.28zm11.27 15.31L4.86 22.9l8.48-9.28 2.79 2.79zm1.69-7.17l3.01 1.73c.96.55.96 1.93 0 2.48l-3.01 1.73-3.08-2.97 3.08-2.97z"/></svg>`,
        youtube: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="8 5 19 12 8 19 8 5"/></svg>`,
        tiktok: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.26 8.26 0 0 0 4.76 1.5V6.79a4.83 4.83 0 0 1-1-.1z"/></svg>`,
        instagram: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
        facebook: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>`,
        search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>`,
        check: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
        envelopeOutline: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>`,
        checkCircle: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="9 12.5 11.2 14.5 15.5 9.8"/></svg>`,
        alert: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><circle cx="12" cy="16" r=".8" fill="currentColor" stroke="none"/></svg>`,
        info: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="12"/><circle cx="12" cy="8" r=".8" fill="currentColor" stroke="none"/></svg>`,
        home: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/></svg>`,
        chevronStart: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>`,
        sendArrow: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
        document: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>`,
        link: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`
      };

      const escHtml = (s) => String(s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

      const wrapSymbols = (escaped) => String(escaped).replace(/[ﷺﷻﷲ﴾﴿\uFD3E\uFD3F\uFDF0-\uFDFF]/g, '<span class="sym">$&</span>');

      const escText = (s) => wrapSymbols(escHtml(s));

      function formatGregorian(iso) {
        if (!iso) return "";
        try {
          const isFull = typeof iso === "string" && iso.includes("T");
          const d = new Date(isFull ? iso : iso + "T12:00:00");
          const opts = { day: "numeric", month: "long", year: "numeric" };
          if (isFull) opts.timeZone = "Africa/Cairo";
          return new Intl.DateTimeFormat("ar-EG", opts).format(d);
        } catch {
          return iso;
        }
      }

      function formatDateBadgeParts(iso) {
        if (!iso) return null;
        try {
          const d = new Date(iso + "T12:00:00");
          const day = new Intl.DateTimeFormat("ar-EG", { day: "numeric" }).format(d);
          const monthYear = new Intl.DateTimeFormat("ar-EG", { month: "short" }).format(d);
          return { day, monthYear };
        } catch {
          return null;
        }
      }

      const arNumberFormat = new Intl.NumberFormat("ar-EG");

      function formatArabicCount(count, forms) {
        if (count === 1) return forms.one;
        if (count === 2) return forms.two;
        if (count >= 3 && count <= 10) return `${arNumberFormat.format(count)} ${forms.few}`;
        return `${arNumberFormat.format(count)} ${forms.many}`;
      }

      function formatMinutesArabic(minutes) {
        if (minutes === 1) return "دقيقة واحدة";
        if (minutes === 2) return "دقيقتان";
        if (minutes >= 3 && minutes <= 10) return `${arNumberFormat.format(minutes)} دقائق`;
        return `${arNumberFormat.format(minutes)} دقيقة`;
      }

      function formatDuration(sec) {
        if (typeof sec !== "number" || !Number.isFinite(sec) || sec <= 0) return "";
        const totalMinutes = Math.round(sec / 60);
        if (totalMinutes < 60) {
          return formatMinutesArabic(Math.max(1, totalMinutes));
        }
        let hours = Math.floor(sec / 3600);
        let minutes = Math.round((sec % 3600) / 60);
        if (minutes === 60) {
          hours += 1;
          minutes = 0;
        }
        let hourPhrase;
        if (hours === 1) hourPhrase = "ساعة";
        else if (hours === 2) hourPhrase = "ساعتان";
        else if (hours >= 3 && hours <= 10) hourPhrase = `${arNumberFormat.format(hours)} ساعات`;
        else hourPhrase = `${arNumberFormat.format(hours)} ساعة`;

        return minutes > 0 ? `${hourPhrase} و${formatMinutesArabic(minutes)}` : hourPhrase;
      }

      function resolveDurationSec(item, index) {
        if (item && typeof item.durationSec === "number" && item.durationSec > 0) {
          return item.durationSec;
        }
        if (CONFIG.showDurations && Array.isArray(CONFIG.mockDurationsSec) && CONFIG.mockDurationsSec.length) {
          const idx = Math.max(0, Math.floor(Number(index) || 0));
          return CONFIG.mockDurationsSec[idx % CONFIG.mockDurationsSec.length];
        }
        return 0;
      }

      function copyDailyText(text) {
        return new Promise((resolve) => {
          const fallbackCopy = () => {
            try {
              const ta = document.createElement("textarea");
              ta.value = text;
              ta.setAttribute("readonly", "");
              ta.style.position = "fixed";
              ta.style.opacity = "0";
              ta.style.insetInlineStart = "-9999px";
              document.body.appendChild(ta);
              ta.select();
              const ok = document.execCommand("copy");
              document.body.removeChild(ta);
              resolve(Boolean(ok));
            } catch {
              resolve(false);
            }
          };
          try {
            if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
              navigator.clipboard.writeText(text).then(() => resolve(true), fallbackCopy);
            } else {
              fallbackCopy();
            }
          } catch {
            fallbackCopy();
          }
        });
      }

      function formatDailyHijriDate() {
        try {
          const formatted = new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", {
            day: "numeric",
            month: "long",
            year: "numeric"
          }).format(new Date()).trim();
          return formatted || "";
        } catch {
          return "";
        }
      }

      function setDailyMessage() {
        const el = document.getElementById("daily-message");
        const grp = document.getElementById("daily-msg-group");
        if (!el) return;
        el.textContent = "وَقُلْ رَبِّ زِدْنِي عِلْمًا";
        if (grp) grp.style.display = "";
      }

      function setHijriDate() {
        const el = document.getElementById("hijri-date");
        const grp = document.getElementById("hijri-group");
        const dot = document.getElementById("topbar-dot");
        if (!el) return;
        try {
          const rawFormatted = new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
          }).format(new Date()).trim();
          const formatted = rawFormatted.endsWith("هـ") ? rawFormatted : rawFormatted + " هـ";
          el.textContent = formatted;
        } catch {
          if (grp) grp.style.display = "none";
          if (dot) dot.style.display = "none";
        }
      }

      function initDailyMessageModal() {
        try {
          const LAST_ID_KEY = "owais_daily_msg_last_id";

          const rawList = Array.isArray(window.DAILY_MESSAGES) ? window.DAILY_MESSAGES : [];
          const messages = rawList.filter((m) => m && typeof m.text === "string" && m.text.trim().length > 0);
          if (!messages.length) return;

          let lastId = null;
          try {
            const stored = window.localStorage && window.localStorage.getItem(LAST_ID_KEY);
            if (stored !== null && stored !== "") lastId = String(stored);
          } catch {}

          const candidates = messages.length > 1 && lastId !== null
            ? messages.filter((m) => String(m.id) !== lastId)
            : messages;
          const pool = candidates.length ? candidates : messages;
          const chosen = pool[Math.floor(Math.random() * pool.length)];
          if (!chosen) return;

          afterWindowLoadIdle(() => {
            try {
              if (document.getElementById("daily-msg-toast")) return;

              const sourceText = chosen.source ? String(chosen.source).trim() : "";
              const titleText = chosen.type ? String(chosen.type).trim() : "رسالة اليوم";
              const descText = sourceText ? `${chosen.text} — ${sourceText}` : chosen.text;
              const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

              const closeSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>`;

              const toast = document.createElement("div");
              toast.className = "dm-toast";
              toast.id = "daily-msg-toast";
              toast.setAttribute("role", "status");
              toast.setAttribute("aria-live", "polite");
              toast.setAttribute("aria-atomic", "true");
              toast.innerHTML = `
                <div class="dm-card" aria-describedby="daily-modal-text">
                  <div class="dm-content">
                    <p class="dm-title">${escHtml(titleText)}</p>
                    <p class="dm-desc" id="daily-modal-text">${escHtml(descText)}</p>
                  </div>
                  <button type="button" class="dm-close" id="dm-close-btn" aria-label="إغلاق">${closeSvg}</button>
                </div>`;

              document.body.appendChild(toast);

              try {
                if (window.localStorage) window.localStorage.setItem(LAST_ID_KEY, String(chosen.id));
              } catch {}

              const closeBtn = toast.querySelector("#dm-close-btn");
              const AUTO_HIDE_MS = 8000;
              let hideTimer = null;
              let closing = false;

              function clearHideTimer() {
                if (hideTimer !== null) {
                  window.clearTimeout(hideTimer);
                  hideTimer = null;
                }
              }

              function scheduleHide() {
                clearHideTimer();
                hideTimer = window.setTimeout(closeToast, AUTO_HIDE_MS);
              }

              function onKeyDown(e) {
                if (e.key === "Escape") {
                  closeToast();
                }
              }

              function closeToast() {
                if (closing) return;
                closing = true;
                clearHideTimer();
                toast.classList.remove("is-open");
                document.removeEventListener("keydown", onKeyDown, true);
                const removeDelay = reduced ? 190 : 280;
                window.setTimeout(() => {
                  try {
                    if (toast.parentNode) toast.parentNode.removeChild(toast);
                  } catch {}
                }, removeDelay);
              }

              if (closeBtn) closeBtn.addEventListener("click", closeToast);
              toast.addEventListener("mouseenter", clearHideTimer);
              toast.addEventListener("mouseleave", scheduleHide);
              toast.addEventListener("focusin", clearHideTimer);
              toast.addEventListener("focusout", scheduleHide);
              document.addEventListener("keydown", onKeyDown, true);

              requestAnimationFrame(() => {
                toast.classList.add("is-open");
                scheduleHide();
              });
            } catch {}
          });
        } catch {}
      }

      const LAZY_IMG_PX = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
      function isExternalImg(src) {
        return typeof src === "string" && /^(?:https?:)?\/\//i.test(src.trim());
      }
      function normalizeLocalImg(src) {
        if (typeof src !== "string") return src;
        const s = src.trim();
        if (!s || /^(?:data:|blob:|https?:\/\/|\/\/|\/)/i.test(s)) return s;
        return "/" + s;
      }
      let lazyImgObserver = null;
      let pageLoadIdleDone = false;
      function afterWindowLoadIdle(fn) {
        const scheduleIdle = () => {
          if (typeof window.requestIdleCallback === "function") {
            window.requestIdleCallback(fn, { timeout: 1500 });
          } else {
            window.setTimeout(fn, 1500);
          }
        };
        if (document.readyState === "complete") {
          scheduleIdle();
        } else {
          window.addEventListener("load", scheduleIdle, { once: true });
        }
      }
      function hydrateLazyImg(img) {
        const dsz = img.getAttribute("data-sizes");
        if (dsz) {
          img.setAttribute("sizes", dsz);
          img.removeAttribute("data-sizes");
        }
        const dss = img.getAttribute("data-srcset");
        if (dss) {
          img.setAttribute("srcset", dss);
          img.removeAttribute("data-srcset");
        }
        const ds = img.getAttribute("data-src");
        if (ds) {
          img.setAttribute("src", ds);
          img.removeAttribute("data-src");
        }
      }
      function coverImg(file, alt, opts) {
        const o = opts || {};
        const clean = String(file || "").trim().replace(/^\/+/, "");
        const localMatch = clean.match(/^assets\/aistudio\/([^/?#]+)\.(?:png|jpe?g|webp)$/i);
        const srcset = localMatch
          ? `assets/aistudio/opt/${localMatch[1]}-360.webp 360w, assets/aistudio/opt/${localMatch[1]}-720.webp 720w`
          : "";
        const cls = o.className ? ` class="${escHtml(o.className)}"` : "";
        const srcsetAttr = srcset ? ` srcset="${escHtml(srcset)}"` : "";
        const sizesAttr = srcset && o.sizes ? ` sizes="${escHtml(o.sizes)}"` : "";
        const wAttr = ` width="${escHtml(String(o.width || 360))}"`;
        const hAttr = ` height="${escHtml(String(o.height || 360))}"`;
        const loading = o.loading === "eager" ? "eager" : "lazy";
        const fpAttr = o.fetchpriority ? ` fetchpriority="${escHtml(o.fetchpriority)}"` : "";
        const idxAttr = o.bookIndex !== undefined && o.bookIndex !== null ? ` data-book-index="${escHtml(String(o.bookIndex))}"` : "";
        return `<img${cls} src="${escHtml(clean)}"${srcsetAttr}${sizesAttr} alt="${escHtml(alt || "")}"${wAttr}${hAttr} decoding="async" loading="${loading}"${fpAttr}${idxAttr} data-cover-img="1">`;
      }
      function expImg(file, alt, opts) {
        const o = opts || {};
        const raw = String(file || "").trim();
        const localMatch = raw.replace(/^\/+/, "").match(/^assets\/aistudio\/([^/?#]+)\.(?:png|jpe?g|webp)$/i);
        const cls = o.className ? ` class="${escHtml(o.className)}"` : "";
        const w = String(o.width || 480);
        const h = String(o.height || 270);
        const isFirstHigh = Boolean(o.main) || (o.loading === "eager" && o.fetchpriority === "high");
        const loading = isFirstHigh ? "eager" : "lazy";
        const fpAttr = isFirstHigh ? ' fetchpriority="high"' : ' fetchpriority="low"';
        const styleAttr = o.style ? ` style="${escHtml(o.style)}"` : "";
        const deferLocal = !o.main && loading === "lazy" && !raw.startsWith("data:") && !pageLoadIdleDone && o.useDataSrc !== false;
        if (localMatch) {
          const srcset = `assets/aistudio/opt/${localMatch[1]}-360.webp 360w, assets/aistudio/opt/${localMatch[1]}-720.webp 720w`;
          const sizes = o.sizes || "(max-width: 640px) 90vw, 330px";
          const imgAttrs = deferLocal
            ? `src="${LAZY_IMG_PX}" data-src="${escHtml(raw)}" data-srcset="${escHtml(srcset)}" data-sizes="${escHtml(sizes)}"`
            : `src="${escHtml(raw)}" srcset="${escHtml(srcset)}" sizes="${escHtml(sizes)}"`;
          return `<img${cls} ${imgAttrs} alt="${escHtml(alt || "")}" width="${escHtml(w)}" height="${escHtml(h)}" decoding="async" loading="${loading}"${fpAttr}${styleAttr} data-cover-img="1">`;
        }
        const ytId = extractYouTubeVideoId(raw);
        if (ytId) {
          return ytThumbImg(ytId, alt || "", {
            className: o.className || "",
            width: o.width || 480,
            height: o.height || 270,
            main: Boolean(o.main),
            loading: isFirstHigh ? "eager" : "lazy",
            fetchpriority: isFirstHigh ? "high" : "low",
            style: o.style || "",
            small: Boolean(o.small),
            fallback: o.fallback || "",
            useDataSrc: o.useDataSrc
          });
        }
        const rawAttrs = deferLocal
          ? `src="${LAZY_IMG_PX}" data-src="${escHtml(raw)}"`
          : `src="${escHtml(raw)}"`;
        return `<img${cls} ${rawAttrs} alt="${escHtml(alt || "")}" width="${escHtml(w)}" height="${escHtml(h)}" decoding="async" loading="${loading}"${fpAttr}${styleAttr}>`;
      }
      function blogImg(file, alt, opts) {
        const o = opts || {};
        const raw = String(file || "").trim();
        const clean = raw.replace(/^\/+/, "");
        const m = clean.match(/^assets\/images\/(blog_[^/?#]+)\.jpe?g$/i);
        const cls = o.className ? ` class="${escHtml(o.className)}"` : "";
        const w = String(o.width || 480);
        const h = String(o.height || 270);
        const styleAttr = o.style ? ` style="${escHtml(o.style)}"` : "";
        const isFirstHigh = Boolean(o.main) || (o.loading === "eager" && o.fetchpriority === "high");
        const loading = isFirstHigh || o.loading === "eager" ? "eager" : "lazy";
        const fpAttr = isFirstHigh
          ? ' fetchpriority="high"'
          : (o.fetchpriority === "low" || loading === "lazy" ? ' fetchpriority="low"' : "");
        if (m) {
          const jpgSrc = `assets/images/${m[1]}.jpg`;
          const webpSrc = `assets/images/opt/${m[1]}-640.webp`;
          const sizes = o.sizes || "(max-width: 640px) 46vw, 300px";
          const deferLocal = !o.main && loading === "lazy" && !pageLoadIdleDone && o.useDataSrc !== false;
          const imgAttrs = deferLocal
            ? `src="${LAZY_IMG_PX}" data-src="${escHtml(jpgSrc)}" data-srcset="${escHtml(webpSrc + " 640w")}" data-sizes="${escHtml(sizes)}"`
            : `src="${escHtml(jpgSrc)}" srcset="${escHtml(webpSrc + " 640w")}" sizes="${escHtml(sizes)}"`;
          return `<img${cls} ${imgAttrs} alt="${escHtml(alt || "")}" width="${escHtml(w)}" height="${escHtml(h)}" decoding="async" loading="${loading}"${fpAttr} referrerpolicy="no-referrer"${styleAttr} data-cover-img="1">`;
        }
        return ytThumbImg(raw || o.fallback || "", alt || "", {
          fallback: o.fallback || "",
          width: o.width || 480,
          height: o.height || 270,
          main: Boolean(o.main),
          small: Boolean(o.small),
          loading,
          fetchpriority: isFirstHigh ? "high" : "low",
          className: o.className || "",
          style: o.style || "",
          useDataSrc: o.useDataSrc
        });
      }
      function bindCoverFallbacks(root) {
        if (!root || !root.querySelectorAll) return;
        const applyFallback = (img) => {
          if (img.dataset.coverFallbackDone || !img.hasAttribute("srcset")) return;
          img.dataset.coverFallbackDone = "1";
          const origSrc = img.getAttribute("src");
          img.removeAttribute("srcset");
          img.removeAttribute("sizes");
          if (origSrc) img.src = origSrc;
        };
        root.querySelectorAll("img[data-cover-img]").forEach((img) => {
          if (img.dataset.coverFallbackBound) return;
          img.dataset.coverFallbackBound = "1";
          if (img.complete && img.naturalWidth === 0 && img.hasAttribute("srcset")) {
            applyFallback(img);
            return;
          }
          img.addEventListener("error", () => applyFallback(img), { once: true });
        });
        root.querySelectorAll("img[data-yt-once-fb]").forEach((img) => {
          if (img.dataset.ytOnceBound) return;
          img.dataset.ytOnceBound = "1";
          const swapYtOnce = () => {
            if (img.dataset.ytOnceDone) return;
            img.dataset.ytOnceDone = "1";
            const fb = img.getAttribute("data-yt-once-fb");
            img.removeAttribute("data-yt-once-fb");
            if (fb) img.src = fb;
          };
          if (img.complete && img.naturalWidth === 0) {
            swapYtOnce();
            return;
          }
          img.addEventListener("error", swapYtOnce, { once: true });
        });
      }
      function observeLazyImages(root) {
        if (!root || !root.querySelectorAll) return;
        const imgs = root.querySelectorAll("img[data-src], img[data-srcset]");
        if (!imgs.length) return;
        if (typeof IntersectionObserver === "undefined") {
          imgs.forEach(hydrateLazyImg);
          return;
        }
        if (!lazyImgObserver) {
          lazyImgObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              hydrateLazyImg(entry.target);
              obs.unobserve(entry.target);
            });
          }, { rootMargin: "200px 0px" });
        }
        imgs.forEach((img) => lazyImgObserver.observe(img));
      }

      function renderMediaImg(src, fallbackSrc, alt, sizes, opts) {
        const o = opts || {};
        return ytThumbImg(src || fallbackSrc, alt, {
          fallback: fallbackSrc,
          width: o.width || 480,
          height: o.height || 270,
          loading: o.loading || "lazy",
          fetchpriority: o.fetchpriority,
          small: Boolean(o.small),
          className: o.className || "",
          style: o.style || ""
        });
      }

      function bindImageFallbacks(root) {
        if (!root || !root.querySelectorAll) return;
        const advanceFallback = (img) => {
          const curSrc = img.currentSrc || img.getAttribute("src") || "";
          if (curSrc && /i\.ytimg\.com\/vi(?:_webp)?\/[^/]+\/maxresdefault\.(?:webp|jpg)/i.test(curSrc)) {
            const failedYtId = extractYouTubeThumbId(curSrc);
            if (failedYtId) markYtNoMaxres(failedYtId);
          }
          let tried;
          try {
            tried = JSON.parse(img.dataset.fbTried || "[]");
            if (!Array.isArray(tried)) tried = [];
          } catch {
            tried = [];
          }
          if (curSrc && !tried.includes(curSrc)) tried.push(curSrc);
          const saveTried = () => {
            try { img.dataset.fbTried = JSON.stringify(tried); } catch {}
          };
          const rawChain = img.getAttribute("data-fallback-chain");
          if (rawChain) {
            try {
              const chain = JSON.parse(rawChain);
              if (Array.isArray(chain)) {
                while (chain.length && tried.includes(chain[0])) chain.shift();
                if (chain.length) {
                  const nextUrl = chain.shift();
                  tried.push(nextUrl);
                  saveTried();
                  if (chain.length) {
                    img.setAttribute("data-fallback-chain", JSON.stringify(chain));
                    img.setAttribute("data-fallback-src", chain[0]);
                  } else {
                    img.removeAttribute("data-fallback-chain");
                    img.removeAttribute("data-fallback-src");
                  }
                  img.removeAttribute("srcset");
                  img.removeAttribute("sizes");
                  img.removeAttribute("data-srcset");
                  img.removeAttribute("data-sizes");
                  img.removeAttribute("data-src");
                  img.src = nextUrl;
                  return;
                }
                img.removeAttribute("data-fallback-chain");
                img.removeAttribute("data-fallback-src");
              }
            } catch {
              img.removeAttribute("data-fallback-chain");
            }
          }
          const fallbackSrc = img.getAttribute("data-fallback-src");
          if (fallbackSrc) {
            const fallbackSrc2 = img.getAttribute("data-fallback-src-2");
            if (fallbackSrc2) {
              img.removeAttribute("data-fallback-src-2");
              img.setAttribute("data-fallback-src", fallbackSrc2);
            } else {
              img.removeAttribute("data-fallback-src");
            }
            img.removeAttribute("srcset");
            img.removeAttribute("sizes");
            img.removeAttribute("data-srcset");
            img.removeAttribute("data-sizes");
            img.removeAttribute("data-src");
            if (!tried.includes(fallbackSrc)) {
              tried.push(fallbackSrc);
              saveTried();
              img.src = fallbackSrc;
              return;
            }
          }
          const kind = img.getAttribute("data-ph-kind");
          if (kind === "brand") {
            const parent = img.parentNode;
            if (parent) parent.innerHTML = `${BRAND_EMBLEM_SVG}<span>${escHtml(CONFIG.siteTitle)}</span>`;
            return;
          }
          if (kind === "belal") {
            const parent = img.parentNode;
            if (parent) parent.innerHTML = ICONS.crescent;
            return;
          }
          if (kind === "belal-screen") {
            const parent = img.parentNode;
            if (parent) parent.innerHTML = BELAL_DEMO_SCREEN_HTML;
            return;
          }
          if (kind === "book-demo") {
            const parent = img.parentNode;
            if (parent) {
              const idx = Number(img.getAttribute("data-book-index") || 0);
              img.remove();
              parent.insertAdjacentHTML("afterbegin", renderBookCoverSvg(idx));
            }
            return;
          }
          if (kind === "remove") {
            const box = img.parentNode;
            if (box) box.remove();
          }
        };

        const checkPlaceholderLoad = (img) => {
          if (img.hasAttribute("data-src")) return;
          const curSrc = img.currentSrc || img.getAttribute("src") || "";
          if (!curSrc || curSrc === LAZY_IMG_PX) return;
          if (isYouTubeThumbUrl(curSrc) && img.naturalWidth > 0 && img.naturalWidth <= 120) {
            advanceFallback(img);
          }
        };

        root.querySelectorAll("img[data-fallback-chain], img[data-fallback-src], img[data-ph-kind]").forEach((img) => {
          if (img.dataset.fallbackBound) return;
          img.dataset.fallbackBound = "1";
          img.addEventListener("error", () => {
            if (img.hasAttribute("data-src") && (img.getAttribute("src") === LAZY_IMG_PX)) return;
            advanceFallback(img);
          });
          img.addEventListener("load", () => checkPlaceholderLoad(img));
          if (!img.hasAttribute("data-src") && img.complete) {
            if (img.naturalWidth === 0) {
              advanceFallback(img);
            } else {
              checkPlaceholderLoad(img);
            }
          }
        });
        bindCoverFallbacks(root);
        if (pageLoadIdleDone || !root || root.id !== "app") {
          observeLazyImages(root);
        }
      }

      function renderVideoHTML(videoId, title, extraClass, seed, showYoutubeLink, useMqThumb, customPoster, isShort, useExpImg, imgOpts) {
        const cls = extraClass ? `video-box ${extraClass}` : "video-box";
        const safeTitle = escHtml(title || "فيديو");
        const posterFallback = demoArt(seed || 1, "video");
        const rawPosterSrc = customPoster || (videoId ? ytThumbUrl(videoId) : posterFallback);
        const posterStyle = isShort ? "object-fit:contain;object-position:center;background:#3E2A1E;" : "";
        const isMain = Boolean(imgOpts && imgOpts.main);
        const isFirstHigh = isMain || Boolean(imgOpts && imgOpts.loading === "eager" && imgOpts.fetchpriority === "high");
        const loading = isFirstHigh ? "eager" : "lazy";
        const fetchpriority = isFirstHigh ? "high" : "low";
        const isSmall = Boolean(useMqThumb || (imgOpts && imgOpts.small));
        const posterImgHtml = useExpImg
          ? expImg(rawPosterSrc, title || "فيديو", { width: 480, height: 270, main: isMain, small: isSmall, loading, fetchpriority, fallback: posterFallback, style: posterStyle })
          : ytThumbImg(rawPosterSrc, title || "فيديو", {
              fallback: posterFallback,
              width: 480,
              height: 270,
              main: isMain,
              small: isSmall,
              loading,
              fetchpriority,
              style: posterStyle
            });
        const demoPill = videoId
          ? ""
          : `<span class="video-demo-pill">${ICONS.clock}<span>فيديو تجريبي</span></span>`;
        const dataAttr = videoId
          ? `data-video-id="${escHtml(videoId)}"`
          : `data-video-playlist="${escHtml(CONFIG.uploadsPlaylist)}"`;

        const boxHtml = `
          <div class="${cls}" ${dataAttr} data-video-title="${safeTitle}">
            <button type="button" class="video-thumb-btn" aria-label="تشغيل ${safeTitle}">
              ${posterImgHtml}
              ${demoPill}
              <span class="video-play-circle">${ICONS.playSolid}</span>
            </button>
          </div>`;

        if (!showYoutubeLink) return boxHtml;
        return `${boxHtml}
          <div class="video-yt-fallback">
            <a href="${escHtml(CONFIG.youtubeChannel)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">
              ${ICONS.youtube}
              <span class="btn__label">مشاهدة على يوتيوب</span>
            </a>
          </div>`;
      }

      function bindVideoPlayers(root) {
        root.querySelectorAll(".video-box[data-video-id], .video-box[data-video-playlist]").forEach((box) => {
          const btn = box.querySelector(".video-thumb-btn");
          if (!btn) return;
          btn.addEventListener("click", function () {
            const id = box.getAttribute("data-video-id");
            const playlist = box.getAttribute("data-video-playlist");
            const title = box.getAttribute("data-video-title") || "فيديو";
            const iframe = document.createElement("iframe");
            if (id) {
              iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
            } else if (playlist) {
              iframe.src = `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(playlist)}&autoplay=1&rel=0`;
            } else {
              return;
            }
            iframe.allow = "autoplay; encrypted-media; picture-in-picture";
            iframe.allowFullscreen = true;
            iframe.width = "100%";
            iframe.height = "100%";
            iframe.title = title;
            box.innerHTML = "";
            box.appendChild(iframe);
          });
        });
      }

      /* Search */
      const searchDialog = document.getElementById("search-dialog");
      const searchBackdrop = document.getElementById("search-backdrop");
      const searchToggleBtn = document.getElementById("search-toggle");
      const searchCloseBtn = document.getElementById("search-close");
      const searchClearBtn = document.getElementById("search-clear");
      const searchChipsWrap = document.getElementById("search-chips");
      const searchInput = document.getElementById("search-input");
      const searchResultsWrap = document.getElementById("search-results-wrap");
      const searchResults = document.getElementById("search-results");
      let isSearchOpen = false;
      let activeSearchFilter = "all";
      let activeSearchRowIdx = -1;
      let searchDebounceTimer = null;

      const SEARCH_GROUPS = [
        { key: "khutab", type: "خطب الجمعة", listRoute: "#/khutab", icon: ICONS.tilePlay },
        { key: "books", type: "الكتب", listRoute: "#/books", icon: ICONS.bookOpen },
        { key: "explanations", type: "شروحات الكتب", listRoute: "#/book-explanations", icon: ICONS.cap },
        { key: "programs", type: "البرامج", listRoute: "#/programs", icon: ICONS.play },
        { key: "questions", type: "الأسئلة", listRoute: "#/questions", icon: ICONS.question },
        { key: "selections", type: "مختارات", listRoute: "#/selections", icon: ICONS.star },
        { key: "blog", type: "المقالات", listRoute: "#/blog", icon: ICONS.document }
      ];

      function normalizeArabicWithMap(str) {
        const raw = String(str || "");
        let norm = "";
        const spans = [];
        for (let i = 0; i < raw.length; i++) {
          const ch = raw[i];
          const code = ch.charCodeAt(0);
          if ((code >= 0x064B && code <= 0x0652) || code === 0x0640) {
            if (spans.length && ch !== "\u0640") {
              spans[spans.length - 1][1] = i + 1;
            }
            continue;
          }
          let mapped = ch;
          if (ch === "أ" || ch === "إ" || ch === "آ" || ch === "ا") mapped = "ا";
          else if (ch === "ى") mapped = "ي";
          else if (ch === "ة") mapped = "ه";
          else mapped = ch.toLowerCase();
          norm += mapped;
          spans.push([i, i + 1]);
        }
        return { norm, spans };
      }

      function normalizeArabic(str) {
        return normalizeArabicWithMap(str).norm.trim();
      }

      function highlightMatchedTitle(title, tokens) {
        const raw = String(title || "");
        if (!tokens.length) return escText(raw);
        const { norm, spans } = normalizeArabicWithMap(raw);
        const ranges = [];
        tokens.forEach((tok) => {
          if (!tok) return;
          let from = 0;
          while (from <= norm.length - tok.length) {
            const pos = norm.indexOf(tok, from);
            if (pos === -1) break;
            ranges.push([spans[pos][0], spans[pos + tok.length - 1][1]]);
            from = pos + tok.length;
          }
        });
        if (!ranges.length) return escText(raw);
        ranges.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        const merged = [ranges[0].slice()];
        for (let i = 1; i < ranges.length; i++) {
          const last = merged[merged.length - 1];
          if (ranges[i][0] <= last[1]) {
            last[1] = Math.max(last[1], ranges[i][1]);
          } else {
            merged.push(ranges[i].slice());
          }
        }
        let out = "";
        let cursor = 0;
        merged.forEach(([s, e]) => {
          if (s > cursor) out += escText(raw.slice(cursor, s));
          out += `<mark>${escText(raw.slice(s, e))}</mark>`;
          cursor = e;
        });
        if (cursor < raw.length) out += escText(raw.slice(cursor));
        return out;
      }

      function getSearchIndex() {
        const items = [];
        DATA.khutab.forEach((k) => {
          items.push({
            filterKey: "khutab",
            type: "خطب الجمعة",
            title: k.title,
            date: k.date || "",
            route: `#/khutab/${k.id}`,
            thumb: k.thumb || "",
            fallbackThumb: k.fallbackThumb || demoArt(k.seed || 1, "arch")
          });
        });
        DATA.books.forEach((b) => {
          items.push({
            filterKey: "books",
            type: "الكتب",
            title: b.title,
            date: "",
            route: `#/books/${b.id}`,
            thumb: b.thumb || "",
            fallbackThumb: b.fallbackThumb || demoArt(b.seed || 1, "book")
          });
        });
        DATA.explanationBooks.forEach((b) => {
          items.push({
            filterKey: "explanations",
            type: "شروحات الكتب",
            title: b.title,
            date: b.date || "",
            route: `#/book-explanations/${b.id}`,
            thumb: b.thumb || "",
            fallbackThumb: b.fallbackThumb || demoArt(b.seed || 1, "book")
          });
          b.videos.forEach((v) => {
            items.push({
              filterKey: "explanations",
              type: "شروحات الكتب",
              title: `${b.title} - ${v.title}`,
              date: v.date || "",
              route: `#/book-explanations/${b.id}/${v.id}`,
              thumb: v.thumb || "",
              fallbackThumb: v.fallbackThumb || demoArt(v.seed || 1, "arch")
            });
          });
        });
        DATA.programs.forEach((p) => {
          items.push({
            filterKey: "programs",
            type: "البرامج",
            title: p.title,
            date: p.date || "",
            route: `#/programs/${p.id}`,
            thumb: p.thumb || "",
            fallbackThumb: p.fallbackThumb || demoArt(p.seed || 1, "arch")
          });
        });
        DATA.questions.forEach((q) => {
          items.push({
            filterKey: "questions",
            type: "الأسئلة",
            title: q.title,
            date: q.date || "",
            route: `#/questions/${q.id}`,
            thumb: q.thumb || "",
            fallbackThumb: q.fallbackThumb || demoArt(q.seed || 1, "arch")
          });
        });
        DATA.selectionPlaylists.forEach((pl) => {
          items.push({
            filterKey: "selections",
            type: "مختارات",
            title: pl.title,
            date: "",
            route: `#/selections/${pl.id}`,
            thumb: pl.realCover || pl.cover || pl.thumb || "",
            fallbackThumb: pl.fallbackThumb || demoArt(pl.seed || 1, "book")
          });
          getPlaylistVideosForRender(pl.id).forEach((v) => {
            items.push({
              filterKey: "selections",
              type: "مختارات",
              title: v.title,
              date: v.date || "",
              route: `#/selections/${v.playlistId}/${v.id}`,
              thumb: v.thumbnail || v.thumb || "",
              fallbackThumb: v.fallbackThumb || demoArt(v.seed || 1, "arch")
            });
          });
        });
        DATA.articles.forEach((a) => {
          items.push({
            filterKey: "blog",
            type: "المقالات",
            title: a.title,
            date: a.date || "",
            route: `#/blog/${a.id}`,
            thumb: a.thumb || "",
            fallbackThumb: a.fallbackThumb || demoArt(a.seed || 801, "arch")
          });
        });
        return items;
      }

      function updateSearchFade() {
        if (!searchResults || !searchResultsWrap) return;
        const canScroll = searchResults.scrollHeight - searchResults.clientHeight > 2;
        const atBottom = searchResults.scrollTop + searchResults.clientHeight >= searchResults.scrollHeight - 2;
        searchResultsWrap.classList.toggle("has-bottom-fade", canScroll && !atBottom);
      }

      function setActiveSearchRow(nextIdx, shouldScroll) {
        if (!searchResults) return;
        const rows = Array.from(searchResults.querySelectorAll("[data-search-row]"));
        if (!rows.length) {
          activeSearchRowIdx = -1;
          if (searchInput) searchInput.removeAttribute("aria-activedescendant");
          return;
        }
        const wrapped = ((nextIdx % rows.length) + rows.length) % rows.length;
        activeSearchRowIdx = wrapped;
        rows.forEach((row, i) => {
          const isAct = i === wrapped;
          row.classList.toggle("is-active", isAct);
          row.setAttribute("aria-selected", isAct ? "true" : "false");
        });
        const activeRow = rows[wrapped];
        if (searchInput && activeRow && activeRow.id) {
          searchInput.setAttribute("aria-activedescendant", activeRow.id);
        }
        if (shouldScroll && activeRow && activeRow.scrollIntoView) {
          activeRow.scrollIntoView({ block: "nearest" });
        }
      }

      function renderSearchRowHtml(it, tokens, rowIdx, showType) {
        const staggerClass = rowIdx < 6 ? " has-stagger" : "";
        const staggerStyle = rowIdx < 6 ? ` style="animation-delay:${rowIdx * 30}ms"` : "";
        const dateText = it.filterKey !== "books" && it.date ? formatGregorian(it.date) : "";
        const metaParts = [];
        if (showType && it.type) {
          metaParts.push(`<span class="search-type-pill">${escHtml(it.type)}</span>`);
        }
        if (dateText) {
          metaParts.push(`<span>${escHtml(dateText)}</span>`);
        }
        const metaHtml = metaParts.length
          ? `<div class="search-result-meta">${metaParts.join("")}</div>`
          : "";
        const arrowSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>`;
        return `
          <a href="${escHtml(it.route)}" class="search-result-item${staggerClass}"${staggerStyle} role="option" id="search-opt-${rowIdx}" aria-selected="false" data-search-row data-search-link>
            <div class="search-result-thumb">${it.filterKey === "explanations" ? expImg(it.thumb || it.fallbackThumb, it.title, { width: 480, height: 270, small: true, loading: "lazy", fetchpriority: "low", fallback: it.fallbackThumb, useDataSrc: false }) : it.filterKey === "blog" ? blogImg(it.thumb || it.fallbackThumb, it.title, { width: 480, height: 270, small: true, loading: "lazy", fetchpriority: "low", fallback: it.fallbackThumb, useDataSrc: false }) : ytThumbImg(it.thumb || it.fallbackThumb, it.title, { small: true, fallback: it.fallbackThumb, loading: "lazy", fetchpriority: "low", useDataSrc: false })}</div>
            <div class="search-result-body">
              <div class="search-result-title clamp clamp-2">${highlightMatchedTitle(it.title, tokens)}</div>
              ${metaHtml}
            </div>
            <span class="search-result-arrow" aria-hidden="true">${arrowSvg}</span>
          </a>`;
      }

      function renderSearchResults(query) {
        if (!searchResults) return;
        const rawQuery = String(query || "").trim();
        const normQuery = normalizeArabic(rawQuery);
        const tokens = normQuery ? normQuery.split(/\s+/).filter(Boolean) : [];
        const index = getSearchIndex();

        if (searchClearBtn) {
          searchClearBtn.hidden = String(query || "").length === 0;
        }
        activeSearchRowIdx = -1;
        if (searchInput) searchInput.removeAttribute("aria-activedescendant");

        if (!tokens.length && activeSearchFilter === "all") {
          const suggested = [];
          SEARCH_GROUPS.forEach((grp) => {
            const grpItems = index.filter((it) => it.filterKey === grp.key);
            if (grpItems.length) {
              suggested.push(grpItems[Math.floor(Math.random() * grpItems.length)]);
            }
          });
          for (let i = suggested.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = suggested[i];
            suggested[i] = suggested[j];
            suggested[j] = tmp;
          }
          searchResults.innerHTML = `
            
            <div class="search-listbox" role="listbox" aria-label="محتوى عشوائي من جميع الأقسام">
              ${suggested.map((it, idx) => renderSearchRowHtml(it, [], idx, true)).join("")}
            </div>`;
        } else {
          const scoped = activeSearchFilter === "all"
            ? index
            : index.filter((it) => it.filterKey === activeSearchFilter);

          let matchedItems;
          if (tokens.length) {
            const ranked = [];
            scoped.forEach((it) => {
              const normTitle = normalizeArabic(it.title);
              if (!tokens.every((tok) => normTitle.includes(tok))) return;
              const firstPos = normTitle.indexOf(tokens[0]);
              ranked.push({
                item: it,
                starts: firstPos === 0 ? 0 : 1,
                pos: firstPos
              });
            });
            ranked.sort((a, b) => (
              a.starts - b.starts
              || a.pos - b.pos
              || String(b.item.date || "").localeCompare(String(a.item.date || ""))
            ));
            matchedItems = ranked.map((r) => r.item);
          } else {
            matchedItems = scoped.slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
          }

          const totalMatches = matchedItems.length;
          const countLabel = totalMatches === 0
            ? `${arNumberFormat.format(0)} نتائج`
            : formatArabicCount(totalMatches, { one: "نتيجة واحدة", two: "نتيجتان", few: "نتائج", many: "نتيجة" });

          if (!totalMatches) {
            const emptyIcon = `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/><path d="M8.5 8.5l5 5M13.5 8.5l-5 5"/></svg>`;
            const headingMsg = rawQuery
              ? `لا توجد نتائج مطابقة لـ «${escHtml(rawQuery)}»`
              : "لا توجد نتائج مطابقة في هذا القسم";
            searchResults.innerHTML = `
              
              <div class="search-empty">
                <span class="search-empty-icon" aria-hidden="true">${emptyIcon}</span>
                <p class="search-empty-title">${headingMsg}</p>
                <p class="search-empty-sub">جرّب كلمات أخرى أو اختر قسمًا مختلفًا</p>
              </div>`;
          } else {
            let rowCounter = 0;
            const groupsHtml = SEARCH_GROUPS.map((grp) => {
              const groupItems = matchedItems.filter((it) => it.filterKey === grp.key);
              if (!groupItems.length) return "";
              const visibleItems = groupItems.slice(0, 5);
              const headingHtml = `
                <div class="search-group-heading">
                  <span class="search-group-icon" aria-hidden="true">${grp.icon}</span>
                  <h3 class="search-group-title">${escHtml(grp.type)}</h3>
                </div>`;
              const rowsHtml = visibleItems.map((it) => renderSearchRowHtml(it, tokens, rowCounter++)).join("");
              const moreHtml = groupItems.length > 5
                ? `<a href="${escHtml(grp.listRoute)}" class="search-group-more" data-search-link>عرض كل النتائج في ${escHtml(grp.type)}</a>`
                : "";
              return `
                ${headingHtml}
                ${rowsHtml}
                ${moreHtml}`;
            }).join("");

            searchResults.innerHTML = `
              
              <div class="search-listbox" role="listbox" aria-label="نتائج البحث">
                ${groupsHtml}
              </div>`;
          }
        }

        bindImageFallbacks(searchResults);
        searchResults.querySelectorAll("[data-search-link]").forEach((link) => {
          link.addEventListener("click", () => closeSearch(false));
        });
        searchResults.scrollTop = 0;
        requestAnimationFrame(updateSearchFade);
      }

      function openSearch() {
        if (isSearchOpen || !searchDialog) return;
        closeDrawer(false);
        isSearchOpen = true;
        searchDialog.classList.add("open");
        if (searchBackdrop) searchBackdrop.classList.add("open");
        searchDialog.removeAttribute("inert");
        if (searchToggleBtn) searchToggleBtn.setAttribute("aria-expanded", "true");
        document.body.classList.add("drawer-open");
        renderSearchResults(searchInput ? searchInput.value : "");
        if (searchInput) {
          setTimeout(() => searchInput.focus(), 20);
        }
      }

      function closeSearch(returnFocus = true) {
        if (!isSearchOpen || !searchDialog) return;
        isSearchOpen = false;
        if (searchDebounceTimer) {
          clearTimeout(searchDebounceTimer);
          searchDebounceTimer = null;
        }
        searchDialog.classList.remove("open");
        if (searchBackdrop) searchBackdrop.classList.remove("open");
        searchDialog.setAttribute("inert", "");
        if (searchToggleBtn) searchToggleBtn.setAttribute("aria-expanded", "false");
        document.body.classList.remove("drawer-open");
        if (returnFocus && searchToggleBtn) searchToggleBtn.focus();
      }

      function getSearchFocusableElements() {
        if (!searchDialog) return [];
        const candidates = searchDialog.querySelectorAll(
          'input, button, a[href], [tabindex]:not([tabindex="-1"])'
        );
        return Array.from(candidates).filter((el) => (
          !el.hidden && !el.disabled && el.offsetParent !== null
        ));
      }

      let searchInitialized = false;
      function onEarlySearchClick() {
        if (searchInitialized) return;
        initSearch();
        openSearch();
      }

      function initSearch() {
        if (searchInitialized) return;
        searchInitialized = true;
        if (searchToggleBtn) {
          searchToggleBtn.removeEventListener("click", onEarlySearchClick);
        }
        document.documentElement.removeAttribute("data-theme");
        if (searchToggleBtn) {
          searchToggleBtn.innerHTML = ICONS.search;
          searchToggleBtn.addEventListener("click", () => {
            if (isSearchOpen) {
              closeSearch(true);
            } else {
              openSearch();
            }
          });
        }
        const inputIcon = document.getElementById("search-input-icon");
        if (inputIcon) inputIcon.innerHTML = ICONS.search;
        if (searchCloseBtn) searchCloseBtn.addEventListener("click", () => closeSearch(true));
        if (searchBackdrop) searchBackdrop.addEventListener("click", () => closeSearch(true));
        if (searchClearBtn && searchInput) {
          searchClearBtn.addEventListener("click", () => {
            searchInput.value = "";
            if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
            renderSearchResults("");
            searchInput.focus();
          });
        }
        if (searchChipsWrap) {
          searchChipsWrap.querySelectorAll("[data-search-filter]").forEach((chip) => {
            chip.addEventListener("click", () => {
              activeSearchFilter = chip.getAttribute("data-search-filter") || "all";
              searchChipsWrap.querySelectorAll("[data-search-filter]").forEach((btn) => {
                const isAct = btn === chip;
                btn.classList.toggle("is-active", isAct);
                btn.setAttribute("aria-pressed", isAct ? "true" : "false");
              });
              if (searchDebounceTimer) {
                clearTimeout(searchDebounceTimer);
                searchDebounceTimer = null;
              }
              renderSearchResults(searchInput ? searchInput.value : "");
            });
          });
        }
        if (searchInput) {
          searchInput.addEventListener("input", () => {
            if (searchClearBtn) searchClearBtn.hidden = searchInput.value.length === 0;
            if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
            searchDebounceTimer = setTimeout(() => {
              renderSearchResults(searchInput.value);
            }, 150);
          });
        }
        if (searchResults) {
          searchResults.addEventListener("scroll", updateSearchFade, { passive: true });
        }
        document.addEventListener("keydown", (e) => {
          if (!isSearchOpen) {
            const active = document.activeElement;
            const isEditable = active && (
              active.tagName === "INPUT" ||
              active.tagName === "TEXTAREA" ||
              active.tagName === "SELECT" ||
              active.isContentEditable
            );
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
              e.preventDefault();
              openSearch();
              return;
            }
            if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !isEditable) {
              e.preventDefault();
              openSearch();
            }
            return;
          }

          if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            closeSearch(true);
            return;
          }
          if (e.key === "Escape") {
            e.preventDefault();
            closeSearch(true);
            return;
          }
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveSearchRow(activeSearchRowIdx + 1, true);
            return;
          }
          if (e.key === "ArrowUp") {
            e.preventDefault();
            const rows = searchResults ? searchResults.querySelectorAll("[data-search-row]") : [];
            if (rows.length) {
              setActiveSearchRow(activeSearchRowIdx <= 0 ? rows.length - 1 : activeSearchRowIdx - 1, true);
            }
            return;
          }
          if (e.key === "Enter") {
            const rows = searchResults ? Array.from(searchResults.querySelectorAll("[data-search-row]")) : [];
            const targetRow = activeSearchRowIdx >= 0 ? rows[activeSearchRowIdx] : null;
            if (targetRow && (document.activeElement === searchInput || document.activeElement === targetRow)) {
              e.preventDefault();
              const href = targetRow.getAttribute("href");
              closeSearch(false);
              if (href) location.hash = href;
              return;
            }
            if (document.activeElement === searchInput && rows.length) {
              e.preventDefault();
              const href = rows[0].getAttribute("href");
              closeSearch(false);
              if (href) location.hash = href;
              return;
            }
          }
          if (e.key === "Tab") {
            const focusables = getSearchFocusableElements();
            if (!focusables.length) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            const currentIdx = focusables.indexOf(document.activeElement);
            if (e.shiftKey) {
              if (currentIdx <= 0) {
                e.preventDefault();
                last.focus();
              }
            } else if (currentIdx === -1 || currentIdx >= focusables.length - 1) {
              e.preventDefault();
              first.focus();
            }
          }
        });
      }

      /* Toast */
      let toastTimer = null;
      function showToast(msg) {
        const toast = document.getElementById("toast");
        if (!toast) return;
        toast.textContent = msg || "تم نسخ الرابط";
        toast.classList.add("show");
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toast.classList.remove("show");
        }, 2200);
      }

      /* Share */
      function copyDirectUrl(url) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(() => {
            showToast("تم نسخ الرابط");
          }).catch(() => {
            fallbackCopy(url);
          });
        } else {
          fallbackCopy(url);
        }
      }
      function copyUrl(detailRoute) {
        const url = location.origin + location.pathname + detailRoute;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(() => {
            showToast("تم نسخ الرابط");
          }).catch(() => {
            fallbackCopy(url);
          });
        } else {
          fallbackCopy(url);
        }
      }

      function fallbackCopy(text) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          showToast("تم نسخ الرابط");
        } catch {
          // ignore
        }
        document.body.removeChild(ta);
      }

      /* Brand, Nav, Topbar & Drawer */
      function getBrandHTML() {
        if (CONFIG.images.logo) {
          return `<img src="${LAZY_IMG_PX}" data-src="${escHtml(CONFIG.images.logo)}" alt="${escHtml(CONFIG.siteTitle)}" width="95" height="95" decoding="async" data-ph-kind="brand">`;
        }
        return `${BRAND_EMBLEM_SVG}<span>${escHtml(CONFIG.siteTitle)}</span>`;
      }

      function renderBrands() {
        const logoImgHtml = `<img src="/assets/aistudio/opt/image_7a55f9d8-190.webp" alt="${escHtml(CONFIG.siteTitle)}" width="95" height="95" loading="eager" decoding="async" data-ph-kind="brand">`;
        const navBrand = document.getElementById("nav-brand");
        const drawerBrand = document.getElementById("drawer-brand");
        if (navBrand && !navBrand.querySelector("img")) navBrand.innerHTML = logoImgHtml;
        if (drawerBrand && !drawerBrand.querySelector("img")) drawerBrand.innerHTML = logoImgHtml;
        bindImageFallbacks(document);
      }

      function renderNavLinks() {
        const desktopNav = document.getElementById("desktop-nav");
        const drawerNav = document.getElementById("drawer-nav");
        if (desktopNav && !desktopNav.querySelector("[data-nav-path]")) {
          desktopNav.innerHTML = NAV_ITEMS.map((item) =>
            `<a href="#${item.path}" class="nav-link" data-nav-path="${item.path}"><span class="nav-link-label">${escHtml(item.label)}</span></a>`
          ).join("");
        }
        if (drawerNav && !drawerNav.querySelector("[data-nav-path]")) {
          drawerNav.innerHTML = NAV_ITEMS.map((item) =>
            `<a href="#${item.path}" class="drawer-link" data-nav-path="${item.path}">${escHtml(item.label)}</a>`
          ).join("");
        }
      }

      function updateActiveNav(currentPath) {
        const normalizedPath = currentPath === "/articles" || currentPath.startsWith("/articles/") ? "/blog" : currentPath;
        const matchPath = NAV_ITEMS.find((item) =>
          item.path === "/" ? normalizedPath === "/" : (normalizedPath === item.path || normalizedPath.startsWith(item.path + "/"))
        )?.path || "/";
        document.querySelectorAll("[data-nav-path]").forEach((a) => {
          const isMatch = a.getAttribute("data-nav-path") === matchPath;
          if (isMatch) {
            a.setAttribute("aria-current", "page");
          } else {
            a.removeAttribute("aria-current");
          }
        });
      }

      const drawerPanel = document.getElementById("mobile-drawer");
      const drawerBackdrop = document.getElementById("drawer-backdrop");
      const openBtn = document.getElementById("menu-open");
      const closeBtn = document.getElementById("menu-close");
      let isDrawerOpen = false;

      function openDrawer() {
        if (isDrawerOpen) return;
        isDrawerOpen = true;
        drawerPanel.classList.add("open");
        drawerBackdrop.classList.add("open");
        drawerPanel.removeAttribute("inert");
        openBtn.setAttribute("aria-expanded", "true");
        document.body.classList.add("drawer-open");
        closeBtn.focus();
      }

      function closeDrawer(restoreFocus) {
        if (!isDrawerOpen) return;
        isDrawerOpen = false;
        drawerPanel.classList.remove("open");
        drawerBackdrop.classList.remove("open");
        drawerPanel.setAttribute("inert", "");
        openBtn.setAttribute("aria-expanded", "false");
        document.body.classList.remove("drawer-open");
        if (restoreFocus) openBtn.focus();
      }

      let drawerInitialized = false;
      function onEarlyDrawerClick() {
        if (drawerInitialized) return;
        initDrawer();
        openDrawer();
      }

      function initDrawer() {
        if (drawerInitialized) return;
        drawerInitialized = true;
        if (openBtn) {
          openBtn.removeEventListener("click", onEarlyDrawerClick);
          openBtn.addEventListener("click", openDrawer);
        }
        closeBtn.addEventListener("click", () => closeDrawer(true));
        drawerBackdrop.addEventListener("click", () => closeDrawer(true));
        drawerPanel.addEventListener("click", (e) => {
          if (e.target.closest("a.drawer-link")) {
            closeDrawer(false);
          }
        });
        document.addEventListener("keydown", (e) => {
          if (!isDrawerOpen) return;
          if (e.key === "Escape") {
            closeDrawer(true);
            return;
          }
          if (e.key === "Tab") {
            const focusables = drawerPanel.querySelectorAll("button, a[href], [tabindex]:not([tabindex='-1'])");
            if (!focusables.length) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        });
      }

      /* Sticky nav shadow & Scroll-to-top ring */
      let scrollControlsInitialized = false;
      let scrollMax = 1;
      let updateScrollControls = null;
      let scrollMaxRaf = null;
      function refreshScrollMax() {
        scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        if (typeof updateScrollControls === "function") updateScrollControls();
      }
      function scheduleRefreshScrollMax() {
        if (scrollMaxRaf) return;
        scrollMaxRaf = requestAnimationFrame(() => {
          scrollMaxRaf = null;
          refreshScrollMax();
        });
      }
      function scrollPageToTop() {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      }
      function onEarlyScrollTopClick() {
        if (scrollControlsInitialized) return;
        initScrollControls();
        refreshScrollMax();
        scrollPageToTop();
      }
      function onEarlyScroll() {
        if (scrollControlsInitialized) return;
        initScrollControls();
        refreshScrollMax();
      }

      function initScrollControls() {
        if (scrollControlsInitialized) return;
        scrollControlsInitialized = true;
        window.removeEventListener("scroll", onEarlyScroll);
        const navbar = document.getElementById("navbar");
        const navbarSticky = navbar ? navbar.parentElement : null;
        const topBtn = document.getElementById("scroll-top-btn");
        if (topBtn) {
          topBtn.removeEventListener("click", onEarlyScrollTopClick);
        }
        const ring = document.getElementById("scroll-ring-fg");
        const radius = 21;
        const circumference = 2 * Math.PI * radius;
        if (ring) {
          ring.style.strokeDasharray = String(circumference);
          ring.style.strokeDashoffset = String(circumference);
        }

        function updateOnScroll() {
          const y = window.scrollY;
          if (navbar) navbar.classList.toggle("scrolled", y > 8);
          if (navbarSticky) navbarSticky.classList.toggle("scrolled", y > 8);
          if (topBtn) topBtn.classList.toggle("visible", y >= 300);
          if (ring) {
            const progress = Math.min(1, Math.max(0, y / scrollMax));
            ring.style.strokeDashoffset = String(circumference * (1 - progress));
          }
        }
        updateScrollControls = updateOnScroll;

        let ticking = false;
        window.addEventListener("scroll", () => {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(() => {
            updateOnScroll();
            ticking = false;
          });
        }, { passive: true });
        window.addEventListener("resize", scheduleRefreshScrollMax, { passive: true });

        if (topBtn) {
          topBtn.addEventListener("click", scrollPageToTop);
        }
      }

      /* Shared HTML Components */
      function renderSectionDivider(extraClass) {
        return `
          <div class="section-divider ${extraClass || ""}" aria-hidden="true">
            <span class="section-divider-line"></span>
            <span class="section-divider-ornament">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3.5L14.5 9.5L20.5 12L14.5 14.5L12 20.5L9.5 14.5L3.5 12L9.5 9.5Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/>
                <circle cx="12" cy="12" r="2" fill="currentColor"/>
              </svg>
            </span>
            <span class="section-divider-line"></span>
          </div>`;
      }

      function renderSectionHeader(eyebrow, title, alignStart) {
        return `
          <div class="section-header ${alignStart ? "align-start" : ""}">
            ${eyebrow ? `<span class="section-eyebrow">${escHtml(eyebrow)}</span>` : ""}
            <h2 class="section-title">${escHtml(title)}</h2>
            ${renderSectionDivider()}
          </div>`;
      }

      function renderBreadcrumb(items) {
        if (!Array.isArray(items) || !items.length) return "";
        const listHtml = items.map((item, idx) => {
          const isFirst = idx === 0;
          const isLast = idx === items.length - 1;
          const sepHtml = isFirst ? "" : `<span class="breadcrumb-sep" aria-hidden="true">${ICONS.chevronStart}</span>`;
          if (isLast) {
            return `<li aria-current="page">${sepHtml}<span class="breadcrumb-current"><span class="breadcrumb-label">${escHtml(item.label)}</span></span></li>`;
          }
          const homeIconHtml = isFirst ? `<span class="breadcrumb-home-icon" aria-hidden="true">${ICONS.home}</span>` : "";
          return `<li>${sepHtml}<a href="${escHtml(item.route || "#/")}" class="breadcrumb-link">${homeIconHtml}<span class="breadcrumb-label">${escHtml(item.label)}</span></a></li>`;
        }).join("");
        return `<nav class="breadcrumb" aria-label="مسار التنقل"><ol>${listHtml}</ol></nav>`;
      }

      function renderBreadcrumbBand(items) {
        if (!Array.isArray(items) || !items.length) return "";
        return `
            <div class="breadcrumb-band has-pattern">
              <div class="container">
                ${renderBreadcrumb(items)}
              </div>
            </div>`;
      }

      function renderInnerHero(title, desc, breadcrumbs, titleImg, titleImgOpts) {
        const ti = titleImgOpts || {};
        const srcsetAttr = ti.srcset ? ` srcset="${escHtml(ti.srcset)}"` : "";
        const sizesAttr = ti.sizes ? ` sizes="${escHtml(ti.sizes)}"` : "";
        const loadingAttr = ti.loading ? ` loading="${escHtml(ti.loading)}"` : "";
        const coverFbAttr = ti.coverFallback ? ` data-cover-img="1"` : "";
        const headingInner = titleImg
          ? `<img class="inner-hero-title-img" src="${escHtml(titleImg)}"${srcsetAttr}${sizesAttr} width="1000" height="250" alt="${escHtml(title)}"${loadingAttr} decoding="async"${coverFbAttr}>`
          : escText(title);
        return `
          <section class="inner-hero has-pattern">
            <div class="container">
              <h1>${headingInner}</h1>
              ${desc ? `<div class="inner-hero-desc-wrap"><p class="inner-hero-desc clamp clamp-2">${escText(desc)}</p></div>` : ""}
              ${renderBreadcrumb(breadcrumbs)}
            </div>
          </section>`;
      }

      function renderCard(opts) {
        const {
          route,
          thumb,
          fallbackThumb,
          title,
          date,
          durationSec,
          collectionIndex,
          kind = "image",
          isBook = false,
          mode = "meta", // "meta" | "more"
          moreLabel = "المزيد",
          compact = false,
          extraAttr = "",
          revealIndex = 0,
          loading = "lazy",
          fetchpriority
        } = opts;
        const delay = Math.min(revealIndex, 5) * 80;
        const mediaClass = isBook ? "card-media book-rect" : "card-media r-arch";
        const resolvedFallback = fallbackThumb || demoArt(1, isBook ? "book" : "arch");
        const badgeParts = !isBook && date ? formatDateBadgeParts(date) : null;
        const badgeHtml = badgeParts
          ? `<div class="card-date-badge" aria-hidden="true">
              <span class="card-date-day">${escHtml(badgeParts.day)}</span>
              <span class="card-date-my">${escHtml(badgeParts.monthYear)}</span>
            </div>`
          : "";
        const playGlyphHtml = kind === "play"
          ? `<span class="card-play-glyph" aria-hidden="true">${ICONS.playSolid}</span>`
          : "";

        const resolvedDurationSec = !isBook
          ? resolveDurationSec({ durationSec }, collectionIndex !== undefined ? collectionIndex : revealIndex)
          : 0;
        const durationText = resolvedDurationSec > 0 ? formatDuration(resolvedDurationSec) : "";
        const durationHtml = durationText
          ? `<span class="meta-text duration-with-icon" aria-label="${escHtml(`مدة الفيديو: ${durationText}`)}"><span class="clock-icon" aria-hidden="true">${ICONS.clock}</span><span class="duration-text">${escHtml(durationText)}</span></span>`
          : "";

        const moreBtnClass = compact ? "btn btn-gold" : "btn btn-outline";
        const bodyBottom = mode === "more"
          ? `<div class="card-more-wrap"><span class="${moreBtnClass}"><span class="btn__label">${escHtml(moreLabel)}</span></span></div>`
          : `<div class="card-meta-row">
              ${durationHtml}
              <button type="button" class="share-btn" data-share-route="${escHtml(route)}" aria-label="مشاركة">${ICONS.share}</button>
            </div>`;

        const cardClass = ["card", isBook ? "card-book" : "", compact ? "compact-card" : "", "reveal"].filter(Boolean).join(" ");
        return `
          <article class="${cardClass}" style="transition-delay:${delay}ms" data-card-route="${escHtml(route)}" ${extraAttr}>
            <div class="${mediaClass}">
              ${ytThumbImg(thumb || resolvedFallback, title, { small: Boolean(compact || opts.small), fallback: resolvedFallback, loading, fetchpriority })}
              ${playGlyphHtml}
              <div class="card-hover-overlay" aria-hidden="true">
                <span class="card-hover-circle">${ICONS.arrowLeft}</span>
              </div>
            </div>
            ${badgeHtml}
            <div class="card-body">
              <h3 class="card-title clamp clamp-2"><a href="${escHtml(route)}">${escText(title)}</a></h3>
              ${bodyBottom}
            </div>
          </article>`;
      }

      function renderPosterCard(item, index, opts) {
        const route = item.route || "#/";
        const fallback = item.fallbackThumb || demoArt(501 + index, "arch");
        const delay = Math.min(index, 5) * 80;
        const badgeParts = item.date ? formatDateBadgeParts(item.date) : null;
        const dateText = badgeParts ? `${badgeParts.day} ${badgeParts.monthYear}` : "";
        const durationSec = resolveDurationSec(item, index);
        const durationText = durationSec > 0 ? formatDuration(durationSec) : "";
        const isListPage = Boolean(opts && opts.isListPage);
        const loading = isListPage && index === 0 ? "eager" : "lazy";
        const fetchpriority = isListPage && index === 0 ? "high" : "low";

        const posterImgHtml = ytThumbImg(item.thumb || fallback, item.title, {
          fallback,
          className: "media-cover",
          width: 480,
          height: 270,
          loading,
          fetchpriority
        });

        return `
          <a href="${escHtml(route)}" class="poster-card reveal" style="transition-delay:${delay}ms">
            <div class="poster-card-media media-cover-wrap">
              ${posterImgHtml}
            </div>
            <div class="poster-card-scrim" aria-hidden="true"></div>
            <span class="poster-card-play" aria-hidden="true">${ICONS.playSolid}</span>
            ${dateText ? `<span class="poster-card-date">${escHtml(dateText)}</span>` : ""}
            <div class="poster-card-content">
              <h3 class="poster-card-title clamp clamp-2">${escText(item.title)}</h3>
              ${durationText ? `<div class="poster-card-duration" aria-label="${escHtml(`مدة الفيديو: ${durationText}`)}"><span class="clock-icon" aria-hidden="true">${ICONS.clock}</span><span>${escHtml(durationText)}</span></div>` : ""}
            </div>
          </a>`;
      }

      function renderSeriesCard(book, index) {
        const delay = Math.min(index, 3) * 80;
        const route = book.route || `#/book-explanations/${book.id}`;
        const fallback = book.fallbackThumb || demoArt(book.seed || (301 + index), "book");
        const safeLocal = (u) => typeof normalizeLocalImg === "function" ? normalizeLocalImg(u) : (typeof u === "string" && u && !/^(?:data:|blob:|https?:\/\/|\/\/|\/)/i.test(u) ? "/" + u : u);
        const lessonCount = Array.isArray(book.videos) ? book.videos.length : 0;
        const showcaseMeta = (typeof EXP_SHOWCASE_ITEMS !== "undefined" && Array.isArray(EXP_SHOWCASE_ITEMS))
          ? EXP_SHOWCASE_ITEMS.find((entry) => !entry.placeholder && entry.bookIndex === index)
          : null;
        const cardTitle = (showcaseMeta && showcaseMeta.title) || book.title;
        const lessonLabel = book.badge
          ? book.badge
          : (lessonCount > 0
            ? formatArabicCount(lessonCount, { one: "درس واحد", two: "درسان", few: "دروس", many: "درسًا" })
            : "");
        const fit = (showcaseMeta && (showcaseMeta.fit === "vertical" || showcaseMeta.fit === "landscape"))
          ? showcaseMeta.fit
          : (book.fit === "vertical" || book.fit === "landscape" ? book.fit : "landscape");
        const cardThumb = (showcaseMeta && showcaseMeta.thumb) || book.thumb || safeLocal(fallback);
        const seriesLoading = index === 0 ? "eager" : "lazy";
        const seriesFp = index === 0 ? "high" : "low";
        const seriesImgHtml = expImg(cardThumb, cardTitle, {
          className: `exp-cf-img exp-cf-img--${fit} media-cover`,
          width: 480,
          height: 270,
          small: true,
          loading: seriesLoading,
          fetchpriority: seriesFp,
          fallback
        });

        return `
          <div class="series-card-slot series-card-slot--exp reveal" style="transition-delay:${delay}ms">
            <a href="${escHtml(route)}" class="exp-grid-card" aria-label="${escHtml(cardTitle)}${lessonLabel ? " — " + escHtml(lessonLabel) : ""}">
              <div class="exp-cf-card-inner exp-grid-card-inner">
                <div class="exp-cf-media">
                  ${seriesImgHtml}
                </div>
                <div class="exp-cf-body">
                  <h3 class="exp-cf-title">${escText(cardTitle)}</h3>
                  <div class="exp-cf-footer">
                    ${lessonLabel ? `<span class="exp-cf-badge">${escHtml(lessonLabel)}</span>` : ""}
                    <span class="exp-cf-cta">ابدأ السلسلة <span aria-hidden="true">${ICONS.chevronStart}</span></span>
                  </div>
                </div>
              </div>
              <span class="exp-cf-shadow" aria-hidden="true"></span>
            </a>
          </div>`;
      }

      function renderQaBubbleCard(item, index, opts) {
        const delay = Math.min(index, 5) * 80;
        const route = `#/questions/${item.id}`;
        const fallback = item.fallbackThumb || demoArt(item.seed || (601 + index), "arch");
        const dateText = item.date ? formatGregorian(item.date) : "";
        const durationSec = resolveDurationSec(item, index);
        const durationText = durationSec > 0 ? formatDuration(durationSec) : "";
        const isListPage = Boolean(opts && opts.isListPage);
        const loading = isListPage && index === 0 ? "eager" : "lazy";
        const fetchpriority = isListPage && index === 0 ? "high" : "low";

        return `
          <a href="${escHtml(route)}" class="qa-bubble reveal" style="transition-delay:${delay}ms">
            <div class="qa-bubble-bg" aria-hidden="true">
              <span class="qa-bubble-qmark">؟</span>
            </div>
            <span class="qa-bubble-tail" aria-hidden="true"></span>
            <div class="qa-bubble-top">
              <div class="qa-bubble-avatar-wrap">
                <div class="qa-bubble-avatar">
                  ${ytThumbImg(item.thumb || fallback, item.title, { small: true, fallback, loading, fetchpriority })}
                </div>
                <span class="qa-bubble-play" aria-hidden="true">${ICONS.playSolid}</span>
              </div>
              ${dateText ? `<span class="qa-bubble-date">${escHtml(dateText)}</span>` : ""}
            </div>
            <h3 class="qa-bubble-title clamp clamp-3">${escText(item.title)}</h3>
            <div class="qa-bubble-bottom">
              <span class="qa-bubble-cta">
                <span class="qa-bubble-cta-icon" aria-hidden="true">${ICONS.playSolid}</span>
                <span>شاهد الإجابة</span>
              </span>
              ${durationText ? `<span class="qa-bubble-duration" aria-label="${escHtml(`مدة الفيديو: ${durationText}`)}"><span class="clock-icon" aria-hidden="true">${ICONS.clock}</span><span>${escHtml(durationText)}</span></span>` : ""}
            </div>
          </a>`;
      }

      function renderPickCard(item, index, opts) {
        const delay = Math.min(index, 5) * 80;
        const route = `#/selections/${item.id}`;
        const fallback = item.fallbackThumb || demoArt(item.seed || (701 + index), "arch");
        const durationSec = resolveDurationSec(item, index);
        const durationText = durationSec > 0 ? formatDuration(durationSec) : "";
        const isListPage = Boolean(opts && opts.isListPage);
        const loading = isListPage && index === 0 ? "eager" : "lazy";
        const fetchpriority = isListPage && index === 0 ? "high" : "low";

        return `
          <a href="${escHtml(route)}" class="pick-card reveal" style="transition-delay:${delay}ms">
            <div class="pick-card-media">
              <div class="pick-card-media-frame media-cover-wrap">
                ${ytThumbImg(item.thumb || fallback, item.title, { small: true, fallback, className: "media-cover", width: 480, height: 270, loading, fetchpriority })}
              </div>
              <span class="pick-card-play" aria-hidden="true">${ICONS.playSolid}</span>
              ${durationText ? `<span class="pick-card-duration" aria-label="${escHtml(`مدة الفيديو: ${durationText}`)}"><span class="clock-icon" aria-hidden="true">${ICONS.clock}</span><span>${escHtml(durationText)}</span></span>` : ""}
            </div>
            <div class="pick-card-body">
              <h3 class="pick-card-title clamp clamp-2">${escText(item.title)}</h3>
            </div>
          </a>`;
      }

      function renderBookCoverSvg(index) {
        const idx = Math.max(0, Math.floor(Number(index) || 0));
        const isTeal = idx % 2 === 0;
        const cTop = isTeal ? "#2B5F52" : "#5A3A25";
        const cBottom = isTeal ? "#1F4A3F" : "#3E2A1E";
        const deg = idx * 7;
        const variant = idx % 3;
        const cx = 300;
        const cy = 190;

        const starPoints = (outerR, innerR) => {
          const pts = [];
          for (let i = 0; i < 16; i++) {
            const angle = (i * Math.PI) / 8 - Math.PI / 2;
            const r = i % 2 === 0 ? outerR : innerR;
            pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
          }
          return pts.join(" ");
        };

        let medallionOuter = "";
        if (variant === 0) {
          medallionOuter =
            `<rect x="${cx - 64}" y="${cy - 64}" width="128" height="128" fill="#B8873B" fill-opacity="0.14" stroke="#B8873B" stroke-width="2.5"/>`
            + `<rect x="${cx - 64}" y="${cy - 64}" width="128" height="128" fill="#B8873B" fill-opacity="0.14" stroke="#B8873B" stroke-width="2.5" transform="rotate(45 ${cx} ${cy})"/>`
            + `<polygon points="${starPoints(66, 28)}" fill="none" stroke="#C9A57B" stroke-width="1.5"/>`;
        } else if (variant === 1) {
          const oct1 = [];
          const oct2 = [];
          for (let i = 0; i < 8; i++) {
            const a1 = (i * Math.PI) / 4 + Math.PI / 8;
            const a2 = (i * Math.PI) / 4;
            oct1.push(`${(cx + 90 * Math.cos(a1)).toFixed(1)},${(cy + 90 * Math.sin(a1)).toFixed(1)}`);
            oct2.push(`${(cx + 72 * Math.cos(a2)).toFixed(1)},${(cy + 72 * Math.sin(a2)).toFixed(1)}`);
          }
          medallionOuter =
            `<polygon points="${oct1.join(" ")}" fill="#B8873B" fill-opacity="0.14" stroke="#B8873B" stroke-width="2.5"/>`
            + `<polygon points="${oct2.join(" ")}" fill="none" stroke="#C9A57B" stroke-width="1.5"/>`
            + `<polygon points="${starPoints(60, 26)}" fill="#B8873B" fill-opacity="0.22" stroke="#B8873B" stroke-width="1.5"/>`;
        } else {
          let petalPath = "";
          for (let i = 0; i < 8; i++) {
            const a1 = (i * Math.PI) / 4;
            const aMid = ((i + 0.5) * Math.PI) / 4;
            const a2 = ((i + 1) * Math.PI) / 4;
            const x1 = (cx + 66 * Math.cos(a1)).toFixed(1);
            const y1 = (cy + 66 * Math.sin(a1)).toFixed(1);
            const xm = (cx + 104 * Math.cos(aMid)).toFixed(1);
            const ym = (cy + 104 * Math.sin(aMid)).toFixed(1);
            const x2 = (cx + 66 * Math.cos(a2)).toFixed(1);
            const y2 = (cy + 66 * Math.sin(a2)).toFixed(1);
            petalPath += (i === 0 ? `M${x1} ${y1} ` : "") + `Q${xm} ${ym} ${x2} ${y2} `;
          }
          petalPath += "Z";
          medallionOuter =
            `<path d="${petalPath}" fill="#B8873B" fill-opacity="0.14" stroke="#B8873B" stroke-width="2.5"/>`
            + `<circle cx="${cx}" cy="${cy}" r="66" fill="none" stroke="#C9A57B" stroke-width="1.2"/>`
            + `<polygon points="${starPoints(62, 26)}" fill="#B8873B" fill-opacity="0.22" stroke="#B8873B" stroke-width="1.5"/>`;
        }

        const medallion =
          `<g transform="rotate(${deg} ${cx} ${cy})">`
          + medallionOuter
          + `<circle cx="${cx}" cy="${cy}" r="30" fill="${cBottom}" fill-opacity="0.7" stroke="#B8873B" stroke-width="2"/>`
          + `<circle cx="${cx}" cy="${cy}" r="18" fill="none" stroke="#C9A57B" stroke-width="1"/>`
          + `<circle cx="${cx}" cy="${cy}" r="6" fill="#B8873B"/>`
          + `</g>`;

        const labelPlate =
          `<rect x="120" y="345" width="360" height="110" rx="12" fill="#F3E7D3" fill-opacity="0.9" stroke="#B8873B" stroke-width="2.5"/>`
          + `<rect x="128" y="353" width="344" height="94" rx="8" fill="none" stroke="#B8873B" stroke-opacity="0.45" stroke-width="1"/>`;

        const bottomSilhouette =
          `<g fill="#C9A57B" fill-opacity="0.35">`
          + `<rect x="142" y="590" width="20" height="146"/>`
          + `<rect x="136" y="612" width="32" height="7" rx="2"/>`
          + `<polygon points="139,590 152,552 165,590"/>`
          + `<rect x="438" y="590" width="20" height="146"/>`
          + `<rect x="432" y="612" width="32" height="7" rx="2"/>`
          + `<polygon points="435,590 448,552 461,590"/>`
          + `<rect x="182" y="684" width="236" height="52"/>`
          + `<path d="M214 684 C214 628, 254 594, 300 578 C346 594, 386 628, 386 684 Z"/>`
          + `<rect x="120" y="726" width="360" height="10" rx="2"/>`
          + `</g>`
          + `<line x1="300" y1="578" x2="300" y2="554" stroke="#B8873B" stroke-width="2.5"/>`
          + `<path d="M310 524 A15 15 0 1 0 310 552 A18 18 0 0 1 310 524 Z" fill="#B8873B"/>`;

        return `<svg class="book3d-cover-svg" viewBox="0 0 600 800" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">`
          + `<defs>`
          + `<linearGradient id="book-bg-${idx}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${cTop}"/><stop offset="100%" stop-color="${cBottom}"/></linearGradient>`
          + `<pattern id="book-pat-${idx}" width="80" height="80" patternUnits="userSpaceOnUse">`
          + `<g fill="none" stroke="#C9A57B" stroke-opacity="0.08" stroke-width="1">`
          + `<path d="M40 4 L50 30 L76 40 L50 50 L40 76 L30 50 L4 40 L30 30 Z"/>`
          + `<circle cx="40" cy="40" r="10"/>`
          + `</g></pattern>`
          + `</defs>`
          + `<rect width="600" height="800" fill="url(#book-bg-${idx})"/>`
          + `<rect width="600" height="800" fill="url(#book-pat-${idx})"/>`
          + `<rect x="28" y="28" width="544" height="744" fill="none" stroke="#B8873B" stroke-width="3"/>`
          + `<rect x="40" y="40" width="520" height="720" fill="none" stroke="#B8873B" stroke-width="1"/>`
          + medallion
          + labelPlate
          + bottomSilhouette
          + `</svg>`;
      }

      function renderBookCard(book, index) {
        const delay = Math.min(index, 5) * 80;
        const route = `#/books/${book.id}`;
        const rawCover = CONFIG.images.bookCovers && CONFIG.images.bookCovers[index];
        const coverSrc = rawCover && String(rawCover).trim() ? String(rawCover).trim() : "";
        const stageInnerHtml = coverSrc
          ? coverImg(coverSrc, book.title, {
              className: "book-photo",
              sizes: "(max-width: 640px) 46vw, 240px",
              width: 360,
              height: 360,
              loading: index < 4 ? "eager" : "lazy",
              fetchpriority: index === 0 ? "high" : "",
              bookIndex: index
            })
          : `<div class="book3d">
                <div class="book3d-cover">
                  ${renderBookCoverSvg(index)}
                </div>
              </div>
              <span class="book3d-shadow" aria-hidden="true"></span>`;
        return `
          <article class="book-card reveal" style="transition-delay:${delay}ms" data-card-route="${escHtml(route)}">
            <div class="book-stage">
              ${stageInnerHtml}
            </div>
            <div class="book-card-title-wrap">
              <h2 class="book-card-title clamp clamp-2"><a href="${escHtml(route)}">${escText(book.title)}</a></h2>
            </div>
            <div class="book-card-actions">
              <button type="button" class="share-btn book-share-btn" data-share-route="${escHtml(route)}" aria-label="مشاركة">${ICONS.share}</button>
            </div>
          </article>`;
      }

      const BELAL_DEMO_SCREEN_HTML = `<div class="phone-demo" aria-hidden="true">
        <svg class="phone-demo-emblem" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
          <path d="M29.5 11.5a13.5 13.5 0 1 0 9.5 22.8A11 11 0 1 1 29.5 11.5Z"/>
          <polygon points="34,14 35.3,17.2 38.7,17.5 36.1,19.7 36.9,23 34,21.2 31.1,23 31.9,19.7 29.3,17.5 32.7,17.2"/>
        </svg>
        <div class="phone-demo-bars">
          <span class="phone-demo-bar" style="width:80%"></span>
          <span class="phone-demo-bar" style="width:65%"></span>
          <span class="phone-demo-bar" style="width:75%"></span>
        </div>
        <div class="phone-demo-circles">
          <span></span><span></span><span></span>
        </div>
        <div class="phone-demo-dots">
          <span></span><span></span><span></span><span></span>
        </div>
      </div>`;

      function renderBelalBanner() {
        const iconHtml = CONFIG.images.belalIcon
          ? `<img src="${LAZY_IMG_PX}" data-src="${escHtml(CONFIG.images.belalIcon)}" alt="تطبيق بلال" width="96" height="96" decoding="async" data-ph-kind="belal">`
          : ICONS.crescent;
        const screens = Array.isArray(CONFIG.images.belalScreens) ? CONFIG.images.belalScreens : [];
        const renderScreen = (idx) => {
          const src = screens[idx];
          if (src && String(src).trim()) {
            return `<img src="${LAZY_IMG_PX}" data-src="${escHtml(String(src).trim())}" alt="لقطة شاشة من تطبيق بلال" width="880" height="1912" decoding="async" data-ph-kind="belal-screen">`;
          }
          return BELAL_DEMO_SCREEN_HTML;
        };
        return `
          <section class="belal-section">
            <div class="container">
              <div class="belal-band r-band has-pattern reveal">
                <div class="belal-inner">
                  <div class="belal-copy">
                    <div class="belal-main">
                      <div class="belal-icon-box">${iconHtml}</div>
                      <div>
                        <h2 class="belal-title">حمّل تطبيق بلال</h2>
                        <div class="belal-sub-wrap">
                          <p class="belal-sub clamp clamp-2">${escText(CONFIG.belal.description)}</p>
                        </div>
                      </div>
                    </div>
                    <div class="belal-stores">
                      <a href="${escHtml(CONFIG.belal.appStore)}" target="_blank" rel="noopener" class="btn btn-gold">
                        ${ICONS.apple}
                        <span class="btn__label btn__label--latin" lang="en">App Store</span>
                      </a>
                      <a href="${escHtml(CONFIG.belal.googlePlay)}" target="_blank" rel="noopener" class="btn btn-gold">
                        ${ICONS.playStore}
                        <span class="btn__label btn__label--latin" lang="en">Google Play</span>
                      </a>
                    </div>
                  </div>
                  <div class="belal-phones reveal">
                    <div class="belal-phones-glow" aria-hidden="true"></div>
                    <div class="belal-phone-slot is-back">
                      <div class="phone">
                        <div class="phone-screen">${renderScreen(1)}</div>
                        <span class="phone-notch" aria-hidden="true"></span>
                      </div>
                    </div>
                    <div class="belal-phone-slot is-front">
                      <div class="phone">
                        <div class="phone-screen">${renderScreen(0)}</div>
                        <span class="phone-notch" aria-hidden="true"></span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>`;
      }

      function renderContactSection(eyebrow, heading, useAlt = true, isPageMain = false) {
        const altClass = useAlt ? " section-alt" : "";
        const shellReveal = isPageMain ? "" : " reveal";
        return `
          <section class="section${altClass} section-with-lineart contact-section ornament">
            <div class="container">
              ${renderSectionHeader(eyebrow || "راسلنا", heading || "تواصل معنا")}
              <div class="contact-shell${shellReveal}">
                <div class="contact-info-panel has-pattern has-pattern-2x">
                  <div class="contact-info-circle" aria-hidden="true">${ICONS.envelopeOutline}</div>
                  <h3 class="contact-info-title">يسعدنا تواصلكم</h3>
                  <p class="contact-info-text">أرسل إلينا رسالتك أو سؤالك وسنحرص على الاطلاع عليها والرد عليها بإذن الله.</p>
                  <ul class="contact-info-list">
                    <li><span class="contact-info-check" aria-hidden="true">${ICONS.checkCircle}</span><span>الاستفسار عن الخطب والدروس</span></li>
                    <li><span class="contact-info-check" aria-hidden="true">${ICONS.checkCircle}</span><span>الاقتراحات والملاحظات</span></li>
                  </ul>
                  <svg class="contact-info-crescent" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M74 20a40 40 0 1 0 28 68.5A31 31 0 0 1 74 20Z"/>
                    <polygon points="88 30 91.2 37.5 99 38.4 93 43.8 94.7 51.5 88 47.4 81.3 51.5 83 43.8 77 38.4 84.8 37.5 88 30"/>
                  </svg>
                </div>
                <div class="contact-form-card" data-contact-widget>
                  <div class="contact-form-head">
                    <h3 class="contact-form-title">أرسل رسالتك</h3>
                    <div class="contact-form-bar" aria-hidden="true"></div>
                  </div>
                  <form class="contact-form" novalidate>
                    <div class="form-row-2">
                      <div class="field">
                        <label class="form-label" for="cf-name">الاسم</label>
                        <input class="form-control" id="cf-name" name="name" type="text" autocomplete="name" placeholder="اكتب اسمك" aria-describedby="cf-name-err" required>
                        <p class="field__error" id="cf-name-err" aria-live="polite"></p>
                      </div>
                      <div class="field">
                        <label class="form-label" for="cf-mobile">رقم الهاتف</label>
                        <input class="form-control" id="cf-mobile" name="mobile" type="tel" autocomplete="tel" dir="ltr" placeholder="01xxxxxxxxx" aria-describedby="cf-mobile-err" required>
                        <p class="field__error" id="cf-mobile-err" aria-live="polite"></p>
                      </div>
                    </div>
                    <div class="field">
                      <label class="form-label" for="cf-email">البريد الإلكتروني</label>
                      <input class="form-control" id="cf-email" name="email" type="email" autocomplete="email" dir="ltr" placeholder="example@email.com" aria-describedby="cf-email-err" required>
                      <p class="field__error" id="cf-email-err" aria-live="polite"></p>
                    </div>
                    <div class="field">
                      <label class="form-label" for="cf-message">الرسالة</label>
                      <textarea class="form-control" id="cf-message" name="message" rows="3" placeholder="اكتب رسالتك هنا" aria-describedby="cf-message-err" required></textarea>
                      <p class="field__error" id="cf-message-err" aria-live="polite"></p>
                    </div>
                    <div aria-live="polite" class="contact-live">
                      <button type="submit" class="btn btn--primary contact-submit-btn"><span class="btn__label">إرسال</span></button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            ${MOSQUE_LINEART_SVG}
          </section>`;
      }

      function renderFooter() {
        const footerLogoHtml = CONFIG.images.footerLogo
          ? `<a href="https://digitalbondmena.com/ar" target="_blank" rel="noopener noreferrer" aria-label="Digital Bond"><img src="${LAZY_IMG_PX}" data-src="${escHtml(CONFIG.images.footerLogo)}" alt="Digital Bond" width="1230" height="904" class="footer-dev-logo" decoding="async" onerror="this.remove()"></a>`
          : "";
        const footerDescHtml = CONFIG.footerDescription
          ? `<p class="footer-description">${escHtml(CONFIG.footerDescription)}</p>`
          : "";
        return `
          <footer class="site-footer has-pattern has-pattern-2x">
            <div class="container">
              <div class="footer-grid">
                <div>
                  <div class="footer-brand-wrap">
                    <a href="#/" class="brand"><img src="${LAZY_IMG_PX}" data-src="/assets/aistudio/opt/image_7a55f9d8-96.webp" data-srcset="/assets/aistudio/opt/image_7a55f9d8-96.webp 96w, /assets/aistudio/opt/image_7a55f9d8-190.webp 190w" data-sizes="(max-width: 639px) 50px, 58px" alt="${escHtml(CONFIG.siteTitle)}" width="95" height="95" decoding="async" data-ph-kind="brand"></a>
                  </div>
                  ${footerDescHtml}
                  <h2 class="footer-col-title">تواصل معنا</h2>
                  <div class="footer-social-row">
                    <a href="${escHtml(CONFIG.youtubeChannel)}" target="_blank" rel="noopener" class="footer-yt-circle" aria-label="قناة يوتيوب">
                      ${ICONS.youtube}
                    </a>
                    <a href="${escHtml(CONFIG.tiktok)}" target="_blank" rel="noopener" class="footer-yt-circle" aria-label="حساب تيك توك">
                      ${ICONS.tiktok}
                    </a>
                    <a href="${escHtml(CONFIG.instagram)}" target="_blank" rel="noopener" class="footer-yt-circle" aria-label="حساب إنستغرام">
                      ${ICONS.instagram}
                    </a>
                    <a href="${escHtml(CONFIG.facebook)}" target="_blank" rel="noopener" class="footer-yt-circle" aria-label="صفحة فيسبوك">
                      ${ICONS.facebook}
                    </a>
                  </div>
                </div>
                <div>
                  <h2 class="footer-col-title">الأقسام</h2>
                  <ul class="footer-links">
                    ${NAV_ITEMS.map((item) => `
                      <li>
                        <a href="#${item.path}" class="footer-link">
                          <span class="chev" aria-hidden="true">‹</span>
                          <span>${escHtml(item.label)}</span>
                        </a>
                      </li>`).join("")}
                  </ul>
                </div>
                <div>
                  <h2 class="footer-col-title">تطبيق بلال</h2>
                  <div class="footer-belal-links">
                    <a href="${escHtml(CONFIG.belal.appStore)}" target="_blank" rel="noopener" class="footer-link">
                      <span class="chev" aria-hidden="true">‹</span>
                      <span>App Store</span>
                    </a>
                    <a href="${escHtml(CONFIG.belal.googlePlay)}" target="_blank" rel="noopener" class="footer-link">
                      <span class="chev" aria-hidden="true">‹</span>
                      <span>Google Play</span>
                    </a>
                  </div>
                </div>
              </div>
              <div class="footer-bottom">
                <span>© 2026  جميع الحقوق محفوظة لدي .</span>
                ${footerLogoHtml}
              </div>
            </div>
          </footer>`;
      }

      function renderPrevNext(prevItem, nextItem, baseRoute) {
        const isBookPage = baseRoute === "/books";
        const showThumb = !isBookPage;
        const labels = isBookPage
          ? { prevPrefix: "الكتاب السابق", nextPrefix: "الكتاب التالي", prevEmpty: "لا يوجد كتاب سابق", nextEmpty: "لا يوجد كتاب تالٍ" }
          : baseRoute === "/khutab"
          ? { prevPrefix: "الخطبة السابقة", nextPrefix: "الخطبة التالية", prevEmpty: "لا يوجد سابق", nextEmpty: "لا يوجد تالٍ" }
          : baseRoute.startsWith("/book-explanations")
          ? { prevPrefix: "الدرس السابق", nextPrefix: "الدرس التالي", prevEmpty: "لا يوجد سابق", nextEmpty: "لا يوجد تالٍ" }
          : baseRoute === "/programs"
          ? { prevPrefix: "البرنامج السابق", nextPrefix: "البرنامج التالي", prevEmpty: "لا يوجد سابق", nextEmpty: "لا يوجد تالٍ" }
          : baseRoute === "/questions"
          ? { prevPrefix: "السؤال السابق", nextPrefix: "السؤال التالي", prevEmpty: "لا يوجد سابق", nextEmpty: "لا يوجد تالٍ" }
          : baseRoute.startsWith("/selections")
          ? { prevPrefix: "الفيديو السابق", nextPrefix: "الفيديو التالي", prevEmpty: "لا يوجد سابق", nextEmpty: "لا يوجد تالٍ" }
          : baseRoute === "/blog"
          ? { prevPrefix: "المقال السابق", nextPrefix: "المقال التالي", prevEmpty: "لا يوجد مقال سابق", nextEmpty: "لا يوجد مقال تالٍ" }
          : { prevPrefix: "السابق", nextPrefix: "التالي", prevEmpty: "لا يوجد سابق", nextEmpty: "لا يوجد تالٍ" };

        const renderThumb = (item) => {
          if (!showThumb || !item) return "";
          const fallback = item.fallbackThumb || demoArt(item.seed || 1, "arch");
          return `<span class="nav-card-thumb" aria-hidden="true">${ytThumbImg(item.thumb || fallback, "", { small: true, fallback, loading: "lazy", fetchpriority: "low" })}</span>`;
        };

        const hideMissing = baseRoute.startsWith("/selections/");
        const prevCard = prevItem
          ? `<a href="#${baseRoute}/${prevItem.id}" class="nav-card" aria-label="${escHtml(`${labels.prevPrefix}: ${prevItem.title}`)}">
              <span class="nav-card-arrow" aria-hidden="true">${ICONS.arrowRight}</span>
              ${renderThumb(prevItem)}
              <span class="nav-card-text">
                <span class="nav-card-dir">${escHtml(labels.prevPrefix)}</span>
                <span class="nav-card-title clamp clamp-1">${escText(prevItem.title)}</span>
              </span>
            </a>`
          : hideMissing ? "" : `<div class="nav-card is-disabled" aria-disabled="true">
              <span class="nav-card-arrow" aria-hidden="true">${ICONS.arrowRight}</span>
              <span class="nav-card-text">
                <span class="nav-card-dir">السابق</span>
                <span class="nav-card-title clamp clamp-1">${escText(labels.prevEmpty)}</span>
              </span>
            </div>`;

        const nextCard = nextItem
          ? `<a href="#${baseRoute}/${nextItem.id}" class="nav-card is-next" aria-label="${escHtml(`${labels.nextPrefix}: ${nextItem.title}`)}">
              <span class="nav-card-arrow" aria-hidden="true">${ICONS.arrowLeft}</span>
              ${renderThumb(nextItem)}
              <span class="nav-card-text">
                <span class="nav-card-dir">${escHtml(labels.nextPrefix)}</span>
                <span class="nav-card-title clamp clamp-1">${escText(nextItem.title)}</span>
              </span>
            </a>`
          : hideMissing ? "" : `<div class="nav-card is-next is-disabled" aria-disabled="true">
              <span class="nav-card-arrow" aria-hidden="true">${ICONS.arrowLeft}</span>
              <span class="nav-card-text">
                <span class="nav-card-dir">التالي</span>
                <span class="nav-card-title clamp clamp-1">${escText(labels.nextEmpty)}</span>
              </span>
            </div>`;

        return `<nav class="prev-next-row" aria-label="التنقل بين العناصر">${prevCard}${nextCard}</nav>`;
      }

      function renderSectionCta(label, route) {
        return `
                <div class="section-cta">
                  <a href="${escHtml(route)}" class="btn btn--primary"><span class="btn__label">${escHtml(label)}</span></a>
                </div>`;
      }

      function renderCategoryTilesRow(opts) {
        const includeAboutExtras = Boolean(opts && opts.includeAboutExtras);
        const baseTiles = [
          {
            label: "خطب الجمعة",
            route: "#/khutab",
            seed: 0,
            icon: ICONS.tilePlay,
            thumb: (DATA.khutab[0] && DATA.khutab[0].thumb) || "",
            countLabel: formatArabicCount(DATA.khutab.length, { one: "خطبة واحدة", two: "خطبتان", few: "خطب", many: "خطبة" })
          },
          {
            label: "شروحات الكتب",
            route: "#/book-explanations",
            seed: 1,
            icon: ICONS.tileBook,
            thumb: (DATA.explanationBooks[0] && DATA.explanationBooks[0].thumb) || "",
            countLabel: formatArabicCount(DATA.explanationBooks.length, { one: "شرح واحد", two: "شرحان", few: "شروحات", many: "شرحًا" })
          },
          {
            label: "البرامج",
            route: "#/programs",
            seed: 2,
            icon: ICONS.cap,
            thumb: (DATA.programs[0] && DATA.programs[0].thumb) || "",
            countLabel: formatArabicCount(DATA.programs.length, { one: "برنامج واحد", two: "برنامجان", few: "برامج", many: "برنامجًا" })
          },
          {
            label: "الأسئلة",
            route: "#/questions",
            seed: 3,
            icon: ICONS.question,
            thumb: (DATA.questions[0] && DATA.questions[0].thumb) || "",
            countLabel: formatArabicCount(DATA.questions.length, { one: "سؤال واحد", two: "سؤالان", few: "أسئلة", many: "سؤالاً" })
          },
          {
            label: "مختارات",
            route: "#/selections",
            seed: 4,
            icon: ICONS.star,
            thumb: (DATA.selections[0] && DATA.selections[0].thumb) || "",
            countLabel: formatArabicCount(DATA.selections.length, { one: "مادة مختارة", two: "مختارتان", few: "مختارات", many: "مختارة" })
          }
        ];

        const blogTile = {
          label: "المقالات",
          route: "#/blog",
          seed: 6,
          icon: ICONS.document,
          thumb: (DATA.articles[0] && DATA.articles[0].thumb) || "",
          countLabel: formatArabicCount(DATA.articles.length, { one: "مقال واحد", two: "مقالان", few: "مقالات", many: "مقالاً" })
        };

        const rawTiles = includeAboutExtras
          ? [
              {
                label: "الكتب",
                route: "#/books",
                seed: 5,
                icon: ICONS.bookOpen,
                thumb: (DATA.books[0] && DATA.books[0].thumb) || "",
                countLabel: formatArabicCount(DATA.books.length, { one: "كتاب واحد", two: "كتابان", few: "كتب", many: "كتابًا" })
              },
              ...baseTiles,
              blogTile
            ]
          : [...baseTiles, blogTile];

        const categoryTiles = rawTiles.map((t, i) => {
          const fallback = demoArt(t.seed, "tile");
          return { ...t, fallback, img: (!includeAboutExtras && CONFIG.images.categoryTiles[i]) || t.thumb || fallback };
        });

        const rowClass = includeAboutExtras ? "categories-row categories-row--about" : "categories-row";
        return `
          <div class="${rowClass}">
            ${categoryTiles.map((tile, i) => `
              <a href="${tile.route}" class="cat-circle-tile reveal" style="transition-delay:${Math.min(i, 5) * 80}ms">
                <div class="cat-tile-circle">
                  <div class="cat-circle-media">
                    ${ytThumbImg(tile.img || tile.fallback, tile.label, { small: true, fallback: tile.fallback, loading: "lazy", fetchpriority: "low" })}
                  </div>
                  <span class="cat-tile-badge" aria-hidden="true">${tile.icon}</span>
                </div>
                <div class="cat-tile-label">${escHtml(tile.label)}</div>
                <div class="cat-tile-count">${escHtml(tile.countLabel)}</div>
              </a>`).join("")}
          </div>`;
      }

      /* Pages */
      function renderHome() {
        const latestKhutba = DATA.khutab[0];
        const olderKhutab = DATA.khutab.slice(1);

        const heroBgHtml = `<img src="/assets/img/hero-1280.webp" srcset="/assets/img/hero-1280.webp 1280w, /assets/img/hero-1920.webp 1920w" sizes="100vw" alt="د. أويس منصور" width="3344" height="1882" loading="eager" fetchpriority="high" decoding="async">`;
        const aboutFallback = demoArt(901, "arch");

        const savedHeroHeight = getSavedHeroHeight();
        const heroHeightStyle = savedHeroHeight !== null
          ? ` style="--hero-height:${savedHeroHeight}rem;--hero-portrait-h:${computePortraitHeightRem(savedHeroHeight)}rem"`
          : "";

        return {
          title: "الرئيسية",
          html: `
            <section class="home-hero"${heroHeightStyle}>
              <div class="home-hero-bg">${heroBgHtml}</div>
              <div class="home-hero-overlay" aria-hidden="true"></div>
              <div class="container home-hero-inner">
                <div class="home-hero-copy">
                  <h1 class="home-hero-title"><img class="home-hero-title-img" src="/assets/img/title-dark-640.webp" srcset="/assets/img/title-dark-640.webp 1x, /assets/img/title-dark-1280.webp 2x" width="640" height="235" alt="الموقع الرسمي للدكتور أويس منصور" decoding="async"></h1>
                  <p class="home-hero-desc clamp clamp-2">${escText("موقع علمي ودعوي، يُعنى بترسيخ تعاليم الشريعة في واقع الحياة، لبناء وعيٍ شرعيٍّ سليم، وتحقيق صلاح الدنيا والفوز بالآخرة.")}</p>
                  
                </div>
              </div>
            </section>

            <section class="section ornament">
              <div class="container about-split">
                <div>
                  ${renderSectionHeader(CONFIG.aboutHeadings.home.eyebrow, CONFIG.aboutHeadings.home.title, true)}
                  <p style="margin-bottom:1.75rem;">هو باحث في الفقه وأصوله بكلية الشريعة والقانون، وحاصل على الدكتوراه من الجامعة الإسلامية بمينيسوتا، ويسعى في رسالته إلى دمج الشريعة في حياة الناس اليومية.</p>
                  <a href="#/about" class="btn btn--primary"><span class="btn__label">المزيد عن الدكتور</span></a>
                </div>
                <div class="about-split-media">
                  <div class="leaf-frame-wrap">
                    <div class="leaf-offset-ring r-leaf" aria-hidden="true"></div>
                    <div class="leaf-frame r-leaf ratio-4-5">
                      <img src="assets/images/opt/about-v2-600.webp" width="600" height="662" alt="الدكتور أويس منصور" loading="lazy" decoding="async">
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section class="section section-alt section-with-lineart ornament">
              <div class="container">
                ${renderSectionHeader("تصفح المحتوى", "أقسام المحتوى المرئي")}
                ${renderCategoryTilesRow()}
              </div>
              ${MOSQUE_LINEART_SVG}
            </section>

            <section class="section section-with-lineart ornament khutba-cf-section" id="home-khutab-section">
              <div class="container">
                ${renderSectionHeader("كل جمعة", "خطب الجمعة")}
              </div>
              <div class="khutba-cf" data-khutba-cf role="region" aria-roledescription="carousel" aria-label="خطب الجمعة" aria-live="off" tabindex="0">
                <div class="khutba-cf-stage" data-khutba-cf-stage>
                  ${DATA.khutab.map((k, i) => {
                    const numAr = String(i + 1).padStart(2, "0").replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
                    const descText = (Array.isArray(k.text) && k.text[0] && String(k.text[0]).trim()) || (k.date ? formatGregorian(k.date) : "");
                    const route = `#/khutab/${k.id}`;
                    const fallbackSrc = k.fallbackThumb || demoArt(k.seed || (101 + i), "wide");
                    return `
                      <div class="khutba-cf-card${i === 0 ? " is-active" : ""}" data-khutba-cf-slide="${i}" role="group" aria-roledescription="slide" aria-label="الخطبة ${i + 1} من ${DATA.khutab.length}" aria-hidden="${i === 0 ? "false" : "true"}"${i === 0 ? "" : " inert"}>
                        <div class="khutba-cf-media">
                          <a href="${route}" class="khutba-cf-thumb" aria-label="شاهد الخطبة: ${escHtml(k.title)}"${i === 0 ? "" : " tabindex=\"-1\""}>
                            ${ytThumbImg(k.thumb || fallbackSrc, k.title, { fallback: fallbackSrc, className: "media-cover", width: 480, height: 270, loading: "lazy", fetchpriority: "low" })}
                            <span class="khutba-cf-play" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
                          </a>
                        </div>
                        <div class="khutba-cf-text">
                          <div class="khutba-cf-top">
                            <span class="khutba-cf-num" aria-hidden="true">${numAr}</span>
                          </div>
                          <h3 class="khutba-cf-title">${escText(k.title)}</h3>
                          ${descText ? `<p class="khutba-cf-desc">${escText(descText)}</p>` : ""}
                          <div class="khutba-cf-actions">
                            <a href="${route}" class="khutba-cf-btn"${i === 0 ? "" : " tabindex=\"-1\""}><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>شاهد الخطبة</span></a>
                          </div>
                        </div>
                      </div>`;
                  }).join("")}
                </div>
                <div class="container">
                  <div class="khutba-cf-controls" data-khutba-cf-controls hidden>
                    <button type="button" class="khutba-cf-ctrl khutba-cf-arrow" data-khutba-cf-prev aria-label="الخطبة السابقة">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
                    </button>
                    <div class="khutba-cf-dots" data-khutba-cf-dots></div>
                    <button type="button" class="khutba-cf-ctrl khutba-cf-arrow" data-khutba-cf-next aria-label="الخطبة التالية">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
                    </button>
                  </div>
                </div>
              </div>
              <div class="container">
                ${renderSectionCta("عرض كل الخطب", "#/khutab")}
              </div>
              ${MOSQUE_LINEART_SVG}
            </section>

            <section class="section section-alt ornament">
              <div class="container">
                ${renderSectionHeader("برامج ودورات", "البرامج")}
                <div class="carousel-wrapper auto-carousel reveal" data-carousel data-start-delay="600">
                  <div class="carousel-viewport">
                    <div class="carousel-track" data-carousel-track>
                      ${DATA.programs.map((p, i) => renderPosterCard({
                        route: `#/programs/${p.id}`,
                        thumb: p.thumb,
                        fallbackThumb: p.fallbackThumb,
                        title: p.title,
                        date: p.date,
                        durationSec: p.durationSec,
                        highRes: true
                      }, i)).join("")}
                    </div>
                  </div>
                  <div class="carousel-controls">
                    <div class="carousel-dots" data-carousel-dots></div>
                  </div>
                </div>
                ${renderSectionCta("عرض كل البرامج", "#/programs")}
              </div>
            </section>

            ${renderBelalBanner()}

            <section class="section ornament exp-cf-section">
              <div class="container">
                ${renderSectionHeader("دروس علمية","شروحات الكتب")}
              </div>
              ${renderExplanationShowcase()}
              <div class="container">
                ${renderSectionCta("عرض كل الشروحات","#/book-explanations")}
              </div>
            </section>

            <section class="section section-alt ornament">
              <div class="container">
                ${renderSectionHeader("أسئلة وأجوبة", "الأسئلة والنقاشات")}
                <div class="qa-grid">
                  ${DATA.questions.map((q, i) => renderQaBubbleCard(q, i)).join("")}
                </div>
                <div class="exp-cf-controls qa-cf-controls" data-qa-controls>
                  <button type="button" class="exp-cf-nav" data-qa-prev aria-label="السؤال السابق">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
                  </button>
                  <div class="exp-cf-dots" data-qa-dots></div>
                  <button type="button" class="exp-cf-nav" data-qa-next aria-label="السؤال التالي">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
                  </button>
                </div>
                ${renderSectionCta("عرض كل الأسئلة", "#/questions")}
              </div>
            </section>

            <section class="section ornament">
              <div class="container">
                ${renderSectionHeader("اخترنا لك", "مختارات")}
                <div class="carousel-wrapper auto-carousel carousel-series reveal" data-carousel data-carousel-paged data-start-delay="0">
                  <div class="carousel-viewport">
                    <div class="carousel-track" data-carousel-track>
                      ${DATA.selectionPlaylists.map((pl, i) => renderSelectionPlaylistCard(pl, i)).join("")}
                    </div>
                  </div>
                  <div class="carousel-controls">
                    <div class="carousel-dots" data-carousel-dots></div>
                  </div>
                </div>
                ${renderSectionCta("عرض كل المختارات", "#/selections")}
              </div>
            </section>

            <section class="section section-alt home-articles-section ornament">
              <div class="container">
                ${renderSectionHeader("مقالات", "أحدث المقالات")}
                ${renderHomeArticlesMagazine()}
                ${renderSectionCta("عرض كل المقالات", "#/blog")}
              </div>
            </section>

            ${renderContactSection("راسلنا", "تواصل معنا", false)}
            ${renderFooter()}`
        };
      }

      function renderAbout() {
        const breadcrumbs = [{ label: "الرئيسية", route: "#/" }, { label: "عن الدكتور" }];
        return {
          title: "عن الدكتور",
          breadcrumbs,
          html: `
            ${renderInnerHero("عن الدكتور", "", breadcrumbs, "/assets/aistudio/owais-about-title-v2-for-dark-bg_e4cb2d6d.webp", {
              loading: "eager"
            })}
            <section class="section about-intro-section ornament">
              <div class="container">
                <div class="about-intro-inner">
                  <div class="about-intro-grid">
                    <div class="about-intro-content reveal">
                      <div class="section-header align-start about-intro-header">
                        <span class="section-eyebrow">${escText(CONFIG.aboutHeadings.page.eyebrow)}</span>
                        <h2 class="about-intro-name">${escText(CONFIG.aboutHeadings.page.title)}</h2>
                        ${renderSectionDivider()}
                      </div>
                      <div class="about-intro-desc">
                        <p>هو باحث في الفقه وأصوله بكلية الشريعة والقانون، وحاصل على الدكتوراه من الجامعة الإسلامية بمينيسوتا، ويسعى في رسالته إلى دمج الشريعة في حياة الناس اليومية.</p>
                        <p>تقوم رسالته على تعليم أسس الدين وقواعده الصحيحة، وترسيخ تعاليمه في واقع الحياة، ليعين المسلم على اجتياز الصعوبات، ويفوز بالجنة، وينعم بالسعادة في الدنيا.</p>
                        <p>ويقدّم من خلال قناته وهذا الموقع خطب الجمعة والدروس العلمية وشروح الكتب والبرامج، إلى جانب الأسئلة والنقاشات والمختارات، في مكان واحد منظم، يسهّل الوصول إلى المحتوى العلمي ومتابعته ومشاركته.</p>
                      </div>
                    </div>
                    <div class="about-intro-media reveal" style="transition-delay:80ms">
                      <div class="about-portrait-wrap">
                        <div class="about-portrait-ring r-leaf" aria-hidden="true"></div>
                        <div class="about-portrait-frame r-leaf">
                          ${renderYouTubeThumbImg({
                            source: CONFIG.images.aboutPortrait || demoArt(901, "arch"),
                            fallback: demoArt(901, "arch"),
                            alt: "د. أويس منصور",
                            width: 480,
                            height: 270,
                            loading: "eager",
                            fetchpriority: "high"
                          })}
                        </div>
                        <span class="about-portrait-badge" aria-hidden="true">${ICONS.crescent}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section class="section about-quote-band has-pattern">
              ${renderAboutWall()}
              <div class="container">
                <div class="about-showcase reveal">
                  <div class="about-showcase-head">
                    <div class="about-showcase-eyebrow">
                      <span class="about-showcase-line" aria-hidden="true"></span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="10 8.5 16 12 10 15.5 10 8.5" fill="currentColor" stroke="none"/></svg>
                      <span>الخطب والشروح والبرامج العلمية</span>
                    </div>
                    <h2 class="about-showcase-title">النتاج العلمي والمرئي</h2>
                  </div>
                  <p class="about-showcase-desc">يضم موقع الدكتور أويس منصور منظومة منظّمة من خطب الجمعة، وشروحات الكتب، والبرامج العلمية، والأسئلة والمختارات، لتيسير الوصول إلى المحتوى الشرعي النافع ومتابعته ومشاركته.</p>
                  <div class="about-showcase-stats">
                    <div class="about-showcase-stat">
                      <span class="about-showcase-num">${Number((Array.isArray(DATA.explanationBooks) ? DATA.explanationBooks.length : 0)).toLocaleString("en-US")}</span>
                      <span class="about-showcase-label">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
                        <span>سلاسل شرح</span>
                      </span>
                    </div>
                    <div class="about-showcase-stat">
                      <span class="about-showcase-num">${Number((Array.isArray(DATA.khutab) ? DATA.khutab.length : 0) + (Array.isArray(DATA.programs) ? DATA.programs.length : 0) + (Array.isArray(DATA.questions) ? DATA.questions.length : 0) + (Array.isArray(DATA.explanationBooks) ? DATA.explanationBooks.reduce((sum, b) => sum + (b && Array.isArray(b.videos) ? b.videos.length : 0), 0) : 0)).toLocaleString("en-US")}</span>
                      <span class="about-showcase-label">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="14" height="12" rx="2"/><polygon points="22 8 16 12 22 16 22 8"/></svg>
                        <span>مادة مرئية</span>
                      </span>
                    </div>
                    <div class="about-showcase-stat">
                      <span class="about-showcase-num">${Number((Array.isArray(DATA.articles) ? DATA.articles.length : 0)).toLocaleString("en-US")}</span>
                      <span class="about-showcase-label">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
                        <span>مقال علمي</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section class="section section-alt ornament">
              <div class="container">
                ${renderSectionHeader("السيرة العلمية", "المسيرة العلمية والإنجازات")}
                <div class="timeline-wrap">
                  <ol class="timeline" data-timeline-animate>
                    ${TIMELINE_ITEMS.map((item, i) => `
                      <li class="timeline-item">
                        <span class="timeline-node" aria-hidden="true" style="--node-delay:${i * 160}ms">${arNumberFormat.format(i + 1)}</span>
                        <div class="timeline-card" style="--card-delay:${i * 160 + 120}ms">
                          <h3>${escHtml(item.title)}</h3>
                          <p>${escHtml(item.text)}</p>
                        </div>
                      </li>`).join("")}
                  </ol>
                </div>
              </div>
            </section>

            <section class="section has-pattern has-pattern-hex">
              <div class="container">
                ${renderSectionHeader("الأقسام", "روابط للأعمال")}
                ${renderCategoryTilesRow()}
              </div>
            </section>

            ${renderBelalBanner()}
            ${renderFooter()}`
        };
      }

      function renderBooksList(pageParam) {
        const parsedPage = Math.max(1, Number.parseInt(pageParam, 10) || 1);
        const breadcrumbs = [{ label: "الرئيسية", route: "#/" }, { label: "الكتب" }];
        return {
          title: "الكتب",
          breadcrumbs,
          html: `
            ${renderInnerHero("الكتب", "", breadcrumbs)}
            <section class="section ornament" data-two-row-archive data-base-route="/books">
              <div class="container">
                <div class="book-grid" data-two-row-grid data-grid-kind="books">
                  ${DATA.books.map((b, i) => renderBookCard(b, i)).join("")}
                </div>
                <div class="pagination-wrap" data-two-row-pagination data-pagination-label="ترقيم صفحات الكتب" data-initial-page="${parsedPage}" hidden></div>
              </div>
            </section>
            ${renderBelalBanner()}
            ${renderFooter()}`
        };
      }

      const DEFAULT_BOOK_CHAPTERS = [
        "الفصل الأول: عنوان تمهيدي تجريبي",
        "الفصل الثاني: عنوان تجريبي",
        "الفصل الثالث: عنوان تجريبي",
        "الفصل الرابع: عنوان تجريبي",
        "الفصل الخامس: عنوان تجريبي",
        "الفصل السادس: خاتمة تجريبية"
      ];

      function renderLessonCard(item, index, opts) {
        const route = (opts && opts.route) || item.route || `#/book-explanations/${item.bookId}/${item.video.id}`;
        const media = item.video || item;
        const delay = Math.min(index, 5) * 80;
        const resolvedFallback = media.fallbackThumb || demoArt(1, "arch");
        const resolvedDurationSec = media.isShort ? (media.durationSec > 0 ? media.durationSec : 0) : resolveDurationSec({ durationSec: media.durationSec }, index);
        const durationText = resolvedDurationSec > 0 ? formatDuration(resolvedDurationSec) : "";
        const durationHtml = durationText
          ? `<div class="lesson-card-meta"><span class="meta-text duration-with-icon" aria-label="${escHtml(`مدة الفيديو: ${durationText}`)}"><span class="clock-icon" aria-hidden="true">${ICONS.clock}</span><span class="duration-text">${escHtml(durationText)}</span></span></div>`
          : "";
        const useReveal = !(opts && opts.noReveal);
        const cls = useReveal ? "lesson-card reveal" : "lesson-card";
        const styleAttr = useReveal ? ` style="transition-delay:${delay}ms"` : "";
        return `
          <article class="${cls}"${styleAttr} data-card-route="${escHtml(route)}">
            <div class="lesson-card-media">
              <div class="lesson-card-media-frame">
                ${(opts && opts.useExpImg) ? expImg(media.thumb || resolvedFallback, media.isShort ? (media.title || "") : "", { width: 480, height: 270, loading: "lazy", fetchpriority: "low", small: true, fallback: resolvedFallback, style: media.isShort ? "object-fit:contain;object-position:center;background:#3E2A1E;transform:none;" : "" }) : ytThumbImg(media.thumb || resolvedFallback, media.isShort ? (media.title || "") : "", { fallback: resolvedFallback, width: 480, height: 270, loading: "lazy", fetchpriority: "low", small: true, style: media.isShort ? "object-fit:contain;object-position:center;background:#3E2A1E;transform:none;" : "" })}
              </div>
              <span class="lesson-card-play" aria-hidden="true">${ICONS.playSolid}</span>
            </div>
            <div class="lesson-card-body">
              <h3 class="lesson-card-title clamp clamp-2"><a href="${escHtml(route)}">${escText(media.title)}</a></h3>
              ${durationHtml}
            </div>
          </article>`;
      }

      function renderBookDetails(id) {
        const foundIdx = DATA.books.findIndex((b) => b.id === Number(id));
        const bookIndex = foundIdx >= 0 ? foundIdx : 0;
        const book = DATA.books[bookIndex] || DATA.books[0];
        const rawCover = CONFIG.images.bookCovers && CONFIG.images.bookCovers[bookIndex];
        const coverSrc = rawCover && String(rawCover).trim() ? String(rawCover).trim() : "";
        const mockupHtml = coverSrc
          ? coverImg(coverSrc, book.title, {
              className: "book-detail-photo",
              sizes: "(max-width: 640px) 90vw, 480px",
              width: 480,
              height: 480,
              loading: "eager",
              fetchpriority: "high",
              bookIndex
            })
          : `<div class="book3d">
                      <div class="book3d-cover">
                        ${renderBookCoverSvg(bookIndex)}
                      </div>
                    </div>
                    <span class="book3d-shadow" aria-hidden="true"></span>`;
        const metaChips = [
          { label: "الناشر", value: book.publisher },
          { label: "الطبعة", value: book.edition },
          { label: "سنة النشر", value: book.year },
          { label: "عدد الصفحات", value: book.pages }
        ].filter((chip) => {
          const val = String(chip.value || "").trim();
          return val !== "" && val !== "—";
        });
        const hasRealChapters = Array.isArray(book.chapters) && book.chapters.length > 0;
        const chaptersToShow = (hasRealChapters ? book.chapters : DEFAULT_BOOK_CHAPTERS).map((ch) =>
          typeof ch === "string" ? { title: ch, children: [] } : { title: ch.title, children: Array.isArray(ch.children) ? ch.children : [] }
        );
        const overviewParagraphs = String(book.overview || "").trim().split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
        const relatedLessons = DATA.explanationBooks.slice(0, 3).map((eb) => ({
          bookId: eb.id,
          video: eb.videos[0]
        }));
        const breadcrumbs = [
          { label: "الرئيسية", route: "#/" },
          { label: "الكتب", route: "#/books" },
          { label: book.title }
        ];
        return {
          title: book.title,
          breadcrumbs,
          html: `
            <section class="book-detail-hero has-pattern">
              <div class="container">
                <div class="book-detail-hero-inner">
                  <div class="book-detail-info">
                    ${renderBreadcrumb(breadcrumbs)}
                    <h1>${escText(book.title)}</h1>
                    ${renderSectionDivider("book-detail-divider")}
                    <div class="book-info-chips">
                      ${metaChips.map((chip, i) => `
                        <div class="book-info-chip${chip.isAuthor ? " book-info-chip--author" : ""} reveal" style="transition-delay:${i * 70}ms">
                          <span class="book-info-chip-label">${escHtml(chip.label)}</span>
                          <span class="book-info-chip-val">${escHtml(chip.value)}</span>
                        </div>`).join("")}
                    </div>
                  </div>
                  <div class="book-detail-mockup-wrap">
                    <span class="book-detail-glow" aria-hidden="true"></span>
                    ${mockupHtml}
                  </div>
                </div>
              </div>
            </section>

            <section class="section book-detail-main ornament">
              <div class="container">
                <div class="book-detail-layout">
                  <div class="book-detail-primary">
                    ${overviewParagraphs.length ? `
                      <div class="reveal book-overview-box">
                        ${renderSectionHeader("", "نبذة عن الكتاب", true)}
                        ${overviewParagraphs.map((para) => `<p class="book-content-overview">${escHtml(para)}</p>`).join("")}
                      </div>` : ""}
                  </div>
                  <div class="book-detail-aside">
                    <div class="book-related-section reveal">
                      ${renderSectionHeader("", "كتب مقترحة", true)}
                      <div class="lesson-list">
                        ${relatedLessons.map((item, i) => renderLessonCard(item, i)).join("")}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            ${renderBelalBanner()}
            ${renderContactSection("راسلنا", "تواصل معنا")}
            ${renderFooter()}`
        };
      }

      function renderKhutabList(pageParam) {
        const latest = DATA.khutab[0];
        const rest = DATA.khutab.slice(1);
        const parsedPage = Math.max(1, Number.parseInt(pageParam, 10) || 1);
        const breadcrumbs = [{ label: "الرئيسية", route: "#/" }, { label: "خطب الجمعة" }];
        return {
          title: "خطب الجمعة",
          breadcrumbs,
          html: `
            ${renderInnerHero("خطب الجمعة", "", breadcrumbs)}
            <section class="section ornament">
              <div class="container">
                <div class="featured-khutba featured-khutba-coffee r-band has-pattern reveal">
                  <div>
                    <div class="leaf-frame-wrap wide">
                      <div class="leaf-offset-ring r-leaf" aria-hidden="true"></div>
                      ${renderVideoHTML(latest.video, latest.title, "r-leaf", latest.seed, false, false, "", false, false, { loading: "eager", fetchpriority: "high" })}
                    </div>
                  </div>
                  <div>
                    <p class="meta-text date-with-icon"><span class="cal-icon">${ICONS.calendar}</span><span>${escHtml(formatGregorian(latest.date))}</span></p>
                    <h2 class="featured-title">${escText(latest.title)}</h2>
                    <a href="#/khutab/${latest.id}" class="btn btn-gold"><span class="btn__label">مشاهدة الخطبة</span></a>
                  </div>
                </div>
              </div>
            </section>

            <section class="section section-alt ornament" data-two-row-archive data-base-route="/khutab">
              <div class="container">
                ${renderSectionHeader("أرشيف الخطب", "الخطب")}
                <div class="compact-grid" data-two-row-grid data-grid-kind="compact">
                  ${rest.map((k, i) => renderCard({
                    route: `#/khutab/${k.id}`,
                    thumb: k.thumb,
                    fallbackThumb: k.fallbackThumb,
                    title: k.title,
                    date: k.date,
                    durationSec: k.durationSec,
                    collectionIndex: i,
                    kind: "play",
                    mode: "meta",
                    compact: true,
                    revealIndex: i,
                    loading: "lazy",
                    fetchpriority: "low"
                  })).join("")}
                </div>
                <div class="pagination-wrap" data-two-row-pagination data-pagination-label="ترقيم صفحات أرشيف الخطب" data-initial-page="${parsedPage}" hidden></div>
              </div>
            </section>
            ${renderBelalBanner()}
            ${renderFooter()}`
        };
      }

      function renderDetailPage(opts) {
        const {
          breadcrumbs,
          title,
          chips = [],
          shareRoute = "",
          youtubeUrl = "",
          mediaHtml = "",
          primaryMediaHtml = "",
          textTitle = "",
          paragraphs = [],
          asideTitle = "",
          asideItems = [],
          asideAriaLabel = "",
          prevItem = null,
          nextItem = null,
          baseRoute = "",
          useExpImg = false
        } = opts;

        const renderAsideRows = () => asideItems.slice(0, 3).map((it, i) => renderLessonCard(it, i, { noReveal: true, useExpImg })).join("");

        const asideListHtml = asideItems.length >= 5
          ? `<div class="toc-scroll-wrap" data-toc-wrap>
               <div class="toc-scroll" data-toc-scroll tabindex="0" role="region" aria-label="${escHtml(asideAriaLabel || asideTitle)}">
                 <div class="lesson-list" data-toc-list>
                   ${renderAsideRows()}
                 </div>
               </div>
             </div>`
          : `<div class="toc-scroll is-short" tabindex="0" role="region" aria-label="${escHtml(asideAriaLabel || asideTitle)}">
               <div class="lesson-list" data-toc-list>
                 ${renderAsideRows()}
               </div>
             </div>`;

        return `
          <div class="detail-page">
            <section class="detail-hero has-pattern">
              <div class="container">
                <div class="detail-hero-inner">
                  <div class="detail-hero-info">
                    ${renderBreadcrumb(breadcrumbs)}
                    <h1>${escText(title)}</h1>
                    ${renderSectionDivider("detail-divider")}
                    ${chips.length ? `
                      <div class="detail-info-chips">
                        ${chips.map((chip, i) => `
                          <div class="detail-info-chip reveal" style="transition-delay:${i * 70}ms">
                            <span class="detail-info-chip-label">${escHtml(chip.label)}</span>
                            <span class="detail-info-chip-val">${escHtml(chip.value)}</span>
                          </div>`).join("")}
                      </div>` : ""}
                    ${(shareRoute || youtubeUrl) ? `
                      <div class="detail-hero-actions reveal" style="transition-delay:${chips.length * 70}ms">
                        ${shareRoute ? `<button type="button" class="share-btn detail-share-btn" data-share-route="${escHtml(shareRoute)}" aria-label="مشاركة">${ICONS.share}</button>` : ""}
                        ${youtubeUrl ? `<a href="${escHtml(youtubeUrl)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">${ICONS.youtube}<span class="btn__label">مشاهدة على يوتيوب</span></a>` : ""}
                      </div>` : ""}
                  </div>
                  ${mediaHtml ? `
                    <div class="detail-hero-media">
                      <span class="detail-hero-glow" aria-hidden="true"></span>
                      ${mediaHtml}
                    </div>` : ""}
                </div>
              </div>
            </section>

            <section class="section detail-main ornament">
              <div class="container">
                <div class="detail-layout">
                  <div class="detail-primary">
                    ${primaryMediaHtml}
                  </div>
                  ${asideItems.length ? `
                    <div class="detail-aside">
                      <aside class="detail-related-section reveal" style="transition-delay:80ms">
                        ${renderSectionHeader("", asideTitle, true)}
                        ${asideListHtml}
                      </aside>
                    </div>` : ""}
                </div>
              </div>
            </section>

            ${baseRoute && (prevItem || nextItem) ? `
              <section class="detail-prev-next">
                <div class="container">
                  ${renderPrevNext(prevItem, nextItem, baseRoute)}
                </div>
              </section>` : ""}

            ${renderBelalBanner()}
            ${renderContactSection("راسلنا", "تواصل معنا")}
            ${renderFooter()}
          </div>`;
      }

      function renderKhutbaDetails(id) {
        const idx = Math.max(0, DATA.khutab.findIndex((k) => k.id === Number(id)));
        const item = DATA.khutab[idx] || DATA.khutab[0];
        const breadcrumbs = [
          { label: "الرئيسية", route: "#/" },
          { label: "خطب الجمعة", route: "#/khutab" },
          { label: item.title }
        ];
        const resolvedDurationSec = resolveDurationSec(item, idx);
        const durationText = resolvedDurationSec > 0 ? formatDuration(resolvedDurationSec) : "—";
        const otherKhutab = DATA.khutab
          .filter((k) => k.id !== item.id)
          .slice()
          .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

        return {
          title: item.title,
          breadcrumbs,
          html: renderDetailPage({
            breadcrumbs,
            title: item.title,
            chips: [
              { label: "التاريخ", value: formatGregorian(item.date) || "—" },
              { label: "المدة", value: durationText }
            ],
            mediaHtml: `<div class="detail-media-box">${ytThumbImg(item.thumb, item.title, { fallback: demoArt(item.seed || 1, "video"), main: true, loading: "eager", fetchpriority: "high" })}</div>`,
            primaryMediaHtml: renderVideoHTML(item.video, item.title, "reveal", item.seed, false),
            textTitle: "نص الخطبة",
            paragraphs: item.text,
            asideTitle: "خطب أخرى",
            asideAriaLabel: "خطب أخرى",
            asideItems: otherKhutab.slice(0, 4).map((k) => ({
              route: `#/khutab/${k.id}`,
              thumb: k.thumb,
              fallbackThumb: k.fallbackThumb,
              durationSec: k.durationSec,
              title: k.title
            }))
          })
        };
      }

      function renderExplanationsList(pageParam) {
        const parsedPage = Math.max(1, Number.parseInt(pageParam, 10) || 1);
        const breadcrumbs = [{ label: "الرئيسية", route: "#/" }, { label: "شروحات الكتب" }];
        const extraRow = [
          { id: 5, seed: 305, title: "كتاب فقه السنة .. الحلقة 22", badge: "درس", thumb: getYouTubeThumbUrl("4yOpoMssHuc"), route: "#/book-explanations/3/3", fit: "landscape" },
          { id: 6, seed: 306, title: "كتاب لمعة الاعتقاد الحلقة (١٥)", badge: "درس", thumb: getYouTubeThumbUrl("c-vgQZixzm4"), route: "#/book-explanations/2", fit: "landscape" },
          { id: 7, seed: 307, title: "كتاب فقه السنة .. الحلقة 12", badge: "درس", thumb: getYouTubeThumbUrl("9dyw_V0rf2s"), route: "#/book-explanations/4/2", fit: "landscape" },
          { id: 8, seed: 308, title: "كتاب فقه السنة .. الحلقة 11", badge: "درس", thumb: getYouTubeThumbUrl("vMv2-mstRno"), route: "#/book-explanations/4/3", fit: "landscape" }
        ];
        const allItems = [...DATA.explanationBooks, ...extraRow];
        return {
          title: "شروحات الكتب",
          breadcrumbs,
          html: `
            ${renderInnerHero("شروحات الكتب", "", breadcrumbs)}
            <section class="section ornament" data-two-row-archive data-base-route="/book-explanations">
              <div class="container">
                ${renderSectionHeader("دروس علمية", "شروحات الكتب")}
                <div class="series-grid" data-two-row-grid data-grid-kind="series">
                  ${allItems.map((b, i) => renderSeriesCard(b, i)).join("")}
                </div>
                <div class="pagination-wrap" data-two-row-pagination data-pagination-label="ترقيم صفحات شروحات الكتب" data-initial-page="${parsedPage}" hidden></div>
              </div>
            </section>
            ${renderBelalBanner()}
            ${renderFooter()}`
        };
      }

      function renderLessonVCard(video, lessonNumber, bookId, index) {
        const delay = Math.min(index, 5) * 80;
        const route = `#/book-explanations/${bookId}/${video.id}`;
        const resolvedFallback = video.fallbackThumb || demoArt(video.seed || (400 + index + 1), "arch");
        const resolvedDurationSec = resolveDurationSec(video, index);
        const durationText = resolvedDurationSec > 0 ? formatDuration(resolvedDurationSec) : "";
        const dateText = formatGregorian(video.date);

        return `
          <a href="${escHtml(route)}" class="lesson-vcard reveal" style="transition-delay:${delay}ms">
            <div class="lesson-vcard-media">
              <div class="lesson-vcard-media-frame">
                <div class="lesson-vcard-img-wrap media-cover-wrap">
                  ${expImg(video.thumb || resolvedFallback, video.title, { className: "media-cover", width: 480, height: 270, small: true, loading: index === 0 ? "eager" : "lazy", fetchpriority: index === 0 ? "high" : "low", fallback: resolvedFallback })}
                </div>
                <span class="lesson-vcard-play" aria-hidden="true">${ICONS.playSolid}</span>
                ${durationText ? `<span class="lesson-vcard-duration"><span class="clock-icon" aria-hidden="true">${ICONS.clock}</span><span>${escHtml(durationText)}</span></span>` : ""}
              </div>
              <span class="lesson-vcard-num" aria-hidden="true">${escHtml(arNumberFormat.format(lessonNumber))}</span>
            </div>
            <div class="lesson-vcard-body">
              <h2 class="lesson-vcard-title clamp clamp-2">${escText(video.title)}</h2>
              <div class="lesson-vcard-footer">
                <span class="lesson-vcard-date">
                  <span class="cal-icon" aria-hidden="true">${ICONS.calendar}</span>
                  <span>${escHtml(dateText)}</span>
                </span>
                <button type="button" class="share-btn lesson-vcard-share" data-share-route="${escHtml(route)}" aria-label="مشاركة">${ICONS.share}</button>
              </div>
            </div>
          </a>`;
      }

      function renderExplanationSeries(bookId, pageParam) {
        const book = DATA.explanationBooks.find((b) => b.id === Number(bookId)) || DATA.explanationBooks[0];
        const parsedPage = Math.max(1, Number.parseInt(pageParam, 10) || 1);
        const breadcrumbs = [
          { label: "الرئيسية", route: "#/" },
          { label: "شروحات الكتب", route: "#/book-explanations" },
          { label: book.title }
        ];
        const sortedOldest = book.videos
          .map((v, origIdx) => ({ v, origIdx }))
          .sort((a, b) => {
            const cmp = String(a.v.date || "").localeCompare(String(b.v.date || ""));
            if (cmp !== 0) return cmp;
            return b.origIdx - a.origIdx;
          });
        const lessonNumberById = new Map();
        sortedOldest.forEach((entry, rankIdx) => {
          lessonNumberById.set(entry.v.id, rankIdx + 1);
        });

        return {
          title: book.title,
          breadcrumbs,
          html: `
            ${renderInnerHero(book.title, "", breadcrumbs)}
            <section class="section lesson-vgrid-section ornament" data-two-row-archive data-base-route="/book-explanations/${book.id}">
              <div class="container">
                <div class="lesson-vgrid" data-count="${book.videos.length}" data-two-row-grid data-grid-kind="lessons">
                  ${book.videos.map((v, i) => renderLessonVCard(v, lessonNumberById.get(v.id) || (book.videos.length - i), book.id, i)).join("")}
                </div>
                <div class="pagination-wrap" data-two-row-pagination data-pagination-label="${escHtml(`ترقيم صفحات ${book.title}`)}" data-initial-page="${parsedPage}" hidden></div>
              </div>
            </section>
            ${renderBelalBanner()}
            ${renderContactSection("راسلنا", "تواصل معنا")}
            ${renderFooter()}`
        };
      }

      function renderExplanationVideo(bookId, videoId) {
        const book = DATA.explanationBooks.find((b) => b.id === Number(bookId)) || DATA.explanationBooks[0];
        const idx = Math.max(0, book.videos.findIndex((v) => v.id === Number(videoId)));
        const video = book.videos[idx] || book.videos[0];
        const breadcrumbs = [
          { label: "الرئيسية", route: "#/" },
          { label: "شروحات الكتب", route: "#/book-explanations" },
          { label: book.title, route: `#/book-explanations/${book.id}` },
          { label: video.title }
        ];
        const resolvedDurationSec = resolveDurationSec(video, idx);
        const durationText = resolvedDurationSec > 0 ? formatDuration(resolvedDurationSec) : "—";
        const otherLessons = book.videos
          .filter((v) => v.id !== video.id)
          .slice()
          .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

        return {
          title: `${video.title} - ${book.title}`,
          breadcrumbs,
          html: renderDetailPage({
            breadcrumbs,
            title: video.title,
            chips: [
              { label: "التاريخ", value: formatGregorian(video.date) || "—" },
              { label: "المدة", value: durationText },
              { label: "القسم", value: "شروحات الكتب" }
            ],
            useExpImg: true,
            mediaHtml: `<div class="detail-media-box">${expImg(video.thumb || demoArt(video.seed || 1, "arch"), video.title, { width: 480, height: 270, main: true, loading: "eager", fetchpriority: "high", fallback: video.fallbackThumb || demoArt(video.seed || 1, "arch") })}</div>`,
            primaryMediaHtml: renderVideoHTML(video.video, video.title, "reveal", video.seed, false, false, "", false, true),
            textTitle: "نص الشرح",
            paragraphs: video.text,
            asideTitle: "دروس أخرى",
            asideAriaLabel: "دروس أخرى",
            asideItems: otherLessons.slice(0, 4).map((v) => ({
              route: `#/book-explanations/${book.id}/${v.id}`,
              thumb: v.thumb,
              fallbackThumb: v.fallbackThumb,
              durationSec: v.durationSec,
              title: v.title
            }))
          })
        };
      }

      
      /* YouTube Data API v3 integration for "مختارات" (real playlists & videos with silent fallback) */
      const YT_SEL_CACHE_TTL = 30 * 60 * 1000;
      let ytPlaylistsFetchPromise = null;
      let ytPlaylistsLoaded = false;
      const ytPlaylistVideosState = new Map();

      function canUseYouTubeSelectionsApi() {
        try {
          const key = typeof CONFIG.youtubeApiKey === "string" ? CONFIG.youtubeApiKey.trim() : "";
          if (!key || key === "PASTE_KEY_HERE") return false;
          return true;
        } catch {
          return false;
        }
      }

      function warnYtFailure(status, reason) {
        try {
          const key = typeof CONFIG.youtubeApiKey === "string" ? CONFIG.youtubeApiKey.trim() : "";
          let safeReason = typeof reason === "string" ? reason.trim() : "unknown";
          if (key && safeReason.includes(key)) safeReason = safeReason.split(key).join("[redacted]");
          if (typeof console !== "undefined" && typeof console.warn === "function") {
            console.warn("YouTube data not loaded:", status, safeReason || "unknown");
          }
        } catch {}
      }

      async function readYtErrorReason(res) {
        try {
          const errJson = await res.json();
          const e = errJson && errJson.error;
          if (e && Array.isArray(e.errors) && e.errors[0] && e.errors[0].reason) return String(e.errors[0].reason);
          if (e && typeof e.message === "string" && e.message.trim()) return e.message.trim();
        } catch {}
        return res && res.statusText ? String(res.statusText) : "request_failed";
      }

      function ytSelCacheGet(key) {
        try {
          if (typeof sessionStorage === "undefined") return null;
          const raw = sessionStorage.getItem(key);
          if (!raw) return null;
          const parsed = JSON.parse(raw);
          if (!parsed || typeof parsed !== "object" || typeof parsed.ts !== "number") return null;
          if (Date.now() - parsed.ts > YT_SEL_CACHE_TTL) {
            sessionStorage.removeItem(key);
            return null;
          }
          return parsed.data;
        } catch {
          return null;
        }
      }

      function ytSelCacheSet(key, data) {
        try {
          if (typeof sessionStorage === "undefined") return;
          sessionStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
        } catch {}
      }

      function parseIsoDurationSec(iso) {
        try {
          if (typeof iso !== "string" || !iso) return 0;
          const m = iso.match(/^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
          if (!m) return 0;
          return Number(m[1] || 0) * 86400 + Number(m[2] || 0) * 3600 + Number(m[3] || 0) * 60 + Number(m[4] || 0);
        } catch {
          return 0;
        }
      }

      function pickYtThumb(thumbs, order) {
        if (!thumbs || typeof thumbs !== "object") return "";
        for (let i = 0; i < order.length; i++) {
          const t = thumbs[order[i]];
          if (t && typeof t.url === "string" && t.url.trim()) return t.url.trim();
        }
        return "";
      }

      function formatSelectionCountLabel(count) {
        if (typeof count !== "number" || !Number.isFinite(count) || count <= 0) return "";
        return formatArabicCount(count, { one: "فيديو واحد", two: "فيديوان", few: "فيديوهات", many: "فيديو" });
      }

      function applySelectionPlaylistsMeta(items) {
        try {
          const byId = new Map(items.map((x) => [x.youtubePlaylistId, x]));
          DATA.selectionPlaylists.forEach((pl) => {
            const info = byId.get(pl.youtubePlaylistId);
            if (!info) return;
            if (info.cover) pl.realCover = info.cover;
            if (typeof info.videosCount === "number" && info.videosCount >= 0) {
              pl.realVideosCount = info.videosCount;
            }
          });
        } catch {}
      }

      function fetchSelectionPlaylistsMeta() {
        try {
          if (!canUseYouTubeSelectionsApi()) return Promise.resolve(false);
          if (ytPlaylistsLoaded) return Promise.resolve(true);
          if (ytPlaylistsFetchPromise) return ytPlaylistsFetchPromise;
          const cacheKey = "yt_sel_playlists_v1";
          const cached = ytSelCacheGet(cacheKey);
          if (Array.isArray(cached) && cached.length) {
            applySelectionPlaylistsMeta(cached);
            ytPlaylistsLoaded = true;
            return Promise.resolve(true);
          }
          const ids = DATA.selectionPlaylists.map((p) => p.youtubePlaylistId).filter(Boolean);
          if (!ids.length) return Promise.resolve(false);
          const url = `https://www.googleapis.com/youtube/v3/playlists?part=snippet,contentDetails&id=${encodeURIComponent(ids.join(","))}&maxResults=50&key=${encodeURIComponent(CONFIG.youtubeApiKey.trim())}`;
          ytPlaylistsFetchPromise = (async () => {
            try {
              const res = await fetch(url);
              if (!res || !res.ok) {
                warnYtFailure(res ? res.status : "network", res ? await readYtErrorReason(res) : "no_response");
                return false;
              }
              const json = await res.json();
              if (!json || !Array.isArray(json.items) || !json.items.length) {
                warnYtFailure(res.status, "empty_items");
                return false;
              }
              const mapped = json.items.map((item) => {
                const sn = item && item.snippet ? item.snippet : {};
                const cd = item && item.contentDetails ? item.contentDetails : {};
                return {
                  youtubePlaylistId: item && item.id ? String(item.id) : "",
                  cover: pickYtThumb(sn.thumbnails, ["maxres", "standard", "high", "medium", "default"]),
                  videosCount: typeof cd.itemCount === "number" && Number.isFinite(cd.itemCount) ? cd.itemCount : null
                };
              }).filter((x) => x.youtubePlaylistId);
              if (!mapped.length) return false;
              ytSelCacheSet(cacheKey, mapped);
              applySelectionPlaylistsMeta(mapped);
              ytPlaylistsLoaded = true;
              return true;
            } catch (err) {
              warnYtFailure("network", err && err.message ? err.message : "fetch_error");
              return false;
            } finally {
              ytPlaylistsFetchPromise = null;
            }
          })();
          return ytPlaylistsFetchPromise;
        } catch {
          return Promise.resolve(false);
        }
      }

      function getRealPlaylistVideos(plId) {
        const st = ytPlaylistVideosState.get(Number(plId));
        return st && st.loaded && Array.isArray(st.items) ? st.items : null;
      }

      function getPlaylistVideosForRender(plId) {
        const real = getRealPlaylistVideos(plId);
        if (real) return real;
        return DATA.selectionVideos.filter((v) => v.playlistId === Number(plId));
      }

      function fetchSelectionPlaylistVideos(playlist) {
        try {
          if (!playlist || playlist.isStaticReal || !playlist.youtubePlaylistId || !canUseYouTubeSelectionsApi()) {
            return Promise.resolve(null);
          }
          const plId = playlist.id;
          const existing = ytPlaylistVideosState.get(plId);
          if (existing && existing.loaded) return Promise.resolve(existing.items);
          if (existing && existing.promise) return existing.promise;

          const cacheKey = `yt_sel_items_v1_${playlist.youtubePlaylistId}`;
          const cached = ytSelCacheGet(cacheKey);
          if (Array.isArray(cached) && cached.length) {
            ytPlaylistVideosState.set(plId, { loaded: true, failed: false, items: cached, promise: null });
            return Promise.resolve(cached);
          }

          const key = CONFIG.youtubeApiKey.trim();
          const promise = (async () => {
            try {
              const rawItems = [];
              let pageToken = "";
              let guard = 0;
              do {
                const tp = pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : "";
                const url = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&playlistId=${encodeURIComponent(playlist.youtubePlaylistId)}&maxResults=50${tp}&key=${encodeURIComponent(key)}`;
                const res = await fetch(url);
                if (!res || !res.ok) {
                  warnYtFailure(res ? res.status : "network", res ? await readYtErrorReason(res) : "no_response");
                  ytPlaylistVideosState.set(plId, { loaded: false, failed: true, items: null, promise: null });
                  return null;
                }
                const json = await res.json();
                if (json && Array.isArray(json.items)) {
                  for (let i = 0; i < json.items.length; i++) {
                    const it = json.items[i];
                    const sn = it && it.snippet ? it.snippet : {};
                    const cd = it && it.contentDetails ? it.contentDetails : {};
                    const title = typeof sn.title === "string" ? sn.title.trim() : "";
                    const vidId = String(cd.videoId || (sn.resourceId && sn.resourceId.videoId) || "").trim();
                    if (!vidId) continue;
                    if (!title || title === "Private video" || title === "Deleted video") continue;
                    rawItems.push({
                      videoId: vidId,
                      title,
                      description: typeof sn.description === "string" ? sn.description.trim() : "",
                      publishedAt: String(cd.videoPublishedAt || sn.publishedAt || "").trim(),
                      thumb: pickYtThumb(sn.thumbnails, ["maxres", "high", "standard", "medium", "default"])
                    });
                  }
                }
                pageToken = json && typeof json.nextPageToken === "string" ? json.nextPageToken : "";
                guard++;
              } while (pageToken && guard < 20);

              if (!rawItems.length) {
                warnYtFailure(200, "empty_playlist_items");
                ytPlaylistVideosState.set(plId, { loaded: false, failed: true, items: null, promise: null });
                return null;
              }

              const detailsById = new Map();
              for (let i = 0; i < rawItems.length; i += 50) {
                const chunk = rawItems.slice(i, i + 50).map((x) => x.videoId);
                const vUrl = `https://www.googleapis.com/youtube/v3/videos?part=contentDetails,snippet&id=${encodeURIComponent(chunk.join(","))}&key=${encodeURIComponent(key)}`;
                try {
                  const vRes = await fetch(vUrl);
                  if (!vRes || !vRes.ok) {
                    warnYtFailure(vRes ? vRes.status : "network", vRes ? await readYtErrorReason(vRes) : "no_response");
                    continue;
                  }
                  const vJson = await vRes.json();
                  if (vJson && Array.isArray(vJson.items)) {
                    for (let j = 0; j < vJson.items.length; j++) {
                      const v = vJson.items[j];
                      if (!v || !v.id) continue;
                      const vSn = v.snippet || {};
                      const vCd = v.contentDetails || {};
                      detailsById.set(String(v.id), {
                        durationSec: parseIsoDurationSec(vCd.duration),
                        publishedAt: typeof vSn.publishedAt === "string" ? vSn.publishedAt.trim() : "",
                        description: typeof vSn.description === "string" ? vSn.description.trim() : "",
                        title: typeof vSn.title === "string" ? vSn.title.trim() : "",
                        thumb: pickYtThumb(vSn.thumbnails, ["maxres", "high", "standard", "medium", "default"])
                      });
                    }
                  }
                } catch {}
              }

              const fallbackCover = playlist.cover || playlist.fallbackThumb || demoArt(700 + plId, "book");
              const built = rawItems.map((it, idx) => {
                const det = detailsById.get(it.videoId);
                const publishedIso = (det && det.publishedAt) || it.publishedAt || "";
                const dateStr = publishedIso ? publishedIso.slice(0, 10) : "";
                const durationSec = det && det.durationSec > 0 ? det.durationSec : 0;
                const durationText = durationSec > 0 ? formatDuration(durationSec) : "";
                const desc = (det && typeof det.description === "string") ? det.description : it.description;
                const thumb = (det && det.thumb) || it.thumb || fallbackCover;
                return {
                  id: it.videoId,
                  playlistId: plId,
                  seed: 1000 + plId * 100 + idx,
                  title: (det && det.title) || it.title,
                  description: desc || "",
                  youtubeId: it.videoId,
                  video: it.videoId,
                  date: dateStr,
                  duration: durationText,
                  durationSec,
                  thumb,
                  thumbnail: thumb,
                  fallbackThumb: fallbackCover,
                  isReal: true
                };
              });

              ytSelCacheSet(cacheKey, built);
              ytPlaylistVideosState.set(plId, { loaded: true, failed: false, items: built, promise: null });
              return built;
            } catch (err) {
              warnYtFailure("network", err && err.message ? err.message : "fetch_error");
              ytPlaylistVideosState.set(plId, { loaded: false, failed: true, items: null, promise: null });
              return null;
            }
          })();

          ytPlaylistVideosState.set(plId, { loaded: false, failed: false, items: null, promise });
          return promise;
        } catch {
          return Promise.resolve(null);
        }
      }

      function initSelectionsYouTube(root, route) {
        try {
          if (!route || !Array.isArray(route.segments) || route.segments[0] !== "selections") return;
          if (!canUseYouTubeSelectionsApi()) return;

          if (route.segments.length === 1) {
            const expectedHash = location.hash || "#/selections";
            fetchSelectionPlaylistsMeta().then((ok) => {
              try {
                if (!ok || (location.hash || "#/") !== expectedHash) return;
                const grid = root.querySelector("[data-selections-grid]");
                if (!grid) return;
                grid.innerHTML = DATA.selectionPlaylists.map((pl, i) => renderSelectionPlaylistCard(pl, i, { isListPage: true })).join("");
                bindImageFallbacks(grid);
                initTwoRowPagination(root);
                initReveal(grid);
                if (scrollControlsInitialized) scheduleRefreshScrollMax();
              } catch {}
            }).catch(() => {});
            return;
          }

          if (route.segments.length === 2) {
            const plId = Number(route.segments[1]);
            const playlist = Number.isInteger(plId) ? DATA.selectionPlaylists.find((p) => p.id === plId) : null;
            if (!playlist || playlist.isStaticReal) return;
            const st = ytPlaylistVideosState.get(playlist.id);
            if (st && st.loaded) return;
            const expectedHash = location.hash || `#/selections/${playlist.id}`;
            fetchSelectionPlaylistVideos(playlist).then((items) => {
              try {
                if (!Array.isArray(items) || !items.length) return;
                if ((location.hash || "#/") !== expectedHash) return;
                const grid = root.querySelector(".lesson-vgrid.selection-vgrid");
                if (!grid) return;
                grid.setAttribute("data-count", String(items.length));
                grid.innerHTML = items.map((v, i) => renderSelectionVideoCard(v, i + 1, playlist.id, i)).join("");
                bindImageFallbacks(grid);
                initTwoRowPagination(root);
                initReveal(grid);
                if (scrollControlsInitialized) scheduleRefreshScrollMax();
              } catch {}
            }).catch(() => {});
            return;
          }

          if (route.segments.length === 3) {
            const plId = Number(route.segments[1]);
            const playlist = Number.isInteger(plId) ? DATA.selectionPlaylists.find((p) => p.id === plId) : null;
            if (!playlist || playlist.isStaticReal) return;
            const st = ytPlaylistVideosState.get(playlist.id);
            if (st && (st.loaded || st.failed)) return;
            const expectedHash = location.hash || "";
            fetchSelectionPlaylistVideos(playlist).then(() => {
              try {
                if ((location.hash || "") !== expectedHash) return;
                renderRoute();
              } catch {}
            }).catch(() => {});
          }
        } catch {}
      }

      function renderSelectionPlaylistCard(pl, index, opts) {
        const delay = Math.min(index, 3) * 80;
        const route = `#/selections/${pl.id}`;
        const fallback = pl.fallbackThumb || demoArt(pl.seed || (750 + index), "book");
        const count = typeof pl.realVideosCount === "number" ? pl.realVideosCount : DATA.selectionVideos.filter((v) => v.playlistId === pl.id).length;
        const countLabel = count > 0
          ? formatArabicCount(count, { one: "فيديو واحد", two: "فيديوان", few: "فيديوهات", many: "فيديو" })
          : "";
        const baseCover = pl.cover || pl.thumb || fallback;
        const coverVideoId = getSeriesCoverVideoId(pl);
        const seriesCoverSource = coverVideoId || pl.realCover || baseCover;
        const isListPage = Boolean(opts && opts.isListPage);
        const loading = isListPage && index === 0 ? "eager" : "lazy";
        const fetchpriority = isListPage && index === 0 ? "high" : "low";
        const seriesImgHtml = ytThumbImg(seriesCoverSource, pl.title, {
          small: true,
          localCover: baseCover,
          fallback,
          className: "media-cover",
          width: 480,
          height: 270,
          loading,
          fetchpriority
        });
        return `
          <div class="series-card-slot reveal" style="transition-delay:${delay}ms" data-cat="${escHtml(pl.categoryId)}">
            <a href="${escHtml(route)}" class="series-card">
              <div class="series-card-media">
                ${seriesImgHtml}
                ${countLabel ? `<span class="series-card-chip">${escHtml(countLabel)}</span>` : ""}
              </div>
              <div class="series-card-body">
                <h3 class="series-card-title clamp clamp-2">${escText(pl.title)}</h3>
                <span class="series-card-cta">
                  <span>عرض القائمة</span>
                  <span class="series-card-cta-arrow" aria-hidden="true">${ICONS.arrowLeft}</span>
                </span>
              </div>
            </a>
          </div>`;
      }

      function renderSelectionVideoCard(video, itemNumber, playlistId, index) {
        const delay = Math.min(index, 5) * 80;
        const route = `#/selections/${playlistId}/${video.id}`;
        const resolvedFallback = video.fallbackThumb || demoArt(video.seed || (1000 + index + 1), "arch");
        const videoSource = video.youtubeId || video.video || (video.isReal ? (video.thumbnail || video.thumb || "") : (video.thumb || ""));
        const resolvedDurationSec = video.isReal ? (video.durationSec > 0 ? video.durationSec : 0) : resolveDurationSec(video, index);
        const durationText = video.isReal ? (video.duration || (resolvedDurationSec > 0 ? formatDuration(resolvedDurationSec) : "")) : (resolvedDurationSec > 0 ? formatDuration(resolvedDurationSec) : (video.duration && video.duration !== "—" ? video.duration : ""));
        const dateText = formatGregorian(video.date);
        const imgStyle = video.isStaticThumb ? (video.isShort ? "width:100%;aspect-ratio:16/9;object-fit:contain;object-position:center;background:#3E2A1E;transform:none;" : "") : "";
        const videoImgHtml = ytThumbImg(videoSource || resolvedFallback, video.title, {
          small: true,
          localCover: video.fallbackThumb || "",
          fallback: resolvedFallback,
          className: video.isStaticThumb && video.isShort ? "" : "media-cover",
          width: 480,
          height: 270,
          loading: index === 0 ? "eager" : "lazy",
          fetchpriority: index === 0 ? "high" : "low",
          style: imgStyle
        });
        const shareAttrs = (video.isReal && video.youtubeId) ? ` data-share-url="${escHtml((video.isShort ? "https://www.youtube.com/shorts/" : "https://www.youtube.com/watch?v=") + video.youtubeId)}" data-share-title="${escHtml(video.title)}"` : "";
        return `
          <a href="${escHtml(route)}" class="lesson-vcard reveal" style="transition-delay:${delay}ms">
            <div class="lesson-vcard-media">
              <div class="lesson-vcard-media-frame">
                <div class="lesson-vcard-img-wrap media-cover-wrap">
                  ${videoImgHtml}
                </div>
                <span class="lesson-vcard-play" aria-hidden="true">${ICONS.playSolid}</span>
                ${durationText ? `<span class="lesson-vcard-duration"><span class="clock-icon" aria-hidden="true">${ICONS.clock}</span><span>${escHtml(durationText)}</span></span>` : ""}
              </div>
              <span class="lesson-vcard-num" aria-hidden="true">${escHtml(arNumberFormat.format(itemNumber))}</span>
            </div>
            <div class="lesson-vcard-body">
              <h2 class="lesson-vcard-title clamp clamp-2">${escText(video.title)}</h2>
              <div class="lesson-vcard-footer">
                <span class="lesson-vcard-date">
                  <span class="cal-icon" aria-hidden="true">${ICONS.calendar}</span>
                  <span>${escHtml(dateText)}</span>
                </span>
                <button type="button" class="share-btn lesson-vcard-share" data-share-route="${escHtml(route)}"${shareAttrs} aria-label="مشاركة">${ICONS.share}</button>
              </div>
            </div>
          </a>`;
      }

      function renderSelectionsNotFound() {
        const breadcrumbs = [
          { label: "الرئيسية", route: "#/" },
          { label: "مختارات", route: "#/selections" },
          { label: "الصفحة غير موجودة" }
        ];
        return {
          title: "الصفحة غير موجودة - مختارات",
          description: "العنصر المطلوب غير موجود ضمن قسم مختارات.",
          breadcrumbs,
          html: `
            ${renderInnerHero("الصفحة غير موجودة", "", breadcrumbs)}
            <section class="section ornament">
              <div class="container">
                <div class="selection-not-found">
                  <p>العنصر الذي تبحث عنه غير متوفر ضمن قسم المختارات.</p>
                  <a href="#/selections" class="btn btn--primary"><span class="btn__label">العودة إلى مختارات</span></a>
                </div>
              </div>
            </section>
            ${renderBelalBanner()}
            ${renderContactSection("راسلنا", "تواصل معنا")}
            ${renderFooter()}`
        };
      }

      function renderSelectionsLevel1(activeCat, pageParam) {
        const validCat = activeCat && DATA.selectionCategories.some((c) => c.id === activeCat) ? activeCat : "all";
        const parsedPage = Math.max(1, Number.parseInt(pageParam, 10) || 1);
        const breadcrumbs = [{ label: "الرئيسية", route: "#/" }, { label: "مختارات" }];
        return {
          title: "مختارات",
          description: "تصفح قوائم المختارات المصنفة حسب الموضوعات المختلفة.",
          breadcrumbs,
          html: `
            ${renderInnerHero("مختارات", "", breadcrumbs)}
            <section class="section ornament" data-two-row-archive data-base-route="/selections">
              <div class="container">
                ${renderSectionHeader("اخترنا لك", "مختارات")}
                <div class="series-grid" data-selections-grid data-active-cat="${escHtml(validCat)}" data-two-row-grid data-grid-kind="series">
                  ${DATA.selectionPlaylists.map((pl, i) => renderSelectionPlaylistCard(pl, i, { isListPage: true })).join("")}
                </div>
                <div class="selection-empty-state" data-selections-empty hidden>لا توجد قوائم في هذا التصنيف حاليًا.</div>
                <div class="pagination-wrap" data-two-row-pagination data-pagination-label="ترقيم صفحات مختارات" data-initial-page="${parsedPage}" hidden></div>
              </div>
            </section>
            ${renderBelalBanner()}
            ${renderContactSection("راسلنا", "تواصل معنا")}
            ${renderFooter()}`
        };
      }

      function renderSelectionPlaylist(playlistId, pageParam) {
        const numId = Number(playlistId);
        const playlist = Number.isInteger(numId)
          ? DATA.selectionPlaylists.find((p) => p.id === numId)
          : null;
        if (!playlist) {
          const oldVideo = Number.isInteger(numId)
            ? DATA.selectionVideos.find((v) => v.id === numId)
            : null;
          if (oldVideo) {
            try {
              location.replace(`#/selections/${oldVideo.playlistId}/${oldVideo.id}`);
            } catch {}
            return renderSelectionVideo(oldVideo.playlistId, oldVideo.id);
          }
          return renderSelectionsNotFound();
        }
        const videos = getPlaylistVideosForRender(playlist.id);
        const parsedPage = Math.max(1, Number.parseInt(pageParam, 10) || 1);
        const breadcrumbs = [
          { label: "الرئيسية", route: "#/" },
          { label: "مختارات", route: "#/selections" },
          { label: playlist.title }
        ];
        return {
          title: `${playlist.title} - مختارات`,
          description: playlist.description || "قائمة مختارات مرئية.",
          breadcrumbs,
          html: `
            ${renderInnerHero(playlist.title, playlist.isStaticReal ? playlist.description : "", breadcrumbs)}
            <section class="section lesson-vgrid-section ornament" data-two-row-archive data-base-route="/selections/${playlist.id}">
              <div class="container">
                <div class="lesson-vgrid selection-vgrid" data-count="${videos.length}" data-two-row-grid data-grid-kind="series">
                  ${playlist.isStaticReal ? videos.map((v, i) => renderSelectionVideoCard(v, v.order || (i + 1), playlist.id, i)).join("") : videos.slice().reverse().map((v, i) => renderSelectionVideoCard(v, videos.length - i, playlist.id, i)).join("")}
                </div>
                <div class="pagination-wrap" data-two-row-pagination data-pagination-label="${escHtml(`ترقيم صفحات ${playlist.title}`)}" data-initial-page="${parsedPage}" hidden></div>
              </div>
            </section>
            ${renderBelalBanner()}
            ${renderContactSection("راسلنا", "تواصل معنا")}
            ${renderFooter()}`
        };
      }

      function renderSelectionVideo(playlistId, videoId) {
        const pNum = Number(playlistId);
        const playlist = Number.isInteger(pNum)
          ? DATA.selectionPlaylists.find((p) => p.id === pNum)
          : null;
        if (!playlist) return renderSelectionsNotFound();
        const ytSt = ytPlaylistVideosState.get(playlist.id);
        const realList = getRealPlaylistVideos(playlist.id);
        if (!playlist.isStaticReal && !realList && canUseYouTubeSelectionsApi() && (!ytSt || !ytSt.failed)) {
          const skCrumbs = [
            { label: "الرئيسية", route: "#/" },
            { label: "مختارات", route: "#/selections" },
            { label: playlist.title, route: `#/selections/${playlist.id}` },
            { label: "جارٍ التحميل..." }
          ];
          return {
            title: playlist.title,
            description: "جارٍ تحميل الفيديو...",
            breadcrumbs: skCrumbs,
            html: renderDetailPage({
              breadcrumbs: skCrumbs,
              title: playlist.title,
              chips: [{ label: "القسم", value: "مختارات" }],
              shareRoute: `/selections/${playlist.id}/${videoId}`,
              mediaHtml: `<div class="detail-media-box">${ytThumbImg(playlist.realCover || playlist.cover, playlist.title, { fallback: playlist.fallbackThumb, main: true, loading: "eager", fetchpriority: "high" })}</div>`,
              primaryMediaHtml: `<div class="video-box reveal" aria-busy="true"></div>`,
              textTitle: "",
              paragraphs: [],
              asideTitle: "المزيد من هذه القائمة",
              asideAriaLabel: "المزيد من هذه القائمة",
              asideItems: [],
              prevItem: null,
              nextItem: null,
              baseRoute: `/selections/${playlist.id}`
            })
          };
        }
        const playlistVideos = realList || DATA.selectionVideos.filter((v) => v.playlistId === playlist.id);
        const idx = playlistVideos.findIndex((v) => String(v.id) === String(videoId));
        if (idx === -1) return renderSelectionsNotFound();
        const video = playlistVideos[idx];
        const breadcrumbs = [
          { label: "الرئيسية", route: "#/" },
          { label: "مختارات", route: "#/selections" },
          { label: playlist.title, route: `#/selections/${playlist.id}` },
          { label: video.title }
        ];
        const prevItem = idx > 0 ? playlistVideos[idx - 1] : null;
        const nextItem = idx < playlistVideos.length - 1 ? playlistVideos[idx + 1] : null;
        const otherVideos = playlistVideos.filter((v) => v.id !== video.id);
        const embedHtml = renderVideoHTML(video.youtubeId, video.title, "reveal", video.seed, false, false, video.isStaticThumb ? (video.thumbnail || video.thumb) : "", Boolean(video.isShort));
        return {
          title: `${video.title} - ${playlist.title}`,
          description: video.description || "مقطع مرئي ضمن قسم مختارات.",
          breadcrumbs,
          html: renderDetailPage({
            breadcrumbs,
            title: video.title,
            chips: [
              { label: "التاريخ", value: formatGregorian(video.date) || "—" },
              { label: "المدة", value: (video.isReal ? (video.duration || "—") : (resolveDurationSec(video, idx) > 0 ? formatDuration(resolveDurationSec(video, idx)) : (video.duration || "—"))) },
              { label: "القسم", value: "مختارات" }
            ],
            shareRoute: `/selections/${playlist.id}/${video.id}`,
            mediaHtml: `<div class="detail-media-box">${ytThumbImg(video.youtubeId || video.video || video.thumbnail || video.thumb, video.title, { fallback: video.fallbackThumb, width: 480, height: 270, main: true, loading: "eager", fetchpriority: "high", style: `width:100%;height:100%;aspect-ratio:16/9;${video.isShort ? "object-fit:contain;object-position:center;background:#3E2A1E;" : "object-fit:cover;object-position:center;"}` })}</div>`,
            primaryMediaHtml: embedHtml,
            textTitle: (video.description && video.description.trim()) ? "وصف الفيديو" : "", paragraphs: (video.description && video.description.trim()) ? [video.description] : [],
            asideTitle: "المزيد من هذه القائمة",
            asideAriaLabel: "المزيد من هذه القائمة",
            asideItems: otherVideos.slice(0, 4).map((v) => ({
              route: `#/selections/${playlist.id}/${v.id}`,
              thumb: v.thumb,
              fallbackThumb: v.fallbackThumb,
              durationSec: v.durationSec,
              isShort: Boolean(v.isShort),
              title: v.title
            })),
            prevItem: null,
            nextItem: null,
            baseRoute: ""
          })
        };
      }

      function renderCollectionList(opts) {
        const { eyebrow, title, items, baseRoute, pageParam } = opts;
        const parsedPage = Math.max(1, Number.parseInt(pageParam, 10) || 1);
        const isSelections = baseRoute === "/selections";
        const isPrograms = baseRoute === "/programs";
        const isQuestions = baseRoute === "/questions";
        const listHtml = isPrograms
          ? `<div class="poster-grid" data-two-row-grid data-grid-kind="poster">${items.map((p, i) => renderPosterCard({
              route: `#${baseRoute}/${p.id}`,
              thumb: p.thumb,
              fallbackThumb: p.fallbackThumb,
              title: p.title,
              date: p.date,
              durationSec: p.durationSec,
              highRes: true
            }, i, { isListPage: true })).join("")}</div>`
          : isQuestions
            ? `<div class="qa-grid" data-two-row-grid data-grid-kind="qa">${items.map((q, i) => renderQaBubbleCard(q, i, { isListPage: true })).join("")}</div>`
            : isSelections
              ? `<div class="pick-grid" data-selections-grid data-two-row-grid data-grid-kind="pick">${items.map((s, i) => renderPickCard(s, i, { isListPage: true })).join("")}</div>`
              : `<div class="compact-grid" data-two-row-grid data-grid-kind="compact">
                  ${items.map((item, i) => renderCard({
                    route: `#${baseRoute}/${item.id}`,
                    thumb: item.thumb,
                    fallbackThumb: item.fallbackThumb,
                    title: item.title,
                    date: item.date,
                    durationSec: item.durationSec,
                    collectionIndex: i,
                    kind: "play",
                    mode: "meta",
                    compact: true,
                    revealIndex: i,
                    loading: i === 0 ? "eager" : "lazy",
                    fetchpriority: i === 0 ? "high" : "low"
                  })).join("")}
                </div>`;
        const breadcrumbs = [{ label: "الرئيسية", route: "#/" }, { label: title }];
        return {
          title,
          breadcrumbs,
          html: `
            ${renderInnerHero(title, "", breadcrumbs)}
            <section class="section ornament" data-two-row-archive data-base-route="${escHtml(baseRoute)}">
              <div class="container">
                ${renderSectionHeader(eyebrow, title)}
                ${listHtml}
                <div class="pagination-wrap" data-two-row-pagination data-pagination-label="${escHtml(`ترقيم صفحات ${title}`)}" data-initial-page="${parsedPage}" hidden></div>
              </div>
            </section>
            ${renderBelalBanner()}
            ${renderFooter()}`
        };
      }

      function renderCollectionDetails(opts) {
        const { items, id, baseRoute, textTitle, sectionTitle, asideTitle = "مواد أخرى" } = opts;
        const idx = Math.max(0, items.findIndex((it) => it.id === Number(id)));
        const item = items[idx] || items[0];
        const navMatch = NAV_ITEMS.find((n) => n.path === baseRoute);
        const parentLabel = sectionTitle || (navMatch && navMatch.label) || "";
        const breadcrumbs = [
          { label: "الرئيسية", route: "#/" },
          { label: parentLabel, route: `#${baseRoute}` },
          { label: item.title }
        ];
        const resolvedDurationSec = resolveDurationSec(item, idx);
        const durationText = resolvedDurationSec > 0 ? formatDuration(resolvedDurationSec) : "—";
        const otherItems = items
          .filter((it) => it.id !== item.id)
          .slice()
          .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

        return {
          title: item.title,
          breadcrumbs,
          html: renderDetailPage({
            breadcrumbs,
            title: item.title,
            chips: [
              { label: "التاريخ", value: formatGregorian(item.date) || "—" },
              { label: "المدة", value: durationText },
              { label: "القسم", value: parentLabel || "—" }
            ],
            mediaHtml: `<div class="detail-media-box">${ytThumbImg(item.thumb, item.title, { fallback: demoArt(item.seed || 1, "arch"), main: true, loading: "eager", fetchpriority: "high" })}</div>`,
            primaryMediaHtml: renderVideoHTML(item.video, item.title, "reveal", item.seed, false),
            textTitle,
            paragraphs: item.text,
            asideTitle,
            asideAriaLabel: asideTitle,
            asideItems: otherItems.slice(0, 4).map((it) => ({
              route: `#${baseRoute}/${it.id}`,
              thumb: it.thumb,
              fallbackThumb: it.fallbackThumb,
              durationSec: it.durationSec,
              title: it.title
            }))
          })
        };
      }

      function renderProgramDetails(id) {
        const items = DATA.programs;
        const idx = Math.max(0, items.findIndex((p) => p.id === Number(id)));
        const item = items[idx] || items[0];
        const breadcrumbs = [
          { label: "الرئيسية", route: "#/" },
          { label: "البرامج", route: "#/programs" },
          { label: item.title }
        ];
        const resolvedDurationSec = resolveDurationSec(item, idx);
        const durationText = resolvedDurationSec > 0 ? formatDuration(resolvedDurationSec) : "—";
        const otherPrograms = items
          .filter((p) => p.id !== item.id)
          .slice()
          .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

        return {
          title: item.title,
          breadcrumbs,
          html: renderDetailPage({
            breadcrumbs,
            title: item.title,
            chips: [
              { label: "التاريخ", value: formatGregorian(item.date) || "—" },
              { label: "المدة", value: durationText },
              { label: "القسم", value: "البرامج" }
            ],
            mediaHtml: `<div class="detail-media-box">${ytThumbImg(item.thumb, item.title, { fallback: demoArt(item.seed || 1, "arch"), main: true, loading: "eager", fetchpriority: "high" })}</div>`,
            primaryMediaHtml: renderVideoHTML(item.video, item.title, "reveal", item.seed, false),
            textTitle: "نص البرنامج",
            paragraphs: item.text,
            asideTitle: "برامج أخرى",
            asideAriaLabel: "برامج أخرى",
            asideItems: otherPrograms.slice(0, 4).map((p) => ({
              route: `#/programs/${p.id}`,
              thumb: p.thumb,
              fallbackThumb: p.fallbackThumb,
              durationSec: p.durationSec,
              title: p.title
            }))
          })
        };
      }

      function renderContactPage() {
        const breadcrumbs = [{ label: "الرئيسية", route: "#/" }, { label: "تواصل معنا" }];
        return {
          title: "تواصل معنا",
          breadcrumbs,
          html: `
            ${renderInnerHero("تواصل معنا", "", breadcrumbs)}
            ${renderContactSection("راسلنا", "تواصل معنا", true, true)}
            ${renderBelalBanner()}
            ${renderFooter()}`
        };
      }

      function getArticleReadingTimeLabel(body) {
        const blocks = Array.isArray(body) ? body : [];
        const allText = blocks.map((b) => {
          if (!b) return "";
          if (b.type === "list" && Array.isArray(b.items)) return b.items.join(" ");
          return b.text || "";
        }).join(" ").trim();
        const words = allText ? allText.split(/\s+/).filter(Boolean).length : 0;
        const minutes = Math.max(1, Math.round(words / 180));
        return `${formatMinutesArabic(minutes)} للقراءة`;
      }

      function getArticleReadingTimeNumericLabel(body) {
        const blocks = Array.isArray(body) ? body : [];
        const allText = blocks.map((b) => {
          if (!b) return "";
          if (b.type === "list" && Array.isArray(b.items)) return b.items.join(" ");
          return b.text || "";
        }).join(" ").trim();
        const words = allText ? allText.split(/\s+/).filter(Boolean).length : 0;
        const minutes = Math.max(1, Math.round(words / 180));
        const unit = minutes >= 3 && minutes <= 10 ? "دقائق" : "دقيقة";
        return `${arNumberFormat.format(minutes)} ${unit} للقراءة`;
      }

      function buildArticlesHash(page) {
        return page > 1 ? `#/articles?page=${page}` : "#/articles";
      }

      function getArticlesListState(pageParam) {
        const filtered = DATA.articles;
        const perPage = Math.max(1, Number(CONFIG.articlesPerPage) || 8);
        const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
        const trimmedPage = String(pageParam == null ? "" : pageParam).trim();
        const parsedPage = /^\d+$/.test(trimmedPage) ? Number.parseInt(trimmedPage, 10) : NaN;
        const currentPage = Number.isInteger(parsedPage) && parsedPage >= 1 && parsedPage <= totalPages ? parsedPage : 1;
        const startIdx = (currentPage - 1) * perPage;
        const endIdx = Math.min(startIdx + perPage, filtered.length);
        const visibleArticles = filtered.slice(startIdx, endIdx);
        return {
          filtered,
          perPage,
          totalPages,
          currentPage,
          startIdx,
          endIdx,
          visibleArticles
        };
      }

      function renderArticleVCard(article, index, isPageSwap) {
        const route = `#/blog/${article.id}`;
        const resolvedFallback = article.fallbackThumb || demoArt(article.seed || 801, "arch");
        const badgeParts = article.date ? formatDateBadgeParts(article.date) : null;
        const badgeHtml = badgeParts
          ? `<div class="article-vcard-badge" aria-hidden="true">
              <span class="article-vcard-badge-day">${escHtml(badgeParts.day)}</span>
              <span class="article-vcard-badge-my">${escHtml(badgeParts.monthYear)}</span>
            </div>`
          : "";
        const readingTimeLabel = getArticleReadingTimeNumericLabel(article.body);
        const staggerDelay = Math.min(index, 7) * 40;
        const isFirstCard = !isPageSwap && index === 0;
        const isAboveFold = !isPageSwap && index < 4;
        const motionClass = isPageSwap ? "article-vcard--enter" : (isAboveFold ? "" : "reveal");
        const motionStyle = isPageSwap
          ? `style="--enter-delay:${staggerDelay}ms"`
          : (isAboveFold ? "" : `style="transition-delay:${staggerDelay}ms"`);

        return `
          <a href="${escHtml(route)}" class="article-vcard${motionClass ? ` ${motionClass}` : ""}"${motionStyle ? ` ${motionStyle}` : ""}>
            <div class="article-vcard-media">
              ${blogImg(article.thumb, article.title, { fallback: resolvedFallback, loading: isAboveFold ? "eager" : "lazy", fetchpriority: isFirstCard ? "high" : (isAboveFold ? "" : "low") })}
              ${badgeHtml}
            </div>
            <div class="article-vcard-body">
              <h2 class="article-vcard-title clamp clamp-2">${escText(article.title)}</h2>
              <p class="article-vcard-excerpt clamp clamp-1">${escText(article.excerpt)}</p>
              <div class="article-vcard-footer">
                <span class="article-vcard-time" aria-label="${escHtml(`مدة القراءة: ${readingTimeLabel}`)}">
                  <span class="clock-icon" aria-hidden="true">${ICONS.clock}</span>
                  <span>${escHtml(readingTimeLabel)}</span>
                </span>
                <span class="article-vcard-cta">
                  <span>اقرأ المقال</span>
                  <span class="article-vcard-cta-arrow" aria-hidden="true">${ICONS.arrowLeft}</span>
                </span>
              </div>
            </div>
          </a>`;
      }

      function renderPagination(current, total) {
        if (total < 1) return "";
        const visiblePages = Array.from(new Set(
          [1, current - 1, current, current + 1, total].filter((p) => p >= 1 && p <= total)
        )).sort((a, b) => a - b);

        const pageItemsHtml = [];
        for (let i = 0; i < visiblePages.length; i++) {
          const p = visiblePages[i];
          if (i > 0 && p - visiblePages[i - 1] > 1) {
            pageItemsHtml.push(`<span class="articles-page-ellipsis" aria-hidden="true">…</span>`);
          }
          const isActive = p === current;
          pageItemsHtml.push(`<button type="button" class="articles-page-btn articles-page-btn--num${isActive ? " is-active" : ""}" data-articles-page-num="${p}" aria-label="${escHtml(`الصفحة ${arNumberFormat.format(p)}`)}"${isActive ? ' aria-current="page"' : ""}>${escHtml(arNumberFormat.format(p))}</button>`);
        }

        const prevDisabled = current <= 1;
        const nextDisabled = current >= total;
        const prevBtnHtml = `<button type="button" class="articles-page-btn articles-page-btn--nav" data-articles-page-num="${Math.max(1, current - 1)}" aria-label="الصفحة السابقة"${prevDisabled ? ' disabled aria-disabled="true"' : ""}>${ICONS.arrowRight}</button>`;
        const nextBtnHtml = `<button type="button" class="articles-page-btn articles-page-btn--nav" data-articles-page-num="${Math.min(total, current + 1)}" aria-label="الصفحة التالية"${nextDisabled ? ' disabled aria-disabled="true"' : ""}>${ICONS.arrowLeft}</button>`;
        const mobileStatusHtml = `<span class="articles-page-mobile-status">صفحة ${escHtml(arNumberFormat.format(current))} من ${escHtml(arNumberFormat.format(total))}</span>`;

        return `
          <nav class="articles-pagination" aria-label="ترقيم الصفحات">
            ${prevBtnHtml}
            ${pageItemsHtml.join("")}
            ${mobileStatusHtml}
            ${nextBtnHtml}
          </nav>`;
      }

      function renderArticlesPaginationSection(state) {
        if (state.filtered.length === 0) return "";
        return `
          <div class="articles-pagination-section">
            ${renderPagination(state.currentPage, state.totalPages)}
          </div>`;
      }

      function renderArticlesGridHtml(state, isPageSwap) {
        if (!state.visibleArticles.length) {
          return `<p class="articles-empty">لا توجد مقالات في هذا التصنيف بعد</p>`;
        }
        return `
          <div class="article-vgrid">
            ${state.visibleArticles.map((article, i) => renderArticleVCard(article, i, isPageSwap)).join("")}
          </div>`;
      }

      function renderMagazineFeaturedCard(article, index) {
        const delay = index * 80;
        const route = `#/blog/${article.id}`;
        const resolvedFallback = article.fallbackThumb || demoArt(article.seed || 801, "arch");
        const badgeParts = article.date ? formatDateBadgeParts(article.date) : null;
        const badgeHtml = badgeParts
          ? `<div class="article-card-date-badge" aria-hidden="true">
              <span class="article-card-date-day">${escHtml(badgeParts.day)}</span>
              <span class="article-card-date-my">${escHtml(badgeParts.monthYear)}</span>
            </div>`
          : "";
        const readingTimeLabel = getArticleReadingTimeLabel(article.body);

        return `
          <a href="${escHtml(route)}" class="article-card article-card--featured reveal" style="transition-delay:${delay}ms">
            <div class="article-card-media">
              <div class="article-card-media-frame">
                ${blogImg(article.thumb, article.title, { fallback: resolvedFallback, loading: "lazy", fetchpriority: "low" })}
              </div>
              ${badgeHtml}
            </div>
            <div class="article-card-body">
              <h3 class="article-card-title clamp clamp-2">${escText(article.title)}</h3>
              <p class="article-card-excerpt clamp clamp-1">${escText(article.excerpt)}</p>
              <div class="article-card-meta">
                <span class="article-card-reading" aria-label="${escHtml(`مدة القراءة: ${readingTimeLabel}`)}">
                  <span class="clock-icon" aria-hidden="true">${ICONS.clock}</span>
                  <span>${escHtml(readingTimeLabel)}</span>
                </span>
                <span class="article-card-readmore">
                  <span>اقرأ المقال</span>
                  <span class="article-card-readmore-arrow" aria-hidden="true">${ICONS.arrowLeft}</span>
                </span>
              </div>
            </div>
          </a>`;
      }

      function renderMagazineSmallCard(article, index) {
        const delay = index * 80;
        const route = `#/blog/${article.id}`;
        const resolvedFallback = article.fallbackThumb || demoArt(article.seed || (801 + index), "arch");
        const dateText = article.date ? formatGregorian(article.date) : "";
        const readingTimeLabel = getArticleReadingTimeLabel(article.body);

        return `
          <a href="${escHtml(route)}" class="article-card article-card--small reveal" style="transition-delay:${delay}ms">
            <div class="article-card-media">
              <div class="article-card-media-frame">
                ${blogImg(article.thumb, article.title, { fallback: resolvedFallback, loading: "lazy", fetchpriority: "low" })}
              </div>
            </div>
            <div class="article-card-body">
              <h3 class="article-card-title clamp clamp-2">${escText(article.title)}</h3>
              <div class="article-card-small-meta">
                ${dateText ? `<span>${escHtml(dateText)}</span>` : ""}
                ${dateText && readingTimeLabel ? `<span aria-hidden="true">·</span>` : ""}
                ${readingTimeLabel ? `<span aria-label="${escHtml(`مدة القراءة: ${readingTimeLabel}`)}">${escHtml(readingTimeLabel)}</span>` : ""}
              </div>
            </div>
          </a>`;
      }

      function renderHomeArticlesMagazine() {
        const articles = DATA.articles.slice(0, 5);
        if (!articles.length) return "";
        const featured = articles[0];
        const side = articles.slice(1, 5);
        const stackStyle = side.length < 4 ? ` style="--stack-rows:${side.length}"` : "";
        return `
          <div class="magazine-grid">
            ${renderMagazineFeaturedCard(featured, 0)}
            ${side.length ? `<div class="magazine-stack"${stackStyle}>${side.map((article, idx) => renderMagazineSmallCard(article, idx + 1)).join("")}</div>` : ""}
          </div>`;
      }

      function renderBlogList(_catParam, pageParam) {
        const parsedPage = Math.max(1, Number.parseInt(pageParam, 10) || 1);
        const breadcrumbs = [{ label: "الرئيسية", route: "#/" }, { label: "المقالات" }];
        const gridHtml = DATA.articles.length
          ? `<div class="article-vgrid" data-two-row-grid data-grid-kind="books">${DATA.articles.map((article, i) => renderArticleVCard(article, i, false)).join("")}</div>`
          : `<p class="articles-empty">لا توجد مقالات في هذا التصنيف بعد</p>`;
        return {
          title: "المقالات",
          breadcrumbs,
          html: `
            ${renderInnerHero("المقالات", "", breadcrumbs)}
            <section class="section ornament" data-two-row-archive data-base-route="/blog">
              <div class="container">
                <div class="articles-region" data-articles-region tabindex="-1" role="region" aria-label="قائمة المقالات">
                  ${gridHtml}
                </div>
                <div class="pagination-wrap" data-two-row-pagination data-pagination-label="ترقيم صفحات المقالات" data-initial-page="${parsedPage}" hidden></div>
              </div>
            </section>
            ${renderBelalBanner()}
            ${renderContactSection("راسلنا", "تواصل معنا")}
            ${renderFooter()}`
        };
      }

      function renderRelatedBlogCard(rel, index) {
        const route = `#/blog/${rel.id}`;
        const delay = Math.min(index, 5) * 80;
        const resolvedFallback = rel.fallbackThumb || demoArt(rel.seed || 801, "arch");
        const readingTimeLabel = getArticleReadingTimeLabel(rel.body);
        return `
          <article class="lesson-card reveal" style="transition-delay:${delay}ms" data-card-route="${escHtml(route)}">
            <div class="lesson-card-media">
              <div class="lesson-card-media-frame lesson-card-media-frame--clean">
                ${blogImg(rel.thumb, rel.title, { fallback: resolvedFallback, loading: "lazy", fetchpriority: "low" })}
              </div>
            </div>
            <div class="lesson-card-body">
              <h3 class="lesson-card-title clamp clamp-2"><a href="${escHtml(route)}">${escText(rel.title)}</a></h3>
              <div class="lesson-card-meta">
                <span class="meta-text duration-with-icon" aria-label="${escHtml(`مدة القراءة: ${readingTimeLabel}`)}">
                  <span class="clock-icon" aria-hidden="true">${ICONS.clock}</span>
                  <span class="duration-text">${escHtml(readingTimeLabel)}</span>
                </span>
              </div>
            </div>
          </article>`;
      }

      function renderBlogDetails(id) {
        const idx = DATA.articles.findIndex((a) => a.id === Number(id));
        if (idx < 0) return renderBlogList("all", "1");
        const article = DATA.articles[idx];
        const readingTimeLabel = getArticleReadingTimeLabel(article.body);
        const formattedDate = formatGregorian(article.date);
        const formattedUpdatedDate = formatGregorian(article.updatedDate || article.date);
        const featuredFallback = demoArt(article.seed || 801, "arch");
        const featuredSrc = article.image || featuredFallback;
        const breadcrumbs = [
          { label: "الرئيسية", route: "#/" },
          { label: "المقالات", route: "#/blog" },
          { label: article.title }
        ];

        const metaChips = [
          { label: "مدة القراءة", value: readingTimeLabel },
          { label: "تاريخ النشر", value: formattedDate },
          { label: "تاريخ التعديل", value: formattedUpdatedDate }
        ];

        const tocSections = [];
        let secCounter = 0;
        const blocksHtml = (article.body || []).map((block, i) => {
          const delay = Math.min(i, 5) * 80;
          if (block.type === "h2") {
            secCounter += 1;
            const secId = `blog-sec-${secCounter}`;
            const rawHeading = block.text || "";
            const tocTitle = rawHeading.replace(/^(?:أولًا|أولا|ثانيًا|ثانيا|ثالثًا|ثالثا|رابعًا|رابعا|خامسًا|خامسا|سادسًا|سادسا)\s*[:：\-–—]\s*/, "").trim() || rawHeading;
            tocSections.push({ id: secId, title: tocTitle });
            return `<h2 id="${secId}" class="blog-article-h2 reveal" style="transition-delay:${delay}ms">${escHtml(rawHeading)}</h2>`;
          }
          if (block.type === "quote") {
            return `<blockquote class="blog-article-quote reveal" style="transition-delay:${delay}ms">${escHtml(block.text || "")}</blockquote>`;
          }
          if (block.type === "list") {
            const items = Array.isArray(block.items) ? block.items : [];
            const itemsHtml = items.map((item) => `<li><span>${escHtml(item)}</span></li>`).join("");
            return `<ul class="blog-article-list reveal" style="transition-delay:${delay}ms">${itemsHtml}</ul>`;
          }
          return `<p class="blog-article-p reveal" style="transition-delay:${delay}ms">${escHtml(block.text || "")}</p>`;
        }).join("");

        const sameCat = DATA.articles.filter((a) => a.id !== article.id && a.category.slug === article.category.slug);
        const otherCat = DATA.articles.filter((a) => a.id !== article.id && a.category.slug !== article.category.slug);
        const relatedArticles = [...sameCat, ...otherCat].slice(0, 3);

        const outlineHtml = tocSections.length
          ? `<aside class="book-chapters-card reveal">
              <h2 class="book-card-heading">محتوي المقالة</h2>
              <div class="toc-scroll is-short" tabindex="0" role="region" aria-label="محتوي المقالة">
                <ol class="chapters-list">
                  ${tocSections.map((sec, sIdx) => `
                    <li>
                      <button type="button" class="chapter-jump-btn" data-scroll-target="${escHtml(sec.id)}">
                        <span class="chapter-num" aria-hidden="true">${arNumberFormat.format(sIdx + 1)}</span>
                        <span class="chapter-title">${escHtml(sec.title)}</span>
                      </button>
                    </li>`).join("")}
                </ol>
              </div>
            </aside>`
          : "";

        return {
          title: article.title,
          breadcrumbs,
          html: `
            <section class="book-detail-hero has-pattern">
              <div class="container">
                <div class="book-detail-hero-inner">
                  <div class="book-detail-info">
                    ${renderBreadcrumb(breadcrumbs)}
                    <h1>${escText(article.title)}</h1>
                    ${renderSectionDivider("book-detail-divider")}
                    <div class="book-info-chips">
                      ${metaChips.map((chip, i) => `
                        <div class="book-info-chip reveal" style="transition-delay:${i * 70}ms">
                          <span class="book-info-chip-label">${escHtml(chip.label)}</span>
                          <span class="book-info-chip-val">${escHtml(chip.value)}</span>
                        </div>`).join("")}
                    </div>
                  </div>
                  <div class="book-detail-mockup-wrap blog-hero-visual-wrap">
                    <span class="book-detail-glow" aria-hidden="true"></span>
                    <figure class="blog-hero-frame r-leaf">
                      ${blogImg(featuredSrc, article.title, { fallback: featuredFallback, main: true, loading: "eager", fetchpriority: "high", sizes: "(max-width: 640px) 100vw, 640px" })}
                    </figure>
                  </div>
                </div>
              </div>
            </section>

            <section class="section book-detail-main ornament">
              <div class="container">
                <div class="book-detail-layout">
                  <div class="book-detail-primary">
                    <figure class="blog-primary-media reveal">
                      ${blogImg(featuredSrc, article.title, { fallback: featuredFallback, loading: "lazy", fetchpriority: "low", sizes: "(max-width: 640px) 100vw, 640px" })}
                    </figure>
                    <article class="book-content-card reveal">
                      <div class="blog-article-body">
                        ${blocksHtml}
                      </div>
                      <div class="blog-share-row">
                        <span class="blog-share-label">شارك المقال</span>
                        <button type="button" class="btn btn-outline" data-share-route="#/blog/${article.id}">
                          ${ICONS.link}
                          <span class="btn__label">نسخ الرابط</span>
                        </button>
                      </div>
                    </article>
                  </div>
                  <div class="book-detail-aside">
                    ${outlineHtml}
                    <div class="book-related-section reveal">
                      ${renderSectionHeader("", "مقالات ذات صلة", true)}
                      <div class="lesson-list">
                        ${relatedArticles.map((rel, i) => renderRelatedBlogCard(rel, i)).join("")}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            ${renderBelalBanner()}
            ${renderContactSection("راسلنا", "تواصل معنا")}
            ${renderFooter()}`
        };
      }

      let articlesPageState = { page: 1 };

      function syncArticlesPartialView(root, _catParam, pageParam, opts = {}) {
        const archive = root.querySelector("[data-articles-archive]");
        const region = root.querySelector("[data-articles-region]");
        const paginationWrap = root.querySelector("[data-articles-pagination-wrap]");
        if (!archive || !region || !paginationWrap) return false;

        const state = getArticlesListState(pageParam);
        articlesPageState = { page: state.currentPage };

        region.innerHTML = renderArticlesGridHtml(state, true);
        paginationWrap.innerHTML = renderArticlesPaginationSection(state);
        bindImageFallbacks(region);

        if (opts.pushHistory) {
          const nextHash = buildArticlesHash(state.currentPage);
          if (location.hash !== nextHash) {
            try {
              history.pushState(null, "", nextHash);
            } catch {
              location.hash = nextHash;
            }
          }
          lastHandledLocationHash = location.hash || "#/";
        }

        if (opts.scrollAndFocus) {
          const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          if (typeof archive.scrollIntoView === "function") {
            archive.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
          }
          if (typeof region.focus === "function") {
            region.focus({ preventScroll: true });
          }
        }
        return true;
      }

      function initArticlesList(root, route) {
        const archive = root.querySelector("[data-articles-archive]");
        const paginationWrap = root.querySelector("[data-articles-pagination-wrap]");
        if (!archive || !paginationWrap) return;

        const initial = getArticlesListState(
          route && route.query ? route.query.get("page") || "1" : "1"
        );
        articlesPageState = { page: initial.currentPage };

        paginationWrap.addEventListener("click", (e) => {
          const btn = e.target.closest("[data-articles-page-num]");
          if (!btn || btn.disabled || btn.getAttribute("aria-disabled") === "true") return;
          const targetPage = Number.parseInt(btn.getAttribute("data-articles-page-num") || "", 10);
          if (!Number.isInteger(targetPage) || targetPage < 1 || targetPage === articlesPageState.page) return;
          syncArticlesPartialView(root, null, String(targetPage), { pushHistory: true, scrollAndFocus: true });
        });
      }

      function initBlogSectionJump(root) {
        root.querySelectorAll("[data-scroll-target]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-scroll-target");
            const targetEl = targetId ? document.getElementById(targetId) : null;
            if (!targetEl) return;
            const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const top = targetEl.getBoundingClientRect().top + window.scrollY - 96;
            window.scrollTo({ top: Math.max(0, top), behavior: reduced ? "auto" : "smooth" });
          });
        });
      }

      /* Interactive Initializers */
      let revealObserver = null;
      function initReveal(root) {
        if (revealObserver) revealObserver.disconnect();
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const els = root.querySelectorAll(".reveal");
        if (reduced || typeof IntersectionObserver === "undefined") {
          els.forEach((el) => el.classList.add("revealed"));
          return;
        }
        revealObserver = new IntersectionObserver((entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
        els.forEach((el) => revealObserver.observe(el));
      }

      let timelineObserver = null;
      function initTimelines(root) {
        if (timelineObserver) timelineObserver.disconnect();
        const timelines = root.querySelectorAll("[data-timeline-animate]");
        if (!timelines.length) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced || typeof IntersectionObserver === "undefined") {
          timelines.forEach((el) => el.classList.add("is-visible", "is-settled"));
          return;
        }
        timelineObserver = new IntersectionObserver((entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = entry.target;
              target.classList.add("is-visible");
              obs.unobserve(target);
              window.setTimeout(() => {
                if (target.isConnected) target.classList.add("is-settled");
              }, 1050);
            }
          });
        }, { threshold: 0.25 });
        timelines.forEach((el) => timelineObserver.observe(el));
      }

      function bindCardClicks(root) {
        root.querySelectorAll("[data-share-route]").forEach((btn) => {
          if (btn.dataset.shareBound) return;
          btn.dataset.shareBound = "1";
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            e.preventDefault();
            const directUrl = btn.getAttribute("data-share-url");
            const shareTitle = btn.getAttribute("data-share-title") || "";
            if (directUrl) {
              if (navigator.share) {
                navigator.share({ title: shareTitle, url: directUrl }).catch(() => {});
              } else {
                copyDirectUrl(directUrl);
              }
            } else {
              const route = btn.getAttribute("data-share-route");
              if (route) copyUrl(route);
            }
          });
        });

        root.querySelectorAll("[data-card-route]").forEach((card) => {
          if (card.dataset.cardBound) return;
          card.dataset.cardBound = "1";
          const go = () => {
            const route = card.getAttribute("data-card-route");
            if (route) location.hash = route;
          };
          card.addEventListener("click", (e) => {
            if (e.target.closest("[data-share-route], a")) return;
            go();
          });
          card.addEventListener("keydown", (e) => {
            if ((e.key === "Enter" || e.key === " ") && !e.target.closest("[data-share-route], a")) {
              e.preventDefault();
              go();
            }
          });
        });
      }

      let activeCarouselCleanups = [];
      function initAutoCarousel(rootEl, options = {}) {
        const wrap = rootEl && rootEl.matches && rootEl.matches("[data-carousel]")
          ? rootEl
          : (rootEl ? rootEl.querySelector("[data-carousel]") : null);
        if (!wrap) return null;

        const viewport = wrap.querySelector(".carousel-viewport");
        const track = wrap.querySelector("[data-carousel-track]");
        const controls = wrap.querySelector(".carousel-controls");
        const dotsWrap = wrap.querySelector("[data-carousel-dots]");
        if (!track || !dotsWrap) return null;

        const isPaged = wrap.hasAttribute("data-carousel-paged");
        const cardSelector = ":scope > .card:not([data-carousel-clone]), :scope > .poster-card:not([data-carousel-clone]), :scope > .pick-card:not([data-carousel-clone]), :scope > .series-card-slot:not([data-carousel-clone])";
        const allCardSelector = ":scope > .card, :scope > .poster-card, :scope > .pick-card, :scope > .series-card-slot";
        const origCards = Array.from(track.querySelectorAll(cardSelector));
        if (!origCards.length) return null;

        origCards.forEach((c) => {
          c.classList.add("revealed");
          c.style.transitionDelay = "0ms";
        });

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const origCount = origCards.length;
        const rawDelay = options.startDelay !== undefined ? options.startDelay : wrap.getAttribute("data-start-delay");
        const startDelay = Math.max(0, Number(rawDelay) || 0);

        let index = 0;
        let isCarousel = false;
        let intervalId = null;
        let delayTimeout = null;
        let resumeTimeout = null;
        let resizeTimer = null;
        let isHovered = false;
        let isFocused = false;
        let allCards = origCards.slice();
        let lastMetrics = null;

        function getMetrics() {
          const w = window.innerWidth;
          const visibleCards = isPaged
            ? (w >= 1024 ? 4 : (w >= 640 ? 2 : 1))
            : (w >= 1024 ? 4 : (w >= 640 ? 3 : 2));
          const style = getComputedStyle(track);
          const gap = parseFloat(style.columnGap || style.gap) || (isPaged ? 24 : (w >= 1024 ? 20 : (w >= 640 ? 16 : 12)));
          const vpEl = viewport || track;
          const vpStyle = getComputedStyle(vpEl);
          const padH = isPaged
            ? (parseFloat(vpStyle.paddingLeft) || 0) + (parseFloat(vpStyle.paddingRight) || 0)
            : 0;
          const trackWidth = Math.max(0, vpEl.getBoundingClientRect().width - padH);
          const cardWidth = Math.max(0, (trackWidth - (visibleCards - 1) * gap) / visibleCards);
          return { visibleCards, gap, cardWidth, step: cardWidth + gap };
        }

        function clearClones() {
          track.querySelectorAll("[data-carousel-clone]").forEach((cl) => cl.remove());
          allCards = origCards.slice();
        }

        function buildClones(visibleCards) {
          clearClones();
          if (reducedMotion || origCount <= visibleCards) return;
          const cloneCount = Math.min(visibleCards, origCount);
          for (let i = 0; i < cloneCount; i++) {
            const clone = origCards[i].cloneNode(true);
            clone.setAttribute("aria-hidden", "true");
            clone.setAttribute("tabindex", "-1");
            clone.setAttribute("data-carousel-clone", "true");
            clone.removeAttribute("data-card-bound");
            clone.querySelectorAll("[data-share-bound]").forEach((el) => el.removeAttribute("data-share-bound"));
            clone.querySelectorAll("[data-fallback-bound]").forEach((el) => el.removeAttribute("data-fallback-bound"));
            clone.classList.add("revealed");
            clone.style.transitionDelay = "0ms";
            clone.querySelectorAll("a, button, [tabindex]").forEach((el) => {
              el.setAttribute("tabindex", "-1");
              el.setAttribute("aria-hidden", "true");
            });
            track.appendChild(clone);
          }
          allCards = Array.from(track.querySelectorAll(allCardSelector));
          bindImageFallbacks(track);
          bindCardClicks(track);
        }

        function applyCardWidths(cardWidth) {
          allCards.forEach((c) => {
            c.style.flex = `0 0 ${cardWidth}px`;
          });
        }

        function buildDots(visibleCards) {
          if (origCount <= visibleCards) {
            dotsWrap.innerHTML = "";
            if (controls) controls.hidden = true;
            return;
          }
          if (controls) controls.hidden = false;
          dotsWrap.removeAttribute("aria-hidden");
          const count = isPaged
            ? Math.ceil(origCount / visibleCards)
            : Math.max(1, origCount - visibleCards + 1);
          dotsWrap.innerHTML = Array.from({ length: count }, (_, idx) =>
            `<button type="button" class="carousel-dot ${idx === 0 ? "active" : ""}" data-carousel-dot="${idx}" aria-label="الانتقال إلى الشريحة ${idx + 1}" aria-pressed="${idx === 0 ? "true" : "false"}"></button>`
          ).join("");
        }

        function updateDots(knownVisibleCards) {
          const dots = dotsWrap.children;
          const count = dots.length;
          if (!count) return;
          const visibleCards = knownVisibleCards || (lastMetrics ? lastMetrics.visibleCards : getMetrics().visibleCards);
          const active = isPaged
            ? Math.floor((index % origCount) / visibleCards) % count
            : (index % origCount) % count;
          for (let i = 0; i < count; i++) {
            const isActive = i === active;
            dots[i].classList.toggle("active", isActive);
            dots[i].setAttribute("aria-pressed", isActive ? "true" : "false");
          }
        }

        function snapToZero() {
          track.style.transition = "none";
          index = 0;
          track.style.transform = isCarousel && !reducedMotion ? "translateX(0px)" : "";
          requestAnimationFrame(() => { track.style.transition = ""; });
        }

        function stopTimer() {
          if (delayTimeout) {
            clearTimeout(delayTimeout);
            delayTimeout = null;
          }
          if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
          }
          if (resumeTimeout) {
            clearTimeout(resumeTimeout);
            resumeTimeout = null;
          }
        }

        function advance() {
          if (!isCarousel || reducedMotion || document.hidden || isHovered || isFocused) return;
          const { visibleCards, step } = lastMetrics || getMetrics();
          if (index >= origCount) {
            snapToZero();
          }
          if (isPaged) {
            const nextIdx = index + visibleCards;
            index = nextIdx >= origCount ? origCount : nextIdx;
          } else {
            index += 1;
          }
          track.style.transform = `translateX(${index * step}px)`;
          updateDots(visibleCards);
        }

        function goTo(targetIdx) {
          if (!isCarousel || reducedMotion) return;
          const count = dotsWrap.children.length;
          if (!count) return;
          const { visibleCards, step } = lastMetrics || getMetrics();
          const nextPage = Math.max(0, Math.min(Number(targetIdx) || 0, count - 1));
          stopTimer();
          if (index >= origCount) {
            snapToZero();
          }
          index = isPaged
            ? Math.min(nextPage * visibleCards, Math.max(0, origCount - visibleCards))
            : nextPage;
          track.style.transform = `translateX(${index * step}px)`;
          updateDots(visibleCards);
          if (!isHovered && !isFocused && !document.hidden) {
            scheduleResume();
          }
        }

        function startTimer(useDelay) {
          if (!isCarousel || reducedMotion || intervalId || delayTimeout || document.hidden || isHovered || isFocused) return;
          const begin = () => {
            delayTimeout = null;
            if (!isCarousel || reducedMotion || intervalId || document.hidden || isHovered || isFocused) return;
            intervalId = setInterval(advance, 3000);
          };
          if (useDelay && startDelay > 0) {
            delayTimeout = setTimeout(begin, startDelay);
          } else {
            begin();
          }
        }

        function scheduleResume() {
          if (!isCarousel || reducedMotion) return;
          if (resumeTimeout) clearTimeout(resumeTimeout);
          resumeTimeout = setTimeout(() => {
            resumeTimeout = null;
            startTimer(false);
          }, 500);
        }

        function setupLayout(useDelay) {
          stopTimer();
          const m = getMetrics();
          lastMetrics = m;
          isCarousel = origCount > m.visibleCards;
          track.classList.toggle("is-static", !isCarousel);
          buildClones(m.visibleCards);
          applyCardWidths(m.cardWidth);
          buildDots(m.visibleCards);
          snapToZero();
          updateDots(m.visibleCards);
          if (isCarousel && !reducedMotion) {
            startTimer(useDelay);
          }
        }

        function onTransitionEnd(e) {
          if (!isCarousel || reducedMotion || e.target !== track || e.propertyName !== "transform") return;
          if (index >= origCount) {
            snapToZero();
            updateDots();
          }
        }

        function onMouseEnter() {
          isHovered = true;
          stopTimer();
        }

        function onMouseLeave() {
          isHovered = false;
          if (isCarousel && !reducedMotion && !isFocused && !document.hidden) scheduleResume();
        }

        function onFocusIn() {
          isFocused = true;
          stopTimer();
        }

        function onFocusOut(e) {
          isFocused = wrap.contains(e.relatedTarget);
          if (isCarousel && !reducedMotion && !isFocused && !isHovered && !document.hidden) scheduleResume();
        }

        function onVisibilityChange() {
          if (document.hidden) {
            stopTimer();
          } else if (isCarousel && !reducedMotion && !isHovered && !isFocused) {
            startTimer(false);
          }
        }

        function onResize() {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(() => {
            setupLayout(false);
          }, 150);
        }

        function onDotClick(e) {
          const btn = e.target.closest("[data-carousel-dot]");
          if (!btn || !dotsWrap.contains(btn)) return;
          const targetIdx = Number(btn.getAttribute("data-carousel-dot"));
          if (Number.isNaN(targetIdx)) return;
          goTo(targetIdx);
        }

        let touchStartX = null;
        let touchStartY = null;
        function onTouchStart(e) {
          if (!isCarousel || reducedMotion || !e.touches || e.touches.length !== 1) return;
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        }

        function onTouchEnd(e) {
          if (touchStartX === null || !isCarousel || reducedMotion || !e.changedTouches || !e.changedTouches.length) {
            touchStartX = null;
            touchStartY = null;
            return;
          }
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dy = e.changedTouches[0].clientY - touchStartY;
          touchStartX = null;
          touchStartY = null;
          if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
          const count = dotsWrap.children.length;
          if (count <= 1) return;
          const { visibleCards } = getMetrics();
          const currentPage = isPaged
            ? Math.floor((index % origCount) / visibleCards) % count
            : (index % origCount) % count;
          const nextPage = dx > 0
            ? (currentPage + 1) % count
            : (currentPage - 1 + count) % count;
          goTo(nextPage);
        }

        setupLayout(true);

        dotsWrap.addEventListener("click", onDotClick);
        track.addEventListener("transitionend", onTransitionEnd);
        if (viewport) {
          viewport.addEventListener("touchstart", onTouchStart, { passive: true });
          viewport.addEventListener("touchend", onTouchEnd, { passive: true });
        }
        wrap.addEventListener("mouseenter", onMouseEnter);
        wrap.addEventListener("mouseleave", onMouseLeave);
        wrap.addEventListener("focusin", onFocusIn);
        wrap.addEventListener("focusout", onFocusOut);
        document.addEventListener("visibilitychange", onVisibilityChange);
        window.addEventListener("resize", onResize);

        const cleanup = () => {
          stopTimer();
          clearTimeout(resizeTimer);
          dotsWrap.removeEventListener("click", onDotClick);
          track.removeEventListener("transitionend", onTransitionEnd);
          if (viewport) {
            viewport.removeEventListener("touchstart", onTouchStart);
            viewport.removeEventListener("touchend", onTouchEnd);
          }
          wrap.removeEventListener("mouseenter", onMouseEnter);
          wrap.removeEventListener("mouseleave", onMouseLeave);
          wrap.removeEventListener("focusin", onFocusIn);
          wrap.removeEventListener("focusout", onFocusOut);
          document.removeEventListener("visibilitychange", onVisibilityChange);
          window.removeEventListener("resize", onResize);
        };
        activeCarouselCleanups.push(cleanup);
        return cleanup;
      }

      function initKhutbaCoverflow(root) {
  if (!root || !root.querySelectorAll) return;
  root.querySelectorAll("[data-khutba-cf]").forEach((wrap) => {
    const stage = wrap.querySelector("[data-khutba-cf-stage]");
    const slides = Array.from(wrap.querySelectorAll("[data-khutba-cf-slide]"));
    const controls = wrap.querySelector("[data-khutba-cf-controls]");
    const dotsWrap = wrap.querySelector("[data-khutba-cf-dots]");
    const prevBtn = wrap.querySelector("[data-khutba-cf-prev]");
    const nextBtn = wrap.querySelector("[data-khutba-cf-next]");
    const pauseBtn = wrap.querySelector("[data-khutba-cf-pause]");
    if (!stage || !slides.length) return;
    const total = slides.length;
    const reduced = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    let active = 0;
    let timer = null;
    let wcTimer = null;
    let heightRaf = null;
    let userPaused = reduced;
    let inView = false;
    let isHovered = false;
    let isFocused = false;
    let pageLoaded = document.readyState === "complete";
    let touchStartX = null;
    let touchStartY = null;
    let io = null;
    let ro = null;
    wrap.classList.add("is-enhanced");
    if (reduced) wrap.classList.add("is-reduced");
    if (controls && total > 1) controls.hidden = false;
    let maxDots = Math.min((window.innerWidth || 1280) <= 639 ? 5 : 9, total);
    let lastMaxH = 0;
    function getDotIndices() {
      if (total <= maxDots) return Array.from({ length: total }, (_, i) => i);
      const half = Math.floor(maxDots / 2);
      let start = active - half;
      if (start < 0) start = 0;
      if (start + maxDots > total) start = total - maxDots;
      return Array.from({ length: maxDots }, (_, i) => start + i);
    }
    function renderDots() {
      if (!dotsWrap) return;
      const indices = getDotIndices();
      dotsWrap.innerHTML = indices.map((idx) =>
        `<button type="button" class="khutba-cf-dot${idx === active ? " is-active" : ""}" data-cf-dot="${idx}" aria-label="الانتقال إلى الخطبة ${idx + 1}"${idx === active ? " aria-current=\"true\"" : ""}></button>`
      ).join("");
    }
    function updatePauseUI() {
      if (!pauseBtn) return;
      pauseBtn.setAttribute("aria-pressed", userPaused ? "true" : "false");
      pauseBtn.setAttribute("aria-label", userPaused ? "تشغيل" : "إيقاف التشغيل التلقائي");
      wrap.setAttribute("aria-live", userPaused ? "polite" : "off");
    }
    function syncStageHeight() {
      let maxH = 300;
      const heights = slides.map((slide) => slide.offsetHeight);
      for (let i = 0; i < heights.length; i++) {
        if (heights[i] > maxH) maxH = heights[i];
      }
      const nextH = Math.ceil(maxH) + 40;
      if (nextH !== lastMaxH) {
        lastMaxH = nextH;
        stage.style.height = nextH + "px";
      }
    }
    function scheduleStageHeight() {
      if (heightRaf !== null) window.cancelAnimationFrame(heightRaf);
      heightRaf = window.requestAnimationFrame(() => {
        heightRaf = null;
        try { syncStageHeight(); } catch {}
      });
    }
    function applyPositions(animate) {
      if (animate && !reduced) {
        slides.forEach((s) => { s.style.willChange = "transform"; });
        window.clearTimeout(wcTimer);
        wcTimer = window.setTimeout(() => {
          slides.forEach((s) => { s.style.willChange = ""; });
        }, 640);
      }
      slides.forEach((slide, i) => {
        let delta = i - active;
        if (delta > total / 2) delta -= total;
        if (delta <= -total / 2) delta += total;
        const absD = Math.abs(delta);
        const clampedD = delta > 2 ? 2 : delta < -2 ? -2 : delta;
        const isAct = delta === 0;
        const isSide = absD === 1;
        const scale = isAct ? 1 : isSide ? 0.9 : 0.8;
        const opacity = isAct ? 1 : isSide ? 1 : 0;
        const z = isAct ? 3 : isSide ? 2 : absD === 2 ? 1 : 0;
        slide.style.setProperty("--d", String(clampedD));
        slide.style.setProperty("--s", String(scale));
        slide.style.setProperty("--op", String(opacity));
        slide.style.setProperty("--z", String(z));
        slide.classList.toggle("is-active", isAct);
        slide.classList.toggle("is-next", delta === 1);
        slide.classList.toggle("is-prev", delta === -1);
        slide.classList.toggle("is-side", isSide);
        slide.classList.toggle("is-far-left", delta >= 2);
        slide.classList.toggle("is-far-right", delta <= -2);
        if (isAct) {
          slide.removeAttribute("inert");
          slide.inert = false;
          slide.setAttribute("aria-hidden", "false");
        } else {
          slide.setAttribute("inert", "");
          slide.inert = true;
          slide.setAttribute("aria-hidden", "true");
        }
        slide.querySelectorAll("a, button").forEach((el) => {
          if (isAct) el.removeAttribute("tabindex");
          else el.setAttribute("tabindex", "-1");
        });
      });
      renderDots();
      scheduleStageHeight();
    }
    function goTo(nextIdx) {
      const normalized = ((nextIdx % total) + total) % total;
      if (normalized === active) return;
      active = normalized;
      applyPositions(true);
    }
    function stopTimer() {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
    }
    function syncAutoplay() {
      stopTimer();
      if (reduced || userPaused || !pageLoaded || !inView || isHovered || isFocused || document.hidden || total <= 1) {
        return;
      }
      timer = window.setInterval(() => {
        try { goTo(active + 1); } catch {}
      }, 5000);
    }
    const onLoad = () => { try { pageLoaded = true; scheduleStageHeight(); syncAutoplay(); } catch {} };
    let resizeTimer = null;
    const onResize = () => {
      try {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          const nextMax = Math.min((window.innerWidth || 1280) <= 639 ? 5 : 9, total);
          if (nextMax !== maxDots) { maxDots = nextMax; renderDots(); }
          scheduleStageHeight();
        }, 120);
      } catch {}
    };
    const onPrev = () => { try { goTo(active - 1); syncAutoplay(); } catch {} };
    const onNext = () => { try { goTo(active + 1); syncAutoplay(); } catch {} };
    const onPause = () => { try { userPaused = !userPaused; updatePauseUI(); syncAutoplay(); } catch {} };
    const onDotClick = (e) => {
      try {
        const btn = e.target && e.target.closest ? e.target.closest("[data-cf-dot]") : null;
        if (!btn) return;
        goTo(Number(btn.getAttribute("data-cf-dot")));
        syncAutoplay();
      } catch {}
    };
    const onSlideClick = (e) => {
      try {
        const slide = e.target && e.target.closest ? e.target.closest("[data-khutba-cf-slide]") : null;
        if (!slide) return;
        const idx = Number(slide.getAttribute("data-khutba-cf-slide"));
        if (idx !== active) {
          e.preventDefault();
          goTo(idx);
          syncAutoplay();
        }
      } catch {}
    };
    const onKeyDown = (e) => {
      try {
        if (e.key === "ArrowLeft") { e.preventDefault(); goTo(active + 1); syncAutoplay(); }
        else if (e.key === "ArrowRight") { e.preventDefault(); goTo(active - 1); syncAutoplay(); }
      } catch {}
    };
    const onTouchStart = (e) => {
      try {
        const t = e.touches && e.touches[0];
        if (!t) return;
        touchStartX = t.clientX;
        touchStartY = t.clientY;
      } catch {}
    };
    const onTouchEnd = (e) => {
      try {
        if (touchStartX === null) return;
        const t = e.changedTouches && e.changedTouches[0];
        if (!t) { touchStartX = null; return; }
        const dx = t.clientX - touchStartX;
        const dy = t.clientY - touchStartY;
        touchStartX = null;
        touchStartY = null;
        if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        if (dx > 0) goTo(active + 1);
        else goTo(active - 1);
        syncAutoplay();
      } catch {}
    };
    const onMouseEnter = () => { try { isHovered = true; stopTimer(); } catch {} };
    const onMouseLeave = () => { try { isHovered = false; syncAutoplay(); } catch {} };
    const onFocusIn = () => { try { isFocused = true; stopTimer(); } catch {} };
    const onFocusOut = (e) => {
      try {
        if (!wrap.contains(e.relatedTarget)) { isFocused = false; syncAutoplay(); }
      } catch {}
    };
    const onVis = () => { try { syncAutoplay(); } catch {} };
    if (!pageLoaded) window.addEventListener("load", onLoad, { once: true });
    window.addEventListener("resize", onResize, { passive: true });
    if (prevBtn) prevBtn.addEventListener("click", onPrev);
    if (nextBtn) nextBtn.addEventListener("click", onNext);
    if (pauseBtn) pauseBtn.addEventListener("click", onPause);
    if (dotsWrap) dotsWrap.addEventListener("click", onDotClick);
    stage.addEventListener("click", onSlideClick);
    stage.addEventListener("touchstart", onTouchStart, { passive: true });
    stage.addEventListener("touchend", onTouchEnd, { passive: true });
    wrap.addEventListener("keydown", onKeyDown);
    wrap.addEventListener("mouseenter", onMouseEnter);
    wrap.addEventListener("mouseleave", onMouseLeave);
    wrap.addEventListener("focusin", onFocusIn);
    wrap.addEventListener("focusout", onFocusOut);
    document.addEventListener("visibilitychange", onVis);
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => { scheduleStageHeight(); });
      slides.forEach((s) => ro.observe(s));
    }
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver((entries) => {
        try {
          inView = entries.some((entry) => entry.isIntersecting);
          syncAutoplay();
        } catch {}
      }, { threshold: 0.2 });
      io.observe(wrap);
    } else {
      inView = true;
    }
    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === "function") {
      document.fonts.ready.then(() => { try { scheduleStageHeight(); } catch {} });
    }
    updatePauseUI();
    applyPositions(false);
    syncAutoplay();
    activeCarouselCleanups.push(() => {
      stopTimer();
      window.clearTimeout(wcTimer);
      window.clearTimeout(resizeTimer);
      if (heightRaf !== null) window.cancelAnimationFrame(heightRaf);
      if (io) io.disconnect();
      if (ro) ro.disconnect();
      window.removeEventListener("load", onLoad);
      window.removeEventListener("resize", onResize);
      if (prevBtn) prevBtn.removeEventListener("click", onPrev);
      if (nextBtn) nextBtn.removeEventListener("click", onNext);
      if (pauseBtn) pauseBtn.removeEventListener("click", onPause);
      if (dotsWrap) dotsWrap.removeEventListener("click", onDotClick);
      stage.removeEventListener("click", onSlideClick);
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchend", onTouchEnd);
      wrap.removeEventListener("keydown", onKeyDown);
      wrap.removeEventListener("mouseenter", onMouseEnter);
      wrap.removeEventListener("mouseleave", onMouseLeave);
      wrap.removeEventListener("focusin", onFocusIn);
      wrap.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("visibilitychange", onVis);
    });
  });
}
function renderAboutWall() {
  const safeLocal = (u) => typeof normalizeLocalImg === "function" ? normalizeLocalImg(u) : (typeof u === "string" && u && !/^(?:data:|blob:|https?:\/\/|\/\/|\/)/i.test(u) ? "/" + u : u);
  const sheikhRaw = (typeof CONFIG !== "undefined" && CONFIG.images && CONFIG.images.aboutPortrait) ? CONFIG.images.aboutPortrait : "assets/images/opt/about-v2-600.webp";
  const sheikhSrc = safeLocal(sheikhRaw);
  const seen = new Set();
  const pool = [];
  if (typeof DATA !== "undefined" && Array.isArray(DATA.khutab)) {
    DATA.khutab.forEach((k) => {
      const t = k && (k.thumb || k.fallbackThumb);
      if (t && !seen.has(t)) {
        seen.add(t);
        const ytId = typeof extractYouTubeThumbId === "function" ? extractYouTubeThumbId(t) : "";
        if (ytId) {
          pool.push({ ytId, src: "" });
        } else {
          pool.push({ ytId: "", src: safeLocal(t) });
        }
      }
    });
  }
  if (!pool.length) pool.push({ ytId: "", src: sheikhSrc });
  while (pool.length < 8) {
    pool.push(pool[pool.length % Math.max(1, seen.size || 1)]);
  }
  const makeTile = (item, isFocal) => {
    const deferAttr = (src) => (!pageLoadIdleDone && src && !String(src).startsWith("data:"))
      ? `src="${LAZY_IMG_PX}" data-src="${escHtml(src)}"`
      : `src="${escHtml(src)}"`;
    if (isFocal) {
      return `<div class="about-wall-tile about-wall-tile--focal"><img ${deferAttr(item)} alt="" width="448" height="252" loading="lazy" decoding="async" fetchpriority="low"></div>`;
    }
    if (item.ytId) {
      return `<div class="about-wall-tile">${ytThumbImg(item.ytId, "", { small: true, width: 320, height: 180, loading: "lazy", fetchpriority: "low", fallback: sheikhSrc })}</div>`;
    }
    return `<div class="about-wall-tile"><img ${deferAttr(item.src)} alt="" width="320" height="180" loading="lazy" decoding="async" fetchpriority="low" referrerpolicy="no-referrer"></div>`;
  };
  const isNarrow = typeof window !== "undefined" && (window.matchMedia ? window.matchMedia("(max-width: 639px)").matches : window.innerWidth < 640);
  const allRows = [
    { cls: "about-wall-row--1", offset: 0, focalAt: -1 },
    { cls: "about-wall-row--2", offset: 3, focalAt: 4 },
    { cls: "about-wall-row--3", offset: 6, focalAt: -1 }
  ];
  const rowConfigs = isNarrow ? allRows.slice(0, 2) : allRows;
  const rowsHtml = rowConfigs.map((rc) => {
    const count = 8;
    const tiles = [];
    for (let i = 0; i < count; i++) {
      if (i === rc.focalAt) {
        tiles.push(makeTile(sheikhSrc, true));
      } else {
        tiles.push(makeTile(pool[(i + rc.offset) % pool.length], false));
      }
    }
    const group = tiles.join("");
    return `<div class="about-wall-row ${rc.cls}"><div class="about-wall-track">${group}${group}</div></div>`;
  }).join("");
  return `<div class="about-wall" data-about-wall aria-hidden="true"><div class="about-wall-grid">${rowsHtml}</div></div><div class="about-wall-scrim" aria-hidden="true"></div>`;
}
function initAboutWall(root) {
  if (!root || !root.querySelectorAll) return;
  const reduced = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  root.querySelectorAll("[data-about-wall]").forEach((wall) => {
    bindImageFallbacks(wall);
    wall.querySelectorAll("img[data-wall-fb]").forEach((img) => {
      if (img.dataset.wallFbBound) return;
      img.dataset.wallFbBound = "1";
      const fb = img.getAttribute("data-wall-fb");
      const swapOnce = () => {
        if (img.dataset.wallFbDone || !fb) return;
        img.dataset.wallFbDone = "1";
        img.removeAttribute("data-wall-fb");
        img.src = fb;
      };
      if (img.complete && img.naturalWidth === 0) {
        swapOnce();
        return;
      }
      img.addEventListener("error", swapOnce, { once: true });
    });
    const section = wall.closest(".about-quote-band") || wall;
    if (reduced) {
      section.classList.remove("is-running");
      return;
    }
    let inView = false;
    let io = null;
    const sync = () => {
      try {
        section.classList.toggle("is-running", inView && !document.hidden);
      } catch {}
    };
    const onVis = () => { sync(); };
    document.addEventListener("visibilitychange", onVis);
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver((entries) => {
        try {
          inView = entries.some((entry) => entry.isIntersecting);
          sync();
        } catch {}
      }, { threshold: 0.05 });
      io.observe(section);
    } else {
      inView = true;
      sync();
    }
    activeCarouselCleanups.push(() => {
      section.classList.remove("is-running");
      if (io) io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    });
  });
}
const EXP_SHOWCASE_PLACEHOLDER_IMG = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20360%20480%22%20width%3D%22360%22%20height%3D%22480%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23FAF5EC%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23F1E7D6%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22360%22%20height%3D%22480%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20x%3D%2218%22%20y%3D%2218%22%20width%3D%22324%22%20height%3D%22444%22%20rx%3D%2210%22%20fill%3D%22none%22%20stroke%3D%22%23B8873B%22%20stroke-opacity%3D%220.28%22%20stroke-width%3D%221.5%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23B8873B%22%20stroke-opacity%3D%220.32%22%20stroke-width%3D%221.5%22%3E%3Cpath%20d%3D%22M180%20176%20L192%20204%20L220%20216%20L192%20228%20L180%20256%20L168%20228%20L140%20216%20L168%20204%20Z%22%2F%3E%3Ccircle%20cx%3D%22180%22%20cy%3D%22216%22%20r%3D%228%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E";
const EXP_SHOWCASE_ITEMS = [
  { title: "شرح لُمعة الإعتقاد الهادي الي سبيل الرشاد", badge: "٤ دروس", bookIndex: 0, thumb: "/assets/aistudio/________________________________347cb842.png", fit: "landscape" },
  { title: "كتاب فقه السنة .. الحلقة 23", badge: "٤ دروس", bookIndex: 1, fit: "landscape" },
  { title: "شرح كتاب منظومة القواعد الفقهية", badge: "٤ دروس", bookIndex: 2, thumb: "/assets/aistudio/Arabic_Live_Lecture_with_Owais_Mansour_d3b0e41c.png", fit: "landscape" },
  { title: "شرح مهمات التوحيد", badge: "٤ دروس", bookIndex: 3, thumb: "/assets/aistudio/________________________________________15fc3efb.png", fit: "landscape" },
  { title: "كتاب فقه السنة .. الحلقة 22", badge: "درس", thumb: getYouTubeThumbUrl("4yOpoMssHuc"), route: "#/book-explanations/2", fit: "landscape" },
  { title: "كتاب لمعة الاعتقاد الحلقة (١٥)", badge: "درس", thumb: getYouTubeThumbUrl("c-vgQZixzm4"), route: "#/book-explanations", fit: "landscape" },
  { title: "كتاب فقه السنة .. الحلقة 12", badge: "درس", thumb: getYouTubeThumbUrl("9dyw_V0rf2s"), route: "#/book-explanations/2", fit: "landscape" }
];
function getExpShowcaseItems() {
  const base = (typeof DATA !== "undefined" && Array.isArray(DATA.explanationBooks)) ? DATA.explanationBooks : [];
  const safeLocal = (u) => typeof normalizeLocalImg === "function" ? normalizeLocalImg(u) : (typeof u === "string" && u && !/^(?:data:|blob:|https?:\/\/|\/\/|\/)/i.test(u) ? "/" + u : u);
  return EXP_SHOWCASE_ITEMS.map((entry, i) => {
    if (entry.placeholder) {
      return {
        id: "upcoming-" + (i + 1),
        title: entry.title,
        badge: entry.badge || "",
        thumb: entry.thumb || EXP_SHOWCASE_PLACEHOLDER_IMG,
        fallback: EXP_SHOWCASE_PLACEHOLDER_IMG,
        route: "",
        desc: "[وصف السلسلة]",
        placeholder: true
      };
    }
    const b = base[entry.bookIndex !== undefined ? entry.bookIndex : i] || {};
    const fallback = b.fallbackThumb || demoArt(b.seed || (301 + i), "book");
    const isVert = entry.fit === "vertical";
    const sourceThumb = entry.thumb || b.thumb;
    const rawThumb = (typeof toYouTubeHdThumb === "function" ? toYouTubeHdThumb(sourceThumb) : sourceThumb) || fallback;
    const ytFallback = typeof toYouTubeFallbackThumb === "function" ? toYouTubeFallbackThumb(sourceThumb) : "";
    const thumb = safeLocal(rawThumb);
    const id = b.id || (i + 1);
    return {
      id,
      title: entry.title || b.title || "",
      badge: entry.badge || "",
      thumb,
      fallback: safeLocal(ytFallback || fallback),
      fallback2: ytFallback ? safeLocal(fallback) : "",
      route: entry.route || `#/book-explanations/${id}`,
      desc: entry.desc || "[وصف السلسلة]",
      fit: isVert ? "vertical" : "landscape",
      placeholder: false
    };
  });
}
function renderExplanationShowcase() {
  const items = getExpShowcaseItems();
  const cardsHtml = items.map((it, i) => {
    const imgW = 480;
    const imgH = 270;
    const cardImgHtml = ytThumbImg(it.thumb || it.fallback, it.title, {
      fallback: it.fallback2 || it.fallback,
      className: `exp-cf-img exp-cf-img--${it.fit || "landscape"} media-cover`,
      width: imgW,
      height: imgH,
      loading: "lazy",
      fetchpriority: "low"
    });
    return `
    <div class="exp-cf-card${it.placeholder ? " is-placeholder" : ""}${i === 0 ? " is-active" : ""}" data-exp-slide="${i}" data-exp-id="${escHtml(String(it.id))}" data-exp-route="${escHtml(it.route)}" data-exp-title="${escHtml(it.title)}" data-exp-badge="${escHtml(it.badge)}" data-exp-desc="${escHtml(it.desc)}" data-exp-thumb="${escHtml(it.thumb)}" data-exp-fallback="${escHtml(it.fallback)}" data-exp-fallback-2="${escHtml(it.fallback2 || "")}" data-exp-fit="${escHtml(it.fit || "landscape")}" data-exp-placeholder="${it.placeholder ? "1" : "0"}" role="group" aria-roledescription="slide" tabindex="${i === 0 ? "0" : "-1"}" aria-label="السلسلة ${i + 1} من ${items.length}: ${escHtml(it.title)}"${i === 0 ? "" : " inert"}>
      <div class="exp-cf-card-inner">
        <div class="exp-cf-media">
          ${cardImgHtml}
        </div>
        <div class="exp-cf-body">
          <h3 class="exp-cf-title">${escText(it.title)}</h3>
          ${(it.badge || !it.placeholder) ? `<div class="exp-cf-footer">
            ${it.badge ? `<span class="exp-cf-badge">${escHtml(it.badge)}</span>` : ""}
            ${!it.placeholder ? `<span class="exp-cf-cta">ابدأ السلسلة <span aria-hidden="true">${ICONS.chevronStart}</span></span>` : ""}
          </div>` : ""}
        </div>
      </div>
      <span class="exp-cf-shadow" aria-hidden="true"></span>
    </div>`;
  }).join("");
  const dotsHtml = items.map((_, i) => `<button type="button" class="exp-cf-dot${i === 0 ? " is-active" : ""}" data-exp-dot="${i}" aria-label="الانتقال إلى السلسلة ${i + 1}"${i === 0 ? " aria-current=\"true\"" : ""}></button>`).join("");
  return `<div class="exp-cf" data-exp-cf role="region" aria-roledescription="carousel" aria-label="شروحات الكتب" tabindex="0">
    <div class="exp-cf-stage" data-exp-cf-stage>
      ${cardsHtml}
    </div>
    <div class="container">
      <div class="exp-cf-controls">
        <button type="button" class="exp-cf-nav" data-exp-prev aria-label="السلسلة السابقة">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
        </button>
        <div class="exp-cf-dots" data-exp-dots>${dotsHtml}</div>
        <button type="button" class="exp-cf-nav" data-exp-next aria-label="السلسلة التالية">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
      </div>
    </div>
  </div>`;
}
function initExplanationShowcase(root) {
  if (!root || !root.querySelectorAll) return;
  const reduced = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const RING_CIRC = 2 * Math.PI * 16;
  const AUTO_MS = 4000;
  root.querySelectorAll("[data-exp-cf]").forEach((wrap) => {
    const stage = wrap.querySelector("[data-exp-cf-stage]");
    const slides = Array.from(wrap.querySelectorAll("[data-exp-slide]"));
    const prevBtn = wrap.querySelector("[data-exp-prev]");
    const nextBtn = wrap.querySelector("[data-exp-next]");
    const dots = Array.from(wrap.querySelectorAll("[data-exp-dot]"));
    const capWrap = wrap.querySelector("[data-exp-caption]");
    const capTitle = wrap.querySelector("[data-exp-cap-title]");
    const capMeta = wrap.querySelector("[data-exp-cap-meta]");
    const autoBtn = wrap.querySelector("[data-exp-autoplay]");
    const ringFill = wrap.querySelector("[data-exp-ring-fill]");
    if (!stage || !slides.length) return;
    const total = slides.length;
    let active = 0;
    const stepQueue = [];
    let isStepping = false;
    let stepTimer = null;
    let settleTimer = null;
    let io = null;
    let dragStartX = null;
    let dragStartY = null;
    let didDrag = false;
    let pointerId = null;
    let userPaused = reduced;
    let inView = false;
    let isHovered = false;
    let elapsedMs = 0;
    let lastTick = 0;
    let rafId = null;
    let hasEntered = false;

    if (ringFill) {
      ringFill.style.strokeDasharray = String(RING_CIRC);
      ringFill.style.strokeDashoffset = String(RING_CIRC);
    }

    function slotForIndex(i, act) {
      let d = i - act;
      if (d > total / 2) d -= total;
      if (d <= -total / 2) d += total;
      return d;
    }
    function posAttr(d) {
      if (d === 0) return "0";
      if (d === -1) return "r1";
      if (d === 1) return "l1";
      if (d === -2) return "r2";
      if (d === 2) return "l2";
      if (d === -3) return "r3";
      if (d === 3) return "l3";
      return "off";
    }
    function updateCaption(animate) {
      const s = slides[active];
      if (!s) return;
      const t = s.getAttribute("data-exp-title") || "";
      const b = s.getAttribute("data-exp-badge") || "";
      if (animate && capWrap && !reduced) {
        capWrap.classList.add("is-swapping");
        window.setTimeout(() => {
          if (capTitle) capTitle.textContent = t;
          if (capMeta) {
            capMeta.textContent = b;
            capMeta.hidden = !b;
          }
          capWrap.classList.remove("is-swapping");
        }, 120);
      } else {
        if (capTitle) capTitle.textContent = t;
        if (capMeta) {
          capMeta.textContent = b;
          capMeta.hidden = !b;
        }
      }
      dots.forEach((dot, i) => {
        const isAct = i === active;
        dot.classList.toggle("is-active", isAct);
        if (isAct) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    }
    function applyStaticSlots() {
      slides.forEach((s, i) => {
        const d = slotForIndex(i, active);
        const absD = Math.abs(d);
        s.setAttribute("data-d", String(d));
        s.setAttribute("data-pos", posAttr(d));
        s.classList.toggle("is-active", d === 0);
        s.classList.toggle("is-side", absD >= 1);
        s.setAttribute("tabindex", d === 0 ? "0" : "-1");
        if (absD >= 3) { s.setAttribute("inert", ""); s.inert = true; }
        else { s.removeAttribute("inert"); s.inert = false; }
      });
    }
    function resetAutoProgress() {
      elapsedMs = 0;
      lastTick = performance.now();
      if (ringFill) ringFill.style.strokeDashoffset = String(RING_CIRC);
    }
    function updateAutoUI() {
      if (!autoBtn) return;
      autoBtn.setAttribute("aria-pressed", userPaused ? "true" : "false");
      autoBtn.setAttribute("aria-label", userPaused ? "تشغيل تلقائي" : "إيقاف التشغيل التلقائي");
    }
    function canAutoRun() {
      return !reduced && !userPaused && hasEntered && inView && !isHovered && !document.hidden && total > 1;
    }
    function autoLoop(now) {
      rafId = null;
      if (!canAutoRun()) {
        lastTick = 0;
        return;
      }
      if (!lastTick) lastTick = now;
      const dt = Math.min(200, Math.max(0, now - lastTick));
      lastTick = now;
      elapsedMs += dt;
      const frac = Math.min(1, elapsedMs / AUTO_MS);
      if (ringFill) ringFill.style.strokeDashoffset = String(RING_CIRC * (1 - frac));
      if (elapsedMs >= AUTO_MS) {
        elapsedMs = 0;
        enqueueStep(1);
      }
      rafId = window.requestAnimationFrame(autoLoop);
    }
    function syncAutoplay() {
      if (canAutoRun()) {
        if (rafId === null) {
          lastTick = performance.now();
          rafId = window.requestAnimationFrame(autoLoop);
        }
      } else {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        lastTick = 0;
      }
    }
    function runNextStep() {
      if (isStepping || !stepQueue.length) return;
      isStepping = true;
      const dir = stepQueue.shift();
      const dur = reduced ? 160 : (stepQueue.length > 0 ? 220 : 350);
      wrap.style.setProperty("--exp-dur", dur + "ms");

      // Teleport ONLY the exiting invisible opposite edge card silently to the incoming edge slot (opacity: 0)
      const oldActive = active;
      const nextActive = ((active + dir) % total + total) % total;

      const teleported = [];
      slides.forEach((s, i) => {
        s.style.willChange = "transform, opacity";
        const prevD = slotForIndex(i, oldActive);
        const nextD = slotForIndex(i, nextActive);
        if (Math.abs(nextD - prevD) > 2) {
          s.style.transition = "none";
          s.setAttribute("data-pos", posAttr(dir > 0 ? 3 : -3));
          s.setAttribute("data-d", String(dir > 0 ? 3 : -3));
          teleported.push(s);
        }
      });

      active = nextActive;
      const commitSlots = () => {
        teleported.forEach((s) => { s.style.transition = ""; });
        slides.forEach((s, i) => {
          const d = slotForIndex(i, active);
          const absD = Math.abs(d);
          s.setAttribute("data-d", String(d));
          s.setAttribute("data-pos", posAttr(d));
          s.classList.toggle("is-active", d === 0);
          s.classList.toggle("is-side", absD >= 1);
          s.setAttribute("tabindex", d === 0 ? "0" : "-1");
          if (absD >= 3) { s.setAttribute("inert", ""); s.inert = true; }
          else { s.removeAttribute("inert"); s.inert = false; }
        });
        updateCaption(true);
      };
      if (teleported.length) {
        window.requestAnimationFrame(() => window.requestAnimationFrame(commitSlots));
      } else {
        window.requestAnimationFrame(commitSlots);
      }

      stepTimer = window.setTimeout(() => {
        slides.forEach((s) => { s.style.willChange = ""; });
        isStepping = false;
        if (stepQueue.length > 0) {
          runNextStep();
        }
      }, dur + 20);
    }
    function enqueueStep(dir) {
      if (stepQueue.length > 10) return;
      stepQueue.push(dir > 0 ? 1 : -1);
      resetAutoProgress();
      if (!isStepping) runNextStep();
    }
    function goToIndex(targetIdx) {
      const normalized = ((targetIdx % total) + total) % total;
      const projectedActive = ((active + stepQueue.reduce((a, b) => a + b, 0)) % total + total) % total;
      let diff = normalized - projectedActive;
      if (diff > total / 2) diff -= total;
      if (diff <= -total / 2) diff += total;
      if (diff === 0) return;
      const dir = diff > 0 ? 1 : -1;
      for (let k = 0; k < Math.abs(diff); k++) stepQueue.push(dir);
      resetAutoProgress();
      if (!isStepping) runNextStep();
    }
    function navigateToSlide(slide) {
      if (!slide) return;
      const isPlaceholder = slide.getAttribute("data-exp-placeholder") === "1";
      const route = slide.getAttribute("data-exp-route") || "";
      if (!isPlaceholder && route) {
        location.hash = route;
      }
    }

    const onPrev = () => enqueueStep(-1);
    const onNext = () => enqueueStep(1);
    const onAutoToggle = () => {
      userPaused = !userPaused;
      updateAutoUI();
      syncAutoplay();
    };
    const onDot = (e) => {
      const btn = e.target && e.target.closest ? e.target.closest("[data-exp-dot]") : null;
      if (btn) goToIndex(Number(btn.getAttribute("data-exp-dot")));
    };
    const onSlideClick = (e) => {
      if (didDrag) { didDrag = false; return; }
      const slide = e.target && e.target.closest ? e.target.closest("[data-exp-slide]") : null;
      if (!slide) return;
      const d = Number(slide.getAttribute("data-d") || "0");
      if (d === 0) navigateToSlide(slide);
      else if (d > 0) enqueueStep(1);
      else enqueueStep(-1);
    };
    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); enqueueStep(1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); enqueueStep(-1); }
      else if (e.key === "Enter" || e.key === " ") {
        const s = slides[active];
        if (s && document.activeElement === s) { e.preventDefault(); navigateToSlide(s); }
      }
    };
    const onMouseEnter = () => { isHovered = true; syncAutoplay(); };
    const onMouseLeave = () => { isHovered = false; syncAutoplay(); };
    const onVis = () => { syncAutoplay(); };
    const onPointerDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      didDrag = false;
      pointerId = e.pointerId;
      stage.classList.add("is-dragging");
    };
    const onPointerMove = (e) => {
      if (dragStartX === null || (pointerId !== null && e.pointerId !== pointerId)) return;
      const adx = Math.abs(e.clientX - dragStartX);
      const ady = Math.abs(e.clientY - dragStartY);
      if (adx >= 8 && adx >= ady * 1.5) didDrag = true;
    };
    const onPointerUp = (e) => {
      if (dragStartX === null) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      dragStartX = null;
      dragStartY = null;
      pointerId = null;
      stage.classList.remove("is-dragging");
      if (Math.abs(dx) >= 40 && Math.abs(dx) >= Math.abs(dy) * 1.5) {
        didDrag = true;
        enqueueStep(dx > 0 ? 1 : -1);
        window.setTimeout(() => { didDrag = false; }, 60);
      } else {
        didDrag = false;
      }
    };

    if (prevBtn) prevBtn.addEventListener("click", onPrev);
    if (nextBtn) nextBtn.addEventListener("click", onNext);
    if (autoBtn) autoBtn.addEventListener("click", onAutoToggle);
    wrap.addEventListener("click", onDot);
    wrap.addEventListener("mouseenter", onMouseEnter);
    wrap.addEventListener("mouseleave", onMouseLeave);
    stage.addEventListener("click", onSlideClick);
    wrap.addEventListener("keydown", onKeyDown);
    stage.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    document.addEventListener("visibilitychange", onVis);

    applyStaticSlots();
    updateCaption(false);
    updateAutoUI();
    if (reduced) {
      hasEntered = true;
      inView = true;
      wrap.classList.add("is-entered", "is-settled");
    } else if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver((entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        inView = visible;
        if (visible && !hasEntered) {
          hasEntered = true;
          wrap.classList.add("is-entered");
          settleTimer = window.setTimeout(() => {
            wrap.classList.add("is-settled");
            syncAutoplay();
          }, 760);
        }
        syncAutoplay();
      }, { threshold: 0.2 });
      io.observe(wrap);
    } else {
      hasEntered = true;
      inView = true;
      wrap.classList.add("is-entered", "is-settled");
      syncAutoplay();
    }

    activeCarouselCleanups.push(() => {
      if (io) io.disconnect();
      if (stepTimer) window.clearTimeout(stepTimer);
      if (settleTimer) window.clearTimeout(settleTimer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (prevBtn) prevBtn.removeEventListener("click", onPrev);
      if (nextBtn) nextBtn.removeEventListener("click", onNext);
      if (autoBtn) autoBtn.removeEventListener("click", onAutoToggle);
      wrap.removeEventListener("click", onDot);
      wrap.removeEventListener("mouseenter", onMouseEnter);
      wrap.removeEventListener("mouseleave", onMouseLeave);
      stage.removeEventListener("click", onSlideClick);
      wrap.removeEventListener("keydown", onKeyDown);
      stage.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.removeEventListener("visibilitychange", onVis);
    });
  });
}
function initQaHomeCarousel(root) {
        if (!root || !root.querySelectorAll) return;
        const reduced = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
        root.querySelectorAll("[data-qa-controls]").forEach((controls) => {
          const grid = controls.previousElementSibling;
          if (!grid || !grid.classList.contains("qa-grid")) return;
          const cards = Array.from(grid.querySelectorAll(":scope > .qa-bubble"));
          const dotsWrap = controls.querySelector("[data-qa-dots]");
          const prevBtn = controls.querySelector("[data-qa-prev]");
          const nextBtn = controls.querySelector("[data-qa-next]");
          if (!dotsWrap || cards.length <= 3) {
            controls.hidden = true;
            return;
          }
          const perPage = 3;
          const pageCount = Math.max(1, Math.ceil(cards.length / perPage));
          let activePage = 0;
          dotsWrap.innerHTML = Array.from({ length: pageCount }, (_, i) =>
            `<button type="button" class="exp-cf-dot${i === 0 ? " is-active" : ""}" data-qa-dot="${i}" aria-label="صفحة ${i + 1} من ${pageCount}" aria-pressed="${i === 0 ? "true" : "false"}"></button>`
          ).join("");
          const dots = Array.from(dotsWrap.querySelectorAll("[data-qa-dot]"));
          const setActive = (idx) => {
            activePage = ((idx % pageCount) + pageCount) % pageCount;
            dots.forEach((d, i) => {
              const on = i === activePage;
              d.classList.toggle("is-active", on);
              d.setAttribute("aria-pressed", on ? "true" : "false");
            });
          };
          const goToPage = (idx) => {
            const targetPage = ((idx % pageCount) + pageCount) % pageCount;
            const targetCard = cards[targetPage * perPage];
            const delta = targetCard ? targetCard.getBoundingClientRect().right - grid.getBoundingClientRect().right : 0;
            setActive(targetPage);
            if (!targetCard) return;
            grid.scrollBy({ left: delta, behavior: reduced ? "auto" : "smooth" });
          };
          const onPrev = () => goToPage(activePage - 1);
          const onNext = () => goToPage(activePage + 1);
          const onDot = (e) => {
            const btn = e.target.closest("[data-qa-dot]");
            if (!btn) return;
            goToPage(Number(btn.getAttribute("data-qa-dot")) || 0);
          };
          let rafId = null;
          const onScroll = () => {
            if (rafId !== null) return;
            rafId = requestAnimationFrame(() => {
              rafId = null;
              if (window.innerWidth < 1024) return;
              const gRight = grid.getBoundingClientRect().right;
              let bestPage = 0;
              let bestDist = Infinity;
              for (let p = 0; p < pageCount; p++) {
                const c = cards[p * perPage];
                if (!c) continue;
                const dist = Math.abs(c.getBoundingClientRect().right - gRight);
                if (dist < bestDist) { bestDist = dist; bestPage = p; }
              }
              setActive(bestPage);
            });
          };
          if (prevBtn) prevBtn.addEventListener("click", onPrev);
          if (nextBtn) nextBtn.addEventListener("click", onNext);
          dotsWrap.addEventListener("click", onDot);
          grid.addEventListener("scroll", onScroll, { passive: true });
          activeCarouselCleanups.push(() => {
            if (prevBtn) prevBtn.removeEventListener("click", onPrev);
            if (nextBtn) nextBtn.removeEventListener("click", onNext);
            dotsWrap.removeEventListener("click", onDot);
            grid.removeEventListener("scroll", onScroll);
            if (rafId !== null) cancelAnimationFrame(rafId);
          });
        });
      }
      function initCarousels(root) {
        activeCarouselCleanups.forEach((fn) => fn());
        activeCarouselCleanups = [];
        root.querySelectorAll("[data-carousel]").forEach((wrap) => {
          initAutoCarousel(wrap, {
            startDelay: Number(wrap.getAttribute("data-start-delay")) || 0
          });
        });
        initQaHomeCarousel(root);
        initAboutWall(root);
        const lazyInitTargets = [
          { el: root.querySelector("[data-khutba-cf]"), fn: () => initKhutbaCoverflow(root) },
          { el: root.querySelector("[data-exp-cf]"), fn: () => initExplanationShowcase(root) }
        ].filter((item) => item.el);
        if (lazyInitTargets.length) {
          if (typeof IntersectionObserver !== "undefined") {
            const cObs = new IntersectionObserver((entries, obs) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const match = lazyInitTargets.find((t) => t.el === entry.target);
                if (match && !match.done) {
                  match.done = true;
                  obs.unobserve(entry.target);
                  match.fn();
                }
              });
            }, { rootMargin: "200px 0px" });
            lazyInitTargets.forEach((t) => cObs.observe(t.el));
            activeCarouselCleanups.push(() => cObs.disconnect());
          } else {
            lazyInitTargets.forEach((t) => t.fn());
          }
        }
      }

      function initSelectionsFilter(root) {
        const grid = root.querySelector("[data-selections-grid]");
        const chips = Array.from(root.querySelectorAll("[data-filter-cat]"));
        if (!grid || !chips.length) return;
        const cards = Array.from(grid.querySelectorAll("[data-cat]"));
        const emptyEl = root.querySelector("[data-selections-empty]");
        const pagWrap = root.querySelector("[data-two-row-pagination]");
        const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let currentCat = grid.getAttribute("data-active-cat") || "all";

        function applyFilter(cat, updateUrl) {
          currentCat = cat;
          chips.forEach((c) => {
            const active = c.getAttribute("data-filter-cat") === cat;
            c.classList.toggle("active", active);
            c.setAttribute("aria-pressed", active ? "true" : "false");
          });
          let shown = 0;
          cards.forEach((card) => {
            const match = cat === "all" || card.getAttribute("data-cat") === cat;
            if (match) {
              shown++;
              card.hidden = false;
              card.classList.add("revealed");
              if (!reduced && updateUrl) {
                card.style.opacity = "0";
                requestAnimationFrame(() => {
                  requestAnimationFrame(() => {
                    card.style.transition = "opacity 250ms ease, box-shadow 250ms ease";
                    card.style.opacity = "1";
                  });
                });
              } else {
                card.style.opacity = "";
              }
            } else {
              card.hidden = true;
            }
          });
          if (emptyEl) emptyEl.hidden = shown > 0;
          if (cat === "all" && updateUrl) {
            initTwoRowPagination(root);
          } else if (pagWrap && cat !== "all") {
            pagWrap.hidden = true;
          }
          if (updateUrl) {
            try {
              const nextHash = cat === "all" ? "#/selections" : `#/selections?cat=${encodeURIComponent(cat)}`;
              lastHandledLocationHash = nextHash;
              history.replaceState(null, "", nextHash);
            } catch {}
          }
        }

        if (currentCat !== "all") {
          applyFilter(currentCat, false);
        }

        chips.forEach((chip) => {
          chip.addEventListener("click", () => {
            const cat = chip.getAttribute("data-filter-cat") || "all";
            applyFilter(cat, true);
          });
        });
      }

      function initKhutabPagination(root) {
        const grid = root.querySelector("[data-khutab-grid]");
        const wrap = root.querySelector("[data-khutab-pagination]");
        if (!grid || !wrap) return;
        const perPage = Number(wrap.getAttribute("data-per-page")) || 4;
        const totalPages = Number(wrap.getAttribute("data-total-pages")) || 1;
        let currentPage = Number(wrap.getAttribute("data-current-page")) || 1;
        const cards = Array.from(grid.querySelectorAll(".card"));
        const prevBtn = wrap.querySelector("[data-page-prev]");
        const nextBtn = wrap.querySelector("[data-page-next]");
        const numBtns = Array.from(wrap.querySelectorAll("[data-page-num]"));
        const archiveSection = root.querySelector("[data-khutab-archive]");
        const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        function goToPage(page) {
          const next = Math.min(Math.max(1, page), totalPages);
          if (next === currentPage) return;
          currentPage = next;
          const startIdx = (currentPage - 1) * perPage;
          const endIdx = startIdx + perPage;

          cards.forEach((card, i) => {
            const visible = i >= startIdx && i < endIdx;
            if (visible) {
              card.hidden = false;
              card.classList.add("revealed");
              if (!reduced) {
                card.style.opacity = "0";
                requestAnimationFrame(() => {
                  requestAnimationFrame(() => {
                    card.style.transition = "opacity 250ms ease, box-shadow 250ms ease";
                    card.style.opacity = "1";
                  });
                });
              } else {
                card.style.opacity = "";
              }
            } else {
              card.hidden = true;
            }
          });

          numBtns.forEach((btn) => {
            const p = Number(btn.getAttribute("data-page-num"));
            const active = p === currentPage;
            btn.classList.toggle("is-active", active);
            if (active) {
              btn.setAttribute("aria-current", "page");
            } else {
              btn.removeAttribute("aria-current");
            }
          });
          if (prevBtn) prevBtn.disabled = currentPage <= 1;
          if (nextBtn) nextBtn.disabled = currentPage >= totalPages;
          try {
            const nextHash = currentPage > 1 ? `#/khutab?page=${currentPage}` : "#/khutab";
            history.replaceState(null, "", nextHash);
          } catch {}
          if (archiveSection) {
            requestAnimationFrame(() => {
              const top = archiveSection.getBoundingClientRect().top + window.scrollY - 88;
              if (window.scrollY > top + 120) {
                window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
              }
            });
          }
        }

        if (prevBtn) prevBtn.addEventListener("click", () => goToPage(currentPage - 1));
        if (nextBtn) nextBtn.addEventListener("click", () => goToPage(currentPage + 1));
        numBtns.forEach((btn) => {
          btn.addEventListener("click", () => {
            const p = Number(btn.getAttribute("data-page-num"));
            if (p) goToPage(p);
          });
        });
      }

      let activeTwoRowCleanups = [];

      function getTwoRowGridCols(kind) {
        const w = window.innerWidth || 1280;
        if (kind === "series") return w <= 639 ? 2 : w <= 1023 ? 2 : 4;
        if (kind === "qa") return w <= 639 ? 2 : w <= 1023 ? 2 : 3;
        return w <= 639 ? 2 : w <= 1023 ? 3 : 4;
      }

      function initTwoRowPagination(root) {
        activeTwoRowCleanups.forEach((fn) => fn());
        activeTwoRowCleanups = [];

        const archiveSection = root.querySelector("[data-two-row-archive]");
        const grid = root.querySelector("[data-two-row-grid]");
        const wrap = root.querySelector("[data-two-row-pagination]");
        if (!archiveSection || !grid || !wrap) return;

        const kind = grid.getAttribute("data-grid-kind") || "compact";
        const baseRoute = archiveSection.getAttribute("data-base-route") || "";
        const ariaLabel = wrap.getAttribute("data-pagination-label") || "ترقيم الصفحات";
        const cards = Array.from(grid.children);
        const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let currentPage = Math.max(1, Number.parseInt(wrap.getAttribute("data-initial-page"), 10) || 1);
        let lastPerPage = 0;

        function updateHash() {
          if (!baseRoute) return;
          try {
            const nextHash = currentPage > 1 ? `#${baseRoute}?page=${currentPage}` : `#${baseRoute}`;
            lastHandledLocationHash = nextHash;
            history.replaceState(null, "", nextHash);
          } catch {}
        }

        function applyCards(perPage, animate) {
          const startIdx = (currentPage - 1) * perPage;
          const endIdx = startIdx + perPage;
          cards.forEach((card, i) => {
            const visible = i >= startIdx && i < endIdx;
            if (visible) {
              card.hidden = false;
              card.classList.add("revealed");
              if (animate && !reduced) {
                card.style.opacity = "0";
                requestAnimationFrame(() => {
                  requestAnimationFrame(() => {
                    card.style.transition = "opacity 250ms ease, box-shadow 250ms ease";
                    card.style.opacity = "1";
                  });
                });
              } else if (animate) {
                card.style.opacity = "";
              }
            } else {
              card.hidden = true;
            }
          });
        }

        function renderControls(totalPages) {
          if (cards.length === 0) {
            wrap.hidden = true;
            wrap.innerHTML = "";
            return;
          }
          wrap.hidden = false;
          const pageButtonsHtml = Array.from({ length: totalPages }, (_, idx) => {
            const p = idx + 1;
            const isActive = p === currentPage;
            return `<button type="button" class="page-btn${isActive ? " is-active" : ""}" data-page-num="${p}" aria-label="${escHtml(`الصفحة ${arNumberFormat.format(p)}`)}"${isActive ? ' aria-current="page"' : ""}>${escHtml(arNumberFormat.format(p))}</button>`;
          }).join("");
          wrap.innerHTML = `
            <nav class="pagination-nav" aria-label="${escHtml(ariaLabel)}">
              <button type="button" class="page-btn page-btn--arrow" data-page-prev aria-label="الصفحة السابقة"${currentPage <= 1 ? " disabled" : ""}>${ICONS.arrowRight}</button>
              ${pageButtonsHtml}
              <button type="button" class="page-btn page-btn--arrow" data-page-next aria-label="الصفحة التالية"${currentPage >= totalPages ? " disabled" : ""}>${ICONS.arrowLeft}</button>
            </nav>`;

          const prevBtn = wrap.querySelector("[data-page-prev]");
          const nextBtn = wrap.querySelector("[data-page-next]");
          const numBtns = Array.from(wrap.querySelectorAll("[data-page-num]"));

          function goToPage(page) {
            const next = Math.min(Math.max(1, page), totalPages);
            if (next === currentPage) return;
            currentPage = next;
            applyCards(lastPerPage, true);
            numBtns.forEach((btn) => {
              const p = Number(btn.getAttribute("data-page-num"));
              const active = p === currentPage;
              btn.classList.toggle("is-active", active);
              if (active) {
                btn.setAttribute("aria-current", "page");
              } else {
                btn.removeAttribute("aria-current");
              }
            });
            if (prevBtn) prevBtn.disabled = currentPage <= 1;
            if (nextBtn) nextBtn.disabled = currentPage >= totalPages;
            updateHash();
            if (scrollControlsInitialized) scheduleRefreshScrollMax();
            requestAnimationFrame(() => {
              const top = archiveSection.getBoundingClientRect().top + window.scrollY - 88;
              if (window.scrollY > top + 120) {
                window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
              }
            });
          }

          if (prevBtn) prevBtn.addEventListener("click", () => goToPage(currentPage - 1));
          if (nextBtn) nextBtn.addEventListener("click", () => goToPage(currentPage + 1));
          numBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
              const p = Number(btn.getAttribute("data-page-num"));
              if (p) goToPage(p);
            });
          });
        }

        function sync() {
          const perPage = getTwoRowGridCols(kind) * 2;
          if (perPage === lastPerPage) return;
          lastPerPage = perPage;
          const totalPages = Math.max(1, Math.ceil(cards.length / perPage));
          currentPage = Math.min(Math.max(1, currentPage), totalPages);
          applyCards(perPage, false);
          renderControls(totalPages);
          if (scrollControlsInitialized) scheduleRefreshScrollMax();
        }

        sync();
        let resizeTimer = null;
        function onResize() {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(sync, 120);
        }
        window.addEventListener("resize", onResize, { passive: true });
        activeTwoRowCleanups.push(() => {
          clearTimeout(resizeTimer);
          window.removeEventListener("resize", onResize);
        });
      }

      function initContactForms(root) {
        root.querySelectorAll("[data-contact-widget]").forEach((widget) => {
          function bindForm() {
            const form = widget.querySelector(".contact-form");
            if (!form) return;
            let hasSubmitted = false;
            const nameInput = form.querySelector("#cf-name");
            const emailInput = form.querySelector("#cf-email");
            const mobileInput = form.querySelector("#cf-mobile");
            const msgInput = form.querySelector("#cf-message");

            function setError(input, errId, msg) {
              const errEl = form.querySelector("#" + errId);
              if (msg) {
                input.classList.add("is-invalid");
                input.setAttribute("aria-invalid", "true");
                if (errEl) {
                  errEl.innerHTML = `${ICONS.alert}<span>${escHtml(msg)}</span>`;
                  errEl.classList.add("is-visible");
                }
                return false;
              } else {
                input.classList.remove("is-invalid");
                input.removeAttribute("aria-invalid");
                if (errEl) {
                  errEl.classList.remove("is-visible");
                  errEl.textContent = "";
                }
                return true;
              }
            }

            function validateField(input) {
              const val = input.value.trim();
              if (input === nameInput) {
                return setError(input, "cf-name-err", val.length >= 2 ? "" : "الاسم مطلوب");
              }
              if (input === emailInput) {
                return setError(input, "cf-email-err", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? "" : "البريد الإلكتروني غير صحيح");
              }
              if (input === mobileInput) {
                const cleaned = val.replace(/[\s-]/g, "");
                return setError(input, "cf-mobile-err", /^\+?\d{8,15}$/.test(cleaned) ? "" : "رقم الهاتف غير صحيح");
              }
              if (input === msgInput) {
                return setError(input, "cf-message-err", val.length >= 10 ? "" : "الرسالة قصيرة جدًا");
              }
              return true;
            }

            [nameInput, emailInput, mobileInput, msgInput].forEach((input) => {
              input.addEventListener("blur", () => {
                if (hasSubmitted) validateField(input);
              });
              input.addEventListener("input", () => {
                if (hasSubmitted) validateField(input);
              });
            });

            form.addEventListener("submit", (e) => {
              e.preventDefault();
              hasSubmitted = true;
              const v1 = validateField(nameInput);
              const v2 = validateField(emailInput);
              const v3 = validateField(mobileInput);
              const v4 = validateField(msgInput);
              if (!v1 || !v2 || !v3 || !v4) return;

              const submitBtn = form.querySelector("button[type='submit']");
              submitBtn.disabled = true;
              submitBtn.innerHTML = `<span class="btn__label">جارٍ الإرسال…</span>`;

              const payload = {
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                mobile: mobileInput.value.trim(),
                message: msgInput.value.trim()
              };

              setTimeout(() => {
                if (CONFIG.contactEndpoint) {
                  fetch(CONFIG.contactEndpoint, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload)
                  }).catch(() => {});
                }
                const measuredHeight = widget.getBoundingClientRect().height;
                if (measuredHeight > 0) {
                  widget.style.minHeight = `${Math.ceil(measuredHeight)}px`;
                }
                widget.innerHTML = `
                  <div class="form-success" role="status" aria-live="polite">
                    <div class="form-success-icon">${ICONS.check}</div>
                    <p class="form-success-title">تم إرسال رسالتك بنجاح، جزاكم الله خيرًا.</p>
                    <button type="button" class="btn btn-outline" data-reset-contact><span class="btn__label">إرسال رسالة أخرى</span></button>
                  </div>`;
                const resetBtn = widget.querySelector("[data-reset-contact]");
                if (resetBtn) {
                  resetBtn.addEventListener("click", () => {
                    const fresh = document.createElement("div");
                    fresh.innerHTML = renderContactSection("راسلنا", "تواصل معنا");
                    const freshWidget = fresh.querySelector("[data-contact-widget]");
                    if (freshWidget) {
                      widget.style.minHeight = "";
                      widget.innerHTML = freshWidget.innerHTML;
                      bindForm();
                    }
                  });
                }
              }, 600);
            });
          }
          bindForm();
        });
      }

      /* Hash Router */
      function parseHash() {
        const raw = (location.hash || "#/").replace(/^#/, "");
        const [pathPart, queryPart = ""] = raw.split("?");
        const cleanPath = "/" + pathPart.replace(/^\/+|\/+$/g, "");
        const segments = cleanPath === "/" ? [] : cleanPath.slice(1).split("/");
        const query = new URLSearchParams(queryPart);
        return { path: cleanPath === "/" ? "/" : "/" + segments.join("/"), segments, query };
      }

      function resolvePage(route) {
        const { segments, query } = route;
        if (segments.length === 0) return renderHome();
        const [s0, s1, s2] = segments;

        if (s0 === "about" && segments.length === 1) return renderAbout();
        if (s0 === "books" && segments.length === 1) return renderBooksList(query.get("page"));
        if (s0 === "books" && segments.length === 2) return renderBookDetails(s1);

        if (s0 === "khutab" && segments.length === 1) return renderKhutabList(query.get("page"));
        if (s0 === "khutab" && segments.length === 2) return renderKhutbaDetails(s1);

        if (s0 === "book-explanations" && segments.length === 1) return renderExplanationsList(query.get("page"));
        if (s0 === "book-explanations" && segments.length === 2) return renderExplanationSeries(s1, query.get("page"));
        if (s0 === "book-explanations" && segments.length === 3) return renderExplanationVideo(s1, s2);

        if (s0 === "programs" && segments.length === 1) {
          return renderCollectionList({ eyebrow: "برامج ودورات", title: "البرامج", items: DATA.programs, baseRoute: "/programs", pageParam: query.get("page") });
        }
        if (s0 === "programs" && segments.length === 2) {
          return renderProgramDetails(s1);
        }

        if (s0 === "questions" && segments.length === 1) {
          return renderCollectionList({ eyebrow: "أسئلة وأجوبة", title: "الأسئلة والنقاشات", items: DATA.questions, baseRoute: "/questions", pageParam: query.get("page") });
        }
        if (s0 === "questions" && segments.length === 2) {
          return renderCollectionDetails({ items: DATA.questions, id: s1, baseRoute: "/questions", textTitle: "نص السؤال والجواب", asideTitle: "أسئلة أخرى" });
        }

        if (s0 === "selections") {
          try {
            if (segments.length === 1) return renderSelectionsLevel1(query.get("cat") || "all", query.get("page"));
            if (segments.length === 2) return renderSelectionPlaylist(s1, query.get("page"));
            if (segments.length === 3) return renderSelectionVideo(s1, s2);
            return renderSelectionsNotFound();
          } catch {
            return renderSelectionsNotFound();
          }
        }

        if ((s0 === "articles" || s0 === "blog") && segments.length === 1) {
          return renderBlogList(query.get("cat") || "all", query.get("page") || "1");
        }
        if ((s0 === "articles" || s0 === "blog") && segments.length === 2) {
          const numId = Number(s1);
          const found = Number.isInteger(numId) && DATA.articles.some((a) => a.id === numId);
          return found ? renderBlogDetails(numId) : renderBlogList(query.get("cat") || "all", query.get("page") || "1");
        }

        if (s0 === "contact" && segments.length === 1) return renderContactPage();

        return renderHome();
      }

      const HERO_HEIGHT_KEY = "owais_hero_height_rem";

      function getSavedHeroHeight() {
        try {
          const raw = localStorage.getItem(HERO_HEIGHT_KEY);
          if (!raw) return null;
          const num = Number(raw);
          if (Number.isFinite(num) && num >= 28 && num <= 56) return Math.round(num);
        } catch {}
        return null;
      }

      function computePortraitHeightRem(heroRem) {
        return Math.max(12, Math.min(25, Math.round(heroRem * 0.45 * 10) / 10));
      }

      function updateBreadcrumbSchema(items) {
        const existing = document.getElementById("breadcrumb-jsonld");
        if (existing) existing.remove();
        if (!Array.isArray(items) || !items.length) return;
        const baseHref = location.href.split("#")[0];
        const schema = {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.label,
            item: item.route ? `${baseHref}${item.route}` : location.href
          }))
        };
        const script = document.createElement("script");
        script.id = "breadcrumb-jsonld";
        script.type = "application/ld+json";
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      }

      let activeTocCleanups = [];

      function initTocScroll(root) {
        activeTocCleanups.forEach((fn) => fn());
        activeTocCleanups = [];

        root.querySelectorAll("[data-toc-wrap]").forEach((wrap) => {
          const scroller = wrap.querySelector("[data-toc-scroll]");
          const list = scroller ? scroller.querySelector(".chapters-list, [data-toc-list]") : null;
          if (!scroller || !list) return;

          const topItems = Array.from(list.children);
          if (topItems.length < 5) {
            scroller.style.maxHeight = "";
            wrap.classList.remove("has-top-fade", "has-bottom-fade");
            return;
          }

          let scrollRaf = null;
          let resizeTimer = null;

          function updateFades() {
            const canScroll = scroller.scrollHeight - scroller.clientHeight > 2;
            const atTop = scroller.scrollTop <= 2;
            const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
            wrap.classList.toggle("has-top-fade", canScroll && !atTop);
            wrap.classList.toggle("has-bottom-fade", canScroll && !atBottom);
          }

          function measureFirstFour() {
            if (topItems.length < 5) return;
            scroller.style.maxHeight = "";
            wrap.classList.remove("has-top-fade", "has-bottom-fade");
          }

          function onScroll() {
            if (scrollRaf) return;
            scrollRaf = requestAnimationFrame(() => {
              scrollRaf = null;
              updateFades();
            });
          }

          function onResize() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(measureFirstFour, 150);
          }

          measureFirstFour();
          if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
              if (document.body.contains(scroller)) measureFirstFour();
            });
          }

          scroller.addEventListener("scroll", onScroll, { passive: true });
          window.addEventListener("resize", onResize);

          activeTocCleanups.push(() => {
            clearTimeout(resizeTimer);
            if (scrollRaf) cancelAnimationFrame(scrollRaf);
            scroller.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onResize);
          });
        });
      }

      let lastHandledLocationHash = location.hash || "#/";

      function isArticlesListRoute(route) {
        return route && route.segments.length === 1 && (route.segments[0] === "articles" || route.segments[0] === "blog");
      }

      function handleRouteChange() {
        const currentHash = location.hash || "#/";
        if (currentHash === lastHandledLocationHash) return;
        lastHandledLocationHash = currentHash;

        const route = parseHash();
        const app = document.getElementById("app");
        if (app && app.querySelector("[data-articles-archive]") && isArticlesListRoute(route)) {
          closeDrawer(false);
          closeSearch(false);
          updateActiveNav(route.path);
          syncArticlesPartialView(app, route.query.get("cat") || "all", route.query.get("page") || "1", {
            pushHistory: false,
            scrollAndFocus: true
          });
          return;
        }
        renderRoute();
      }

      function initHeroDescSync() {}

      let postPaintToken = 0;
      function runScrollDiagnostics() {
        try {
          const q1 = /(?:^|[?&])check=1(?:&|$)/.test(location.search || "");
          const q2 = /(?:^|[?&])check=1(?:&|$)/.test((location.hash || "").split("?")[1] || "");
          if (!q1 && !q2) return;
          const found = [];
          document.querySelectorAll("*").forEach((el) => {
            if (el === document.documentElement || el === document.body || el.tagName === "TEXTAREA") return;
            if (el.closest(".drawer-panel, .search-results, .exp-modal-backdrop")) return;
            const cs = getComputedStyle(el);
            if ((cs.overflowY === "auto" || cs.overflowY === "scroll") && el.scrollHeight > el.clientHeight + 1) {
              found.push({
                tag: el.tagName.toLowerCase(),
                className: typeof el.className === "string" ? el.className : "",
                width: Math.round(el.clientWidth),
                height: Math.round(el.clientHeight),
                scrollHeight: el.scrollHeight,
                clientHeight: el.clientHeight,
                overflowY: cs.overflowY
              });
            }
          });
          if (found.length) console.table(found);
          else console.info("لا توجد حاويات تمرير داخلية");
        } catch {}
      }
      function runDeferredAppLayout(token, app, route) {
        if (token !== postPaintToken || !app) return;
        pageLoadIdleDone = true;
        observeLazyImages(app);
        if (route) initSelectionsYouTube(app, route);
        initCarousels(app);
        initTocScroll(app);
        if (scrollControlsInitialized) {
          scheduleRefreshScrollMax();
        }
        runScrollDiagnostics();
      }

      function renderRoute() {
        const token = ++postPaintToken;
        lastHandledLocationHash = location.hash || "#/";
        const route = parseHash();
        const page = resolvePage(route);
        const app = document.getElementById("app");

        closeDrawer(false);
        closeSearch(false);
        window.scrollTo(0, 0);
        document.title = `${page.title} | ${CONFIG.siteTitle}`;
        if (page.description) {
          let metaDesc = document.querySelector('meta[name="description"]');
          if (metaDesc) metaDesc.setAttribute("content", page.description);
        }
        updateActiveNav(route.path);
        updateBreadcrumbSchema(page.breadcrumbs || null);

        app.classList.remove("page-enter");
        const existingHero = route.path === "/" && !window.__homeHydrated ? app.querySelector(":scope > section.home-hero[data-static-home]") : null;
        if (existingHero) {
          window.__homeHydrated = true;
          existingHero.style.display = "";
          const savedHeroHeight = getSavedHeroHeight();
          if (savedHeroHeight !== null) {
            existingHero.style.setProperty("--hero-height", savedHeroHeight + "rem");
            existingHero.style.setProperty("--hero-portrait-h", computePortraitHeightRem(savedHeroHeight) + "rem");
          }
          Array.from(app.children).forEach((el) => { if (el !== existingHero) el.remove(); });
          const tpl = document.createElement("template");
          tpl.innerHTML = page.html;
          const tplHero = tpl.content.querySelector("section.home-hero");
          if (tplHero) tplHero.remove();
          app.appendChild(tpl.content);
        } else {
          window.__homeHydrated = true;
          app.innerHTML = page.html;
        }
        const isFirstRoutePaint = !window.__initialRoutePainted;
        window.__initialRoutePainted = true;
        if (route.path !== "/") {
          if (!isFirstRoutePaint) {
            requestAnimationFrame(() => {
              if (token === postPaintToken) app.classList.add("page-enter");
            });
          }
          const h1El = app.querySelector("h1");
          if (h1El && route.path.startsWith("/selections")) {
            h1El.setAttribute("tabindex", "-1");
            h1El.focus({ preventScroll: true });
          }
        }

        bindImageFallbacks(app);
        bindVideoPlayers(app);
        bindCardClicks(app);
        initArticlesList(app, route);
        initBlogSectionJump(app);
        initKhutabPagination(app);
        initTwoRowPagination(app);
        initSelectionsFilter(app);
        initContactForms(app);
        initReveal(app);
        initTimelines(app);
        initHeroDescSync(app);
        if (pageLoadIdleDone) {
          runDeferredAppLayout(token, app, route);
        } else {
          afterWindowLoadIdle(() => runDeferredAppLayout(token, app, route));
        }
      }

      /* Bootstrap */
      function initIdle() {
        const tasks = [
          () => { initScrollControls(); refreshScrollMax(); },
          () => initSearch(),
          () => initDrawer(),
          () => { setDailyMessage(); setHijriDate(); initDailyMessageModal(); }
        ];
        const runNext = () => {
          const fn = tasks.shift();
          if (!fn) return;
          try { fn(); } catch {}
          if (tasks.length) {
            if (typeof window.requestIdleCallback === "function") {
              window.requestIdleCallback(runNext, { timeout: 250 });
            } else {
              window.setTimeout(runNext, 1);
            }
          }
        };
        runNext();
      }

      function boot() {
        renderBrands();
        renderNavLinks();
        renderRoute();

        if (searchToggleBtn && !searchToggleBtn.innerHTML) {
          searchToggleBtn.innerHTML = ICONS.search;
        }
        if (searchToggleBtn) {
          searchToggleBtn.addEventListener("click", onEarlySearchClick);
        }
        if (openBtn) {
          openBtn.addEventListener("click", onEarlyDrawerClick);
        }
        const earlyTopBtn = document.getElementById("scroll-top-btn");
        if (earlyTopBtn) {
          earlyTopBtn.addEventListener("click", onEarlyScrollTopClick);
        }
        window.addEventListener("scroll", onEarlyScroll, { passive: true });
        window.addEventListener("hashchange", handleRouteChange);
        window.addEventListener("popstate", handleRouteChange);
        window.__appReady = true;
        if (window.__pendingOpen === "menu") {
          window.__pendingOpen = null;
          initDrawer();
          openDrawer();
        } else if (window.__pendingOpen === "search") {
          window.__pendingOpen = null;
          initSearch();
          openSearch();
        }

        const scheduleIdle = () => {
          if (typeof window.requestIdleCallback === "function") {
            window.requestIdleCallback(initIdle);
          } else {
            window.setTimeout(initIdle, 200);
          }
        };
        if (typeof window.requestAnimationFrame === "function") {
          window.requestAnimationFrame(scheduleIdle);
        } else {
          scheduleIdle();
        }
      }

      boot();
    })();
