// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Selected peer-reviewed publications by Haoran Chen on multimodal language models and visual representation.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Selected research and applied AI projects in multimodal learning and digital content forensics.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Curriculum vitae of Haoran Chen, a computer science master&#39;s student working on multimodal learning and computer vision.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-推荐阅读-分久必合-统一的伪造图像检测",
        
          title: "推荐阅读｜分久必合：统一的伪造图像检测",
        
        description: "当伪造方式不再泾渭分明，检测系统也该从多个专科模型走向一个统一入口。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/unified-fid-reading-note/";
          
        },
      },{id: "post-a-research-thread-on-visual-information-in-multimodal-llms",
        
          title: "a research thread on visual information in multimodal LLMs",
        
        description: "Three connected studies on visual layer selection, feature fusion, and connector design.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/visual-information-in-multimodal-llms/";
          
        },
      },{id: "news-one-paper-accepted-to-emnlp-2024-main",
          title: '🎉 One paper accepted to EMNLP 2024 Main.',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-to-cvpr-2025",
          title: '🎉 One paper accepted to CVPR 2025.',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-to-emnlp-2025-main-as-an-oral-presentation-️",
          title: '🎉 One paper accepted to EMNLP 2025 Main as an oral presentation🎙️.',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-to-acm-mm-2026",
          title: '🎉 One paper accepted to ACM MM 2026.',
          description: "",
          section: "News",},{id: "news-our-team-won-a-gold-award-in-general-aigc-audio-video-detection-at-the-ijcai-ecai-2026-grand-challenge",
          title: '🏆 Our team won a Gold Award in General AIGC Audio-Video Detection at...',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-to-aaai-2027",
          title: '🎉 One paper accepted to AAAI 2027.',
          description: "",
          section: "News",},{id: "projects-connector-selection",
          title: 'Connector Selection',
          description: "Analyzing how visual-language connectors preserve or compress information in multimodal models.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/connector-selection/";
            },},{id: "projects-企管星-专家智能体",
          title: '企管星 · 专家智能体',
          description: "An enterprise expert-agent platform offering domain-specific guidance across management, finance, technology, production, and lean operations.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/expert-agent/";
            },},{id: "projects-慧鉴ai",
          title: '慧鉴AI',
          description: "A digital content forensics agent combining rapid screening, multi-source review, and evidence reporting for images, videos, and documents.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/huijian-ai/";
            },},{id: "projects-multi-layer-feature-fusion",
          title: 'Multi-Layer Feature Fusion',
          description: "Comparing methods for combining complementary visual features across encoder layers.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/multi-layer-feature-fusion/";
            },},{id: "projects-visual-layer-selection",
          title: 'Visual Layer Selection',
          description: "Studying which visual encoder layers provide the most useful signals for multimodal language models.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/visual-layer-selection/";
            },},{id: "projects-无铭ai",
          title: '无铭AI',
          description: "A WeChat-based AI assistant combining conversational AI, image generation, document reading, speaking practice, and scenario writing.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/wuming-ai/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%68%61%6F%72%61%6E%63%68%72@%31%36%33.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/MuskAI", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=o6krwYkAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
