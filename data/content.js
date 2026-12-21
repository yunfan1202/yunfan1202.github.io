window.PAPERS = [
  {
    "id": "newsjudgment",
    "short": "What Readers Take Away",
    "title": "What Readers Take Away: Sensemaking and Selective Uptake of Differentiated AI Feedback in News Judgment",
    "authors": "Yaojie Wang, Yunfan Ye†, Xinyue Zhang, Fang Liu, Shijian Luo†",
    "venue": "CHI",
    "year": 2027,
    "date": "2027",
    "theme": "design",
    "desc": "A study of 22 participants shows selective uptake of AI feedback in news judgment. Knowing what to check does not guarantee verification, and reusing concerns does not establish strategy transfer.",
    "links": {
      "Venue": "https://chi2027.acm.org/"
    },
    "image": "papers/2027-CHI-What Readers Take Away：Sensemaking and Selective Uptake of Differentiated AI Feedback in News Judgment/media/main.webp",
    "cover": "papers/2027-CHI-What Readers Take Away：Sensemaking and Selective Uptake of Differentiated AI Feedback in News Judgment/media/cover.webp",
    "category": "hci",
    "selected": true,
    "abstract": "Large language models (LLMs) increasingly provide multiple perspectives for news judgment, yet little is known about how readers make sense of such feedback. We investigate this through an empirical study of readers interacting with NewsCues, a research prototype that presents multiple AI feedback outputs with distinct checking focuses for the same news item. Twenty-two participants completed 12 sequential news judgment tasks, first forming their own judgments and then reviewing five anonymous feedback outputs. Readers understood feedback through its perceived checking functions rather than predefined roles. Some concerns highlighted in earlier feedback reappeared selectively in later initial reasons, suggesting situated re-expression rather than strategy transfer. Feedback was valued when it contributed new and relevant checking resources, while knowing what to check did not necessarily enable verification. We discuss implications for designing AI systems that help readers identify what deserves checking while preserving the boundary between attention guidance and verification.",
    "bibtex": ""
  },
  {
    "id": "dcgs",
    "short": "DCGS",
    "title": "DCGS: Diffusion-Prior-Guided Controllable Style Transfer for 3D Gaussian Splatting",
    "authors": "Boyu He, Yunfan Ye†, Xichen Tan†, Zhiping Cai†",
    "venue": "AAAI",
    "year": 2027,
    "date": "2027",
    "theme": "generation",
    "desc": "DCGS uses diffusion priors and primitive-level 3D semantic anchoring to enable global and local style transfer in Gaussian scenes, preserving geometry and reducing style leakage.",
    "links": {
      "Preprint": "https://arxiv.org/abs/2612.12538",
      "Code": "https://github.com/iiiiiiiword/DCGS"
    },
    "image": "papers/2027-AAAI-DCGS：Diffusion-Prior-Guided Controllable Style Transfer for 3D Gaussian Splatting/media/main.webp",
    "cover": "papers/2027-AAAI-DCGS：Diffusion-Prior-Guided Controllable Style Transfer for 3D Gaussian Splatting/media/cover.webp",
    "category": "ai",
    "selected": true,
    "abstract": "3D Gaussian Splatting (3DGS) enables efficient, high-fidelity scene representation, creating new opportunities for interactive 3D content editing and artistic creation. However, high-quality and controllable style transfer for 3DGS remains challenging. Existing approaches often use context-agnostic style supervision or image-level masks for local control. Because these signals do not explicitly align style regions with 3D scene semantics, they can yield mismatched style patterns, structural distortions, and style leakage into nearby regions. To address this, we propose DCGS, a diffusion-prior-guided framework for controllable 3DGS style transfer, supporting both global and local stylization. DCGS combines geometry-aware refinement, primitive-level semantic anchoring, and context-aware style matching. It first stabilizes the reconstructed 3DGS by suppressing abnormally broad, low-opacity Gaussian primitives, then lifts user-specified 2D masks into editable Gaussian regions for local control. Finally, a two-stage process uses diffusion priors for color initialization and style optimization, improving stylization quality. Experiments show that, compared with existing NeRF-based and 3DGS-based style transfer methods, DCGS produces faithful artistic textures, maintains stable geometry, reduces semantic mismatches and boundary leakage, and supports flexible local control.",
    "bibtex": ""
  },
  {
    "id": "cggt",
    "short": "CGGT",
    "title": "CGGT: Curve-Grounded Geometry Transformer for 3D Parametric Curve Reconstruction",
    "authors": "Zhirui Gao*, Renjiao Yi*, Yunfan Ye, Ruizhen Hu, Chenyang Zhu, Wei Chen†, Kai Xu†",
    "venue": "SIGGRAPH Asia",
    "year": 2026,
    "theme": "visual",
    "desc": "CGGT reconstructs editable 3D parametric curves from sparse, unposed images using a geometry-aware transformer. The Wireframe-100K dataset supports learning structural curves that generalize to real-world inputs.",
    "links": {
      "Paper": "https://doi.org/10.1145/3829340.3842167",
      "Preprint": "https://arxiv.org/abs/2609.14521"
    },
    "image": "papers/2026-SIGGRAPH Asia-CGGT：Curve-Grounded Geometry Transformer for 3D Parametric Curve Reconstruction/media/main.webp",
    "category": "ai",
    "selected": false,
    "abstract": "Recovering editable 3D parametric curves from 2D images is a fundamental challenge in computer graphics, bridging pixel-based perception and vector-based CAD modeling. Existing NeRF- and 3DGS-based methods often rely on dense calibrated views, precomputed 2D edge maps, and costly per-scene optimization, limiting their applicability to casually captured real-world inputs. We propose CGGT, a Curve-Grounded Geometry Transformer that directly grounds 3D-consistent 2D curve instances in the image space from sparse, unposed multi-view images. CGGT combines a geometry-aware transformer encoder for multi-view feature learning with a curve-aware masked-attention decoder for cross-view instance association. In a single forward pass, it predicts camera parameters, dense depth maps, and instance-level 2D curve masks, which are then lifted into 3D and refined through a fast parametric optimization stage to recover compact, editable 3D curve primitives. To support structured curve learning, we introduce Wireframe-100K, a large-scale dataset comprising 100,000 CAD models with diverse topologies, realistic multi-view renderings, and accurate parametric curve annotations. Extensive experiments show that our framework achieves substantial improvements in both reconstruction accuracy and efficiency, particularly under challenging sparse-view settings and in separating persistent 3D structural edges from view-dependent image edges caused by silhouettes, textures, and appearance variations. Despite being trained solely on synthetic data, CGGT generalizes well to real-world images, demonstrating its potential for practical CAD-style wireframe reconstruction from unconstrained visual inputs.",
    "bibtex": "",
    "date": "2026-11-30",
    "cover": "papers/2026-SIGGRAPH Asia-CGGT：Curve-Grounded Geometry Transformer for 3D Parametric Curve Reconstruction/media/cover.webp"
  },
  {
    "id": "scenemat",
    "short": "SceneMat",
    "title": "SceneMat: Procedural Material Authoring for Multi-Object 3D Scenes via Reference-Guided Optimization",
    "authors": "Pengfei Zhang, Yunfan Ye†, Wenzhao Dai, Fang Liu†",
    "venue": "ACM MM",
    "year": 2026,
    "theme": "generation",
    "desc": "SceneMat turns text or image references into editable procedural materials for multi-object 3D scenes. Scene-aware reference decomposition and VLM-guided iterative editing optimize material graphs.",
    "links": {
      "Paper": "https://doi.org/10.1145/3767308.3836128",
      "University report": "https://design.hnu.edu.cn/info/1162/9318.htm"
    },
    "image": "papers/2026-ACM MM-SceneMat：Procedural Material Authoring for Multi-Object 3D Scenes via Reference-Guided Optimization/media/main.webp",
    "category": "ai",
    "selected": true,
    "abstract": "Procedural materials, typically represented as computational graphs, are widely adopted in 3D content creation because they enable editable, reusable, and highly controllable appearance design. To automate this expertise-intensive and time-consuming process, we study the problem of reference-guided stylized procedural material authoring for multi-object 3D scenes. This task poses three main challenges: (1) existing methods mostly assume single-object material optimization, which is insufficient for multi-object scenes; (2) stylized procedural materials are strongly coupled with object semantics and geometry; (3) procedural material authoring requires joint optimization over both structure and parameters, resulting in a highly complex optimization space. To address these challenges, we propose SceneMat, a reference-guided framework for procedural material authoring. Given a text or image reference, SceneMat first performs scene analysis to extract semantic, geometric, and spatial cues; it then refines scene-level references into object-level cues and performs material initialization; finally, it conducts material optimization through restricted VLM-driven iterative editing based on a structured intermediate representation. Experimental results show that the proposed method outperforms existing baselines in both image-guided and text-guided settings, achieving superior object-level and scene-level visual quality, as well as higher optimization correctness and efficiency.",
    "bibtex": "",
    "date": "2026-11-09",
    "cover": "papers/2026-ACM MM-SceneMat：Procedural Material Authoring for Multi-Object 3D Scenes via Reference-Guided Optimization/media/cover.webp"
  },
  {
    "id": "style",
    "short": "StyleGallery",
    "title": "StyleGallery: Training-free and Semantic-aware Personalized Style Transfer from Arbitrary Image References",
    "authors": "Boyu He*, Yunfan Ye*, Chang Liu, Weishang Wu, Fang Liu†, Zhiping Cai†",
    "venue": "CVPR",
    "year": 2026,
    "theme": "generation",
    "desc": "StyleGallery enables training-free, region-aware style transfer from arbitrary image references. Semantic clustering and matching allow personalized local stylization while preserving the global content structure.",
    "links": {
      "Paper": "https://openaccess.thecvf.com/content/CVPR2026/html/He_StyleGallery_Training-free_and_Semantic-aware_Personalized_Style_Transfer_from_Arbitrary_Image_CVPR_2026_paper.html",
      "Preprint": "https://arxiv.org/abs/2603.10354",
      "Project Page": "https://iiiiiiiword.github.io/SG-project-page/",
      "Code": "https://github.com/iiiiiiiword/StyleGallery"
    },
    "image": "papers/2026-CVPR-StyleGallery：Training-free and Semantic-aware Personalized Style Transfer from Arbitrary Image References/media/main.webp",
    "category": "ai",
    "selected": true,
    "abstract": "Despite the advancements in diffusion-based image style transfer, existing methods are commonly limited by 1) semantic gap: the style reference could miss proper content semantics, causing uncontrollable stylization; 2) reliance on extra constraints (e.g., semantic masks) restricting applicability; 3) rigid feature associations lacking adaptive global-local alignment, failing to balance fine-grained stylization and global content preservation. These limitations, particularly the inability to flexibly leverage style inputs, fundamentally restrict style transfer in terms of personalization, accuracy, and adaptability. To address these, we propose StyleGallery, a training-free and semantic-aware framework that supports arbitrary reference images as input and enables effective personalized customization. It comprises three core stages: semantic region segmentation (adaptive clustering on latent diffusion features to divide regions without extra inputs); clustered region matching (block filtering on extracted features for precise alignment); and style transfer optimization (energy function-guided diffusion sampling with regional style loss to optimize stylization). Experiments on our introduced benchmark demonstrate that StyleGallery outperforms state-of-the-art methods in content structure preservation, regional stylization, interpretability, and personalized customization, particularly when leveraging multiple style references. The source code and dataset are available at https://github.com/iiiiiiiword/StyleGallery.",
    "bibtex": "",
    "cover": "papers/2026-CVPR-StyleGallery：Training-free and Semantic-aware Personalized Style Transfer from Arbitrary Image References/media/cover.webp",
    "date": "2026-06"
  },
  {
    "id": "vps",
    "short": "Video Plot Segmentation",
    "title": "Video plot segmentation",
    "authors": "Xichen Tan*, Yuanjing Luo*, Yunfan Ye, Guang Yu, Chengyu Wang, Fang Liu†, Zhiping Cai",
    "venue": "Expert Systems with Applications",
    "year": 2026,
    "theme": "visual",
    "desc": "MangNet provides an expert-annotated benchmark for narrative-level video segmentation. The proposed Cluster Vision Transformer models recurring characters, objects, and backgrounds to identify plot boundaries.",
    "links": {
      "Paper": "https://doi.org/10.1016/j.eswa.2026.132422"
    },
    "image": "papers/2026-ESWA-Video plot segmentation/media/main.webp",
    "category": "ai",
    "selected": false,
    "abstract": "We present Video Plot Segmentation, a novel and fundamental task in video understanding that aims to automatically extract semantically coherent segments from videos, each corresponding to distinct narrative or thematic units. This task requires in-depth analysis and comprehension of video content and is motivated by the need for higher-level structural representations in video understanding. To tackle this challenging task, we introduce MangNet, the first benchmark for Video Plot Segmentation annotated by professional video editors. MangNet is designed to assess models’ ability to capture narrative coherence and to objectively evaluate plot segmentation performance. Furthermore, we propose the Cluster Vision Transformer (CiT), a model tailored for plot segmentation by modeling the consistency of narrative elements (i.e., characters, objects, and backgrounds) across different scenes while integrating spatio-temporal information. CiT operates primarily through ClusterAttention blocks consisting of two stages: a Cluster Stage, which captures correlations among characters, objects, and backgrounds by clustering spatial video tokens with dynamically updated cluster centers during training, and a Separate Attention Stage, which emphasizes plot discontinuities by applying self-attention over cluster tokens in spatio-temporal dimensions. Experimental results demonstrate that CiT achieves consistent improvements on the Video Plot Segmentation task and effectively delineates plot boundaries.",
    "bibtex": "",
    "date": "2026-04-09",
    "cover": "papers/2026-ESWA-Video plot segmentation/media/cover.webp"
  },
  {
    "id": "rag",
    "short": "RAG-Adapter",
    "title": "RAG-Adapter: A Plug-and-Play RAG-enhanced Framework for Long Video Understanding",
    "authors": "Xichen Tan, Yuanjing Luo†, Yunfan Ye†, Guang Yu, Fang Liu, Zhiping Cai",
    "venue": "IEEE TCSVT",
    "year": 2026,
    "theme": "visual",
    "desc": "RAG-Adapter retrieves video frames relevant to each question instead of sampling uniformly, improving eight multimodal models across four long-video benchmarks under equal input-frame budgets.",
    "links": {
      "Paper": "https://doi.org/10.1109/TCSVT.2026.3758384",
      "Preprint": "https://arxiv.org/abs/2503.08576"
    },
    "image": "papers/2026-IEEE TCSVT-RAG-Adapter：A Plug-and-Play RAG-enhanced Framework for Long Video Understanding/media/main.webp",
    "category": "ai",
    "selected": true,
    "abstract": "Multi-modal Large Language Models (MLLMs) with video understanding capabilities have demonstrated remarkable progress in recent years. Long video understanding benchmarks, such as Video-MME and MLVU, have been developed to comprehensively evaluate their video comprehension abilities. However, these benchmarks predominantly rely on uniform frame sampling during evaluation, which can omit question-relevant evidence before downstream inference. To this end, we introduce RAG-Adapter, a plug-and-play framework that selectively samples frames most relevant to each question, thereby reducing information loss during evaluation. Furthermore, we introduce Grouped-supervised Contrastive Learning (GCL), a fine-tuning objective that enhances RAG-Adapter’s sampling effectiveness through training on our specially constructed MMAT dataset. Across four video understanding benchmarks, RAG-Adapter improves the reported performance of all eight evaluated MLLMs over uniform sampling under equal input-frame budgets. For GPT-4o, accuracy on Video-MME increases from 61.2% to 70.2%, an absolute gain of 9.0 percentage points. RAG-Adapter also outperforms the compared frame-selection methods on the Video-MME subset. These results demonstrate the effectiveness of question-aware frame selection for long-video understanding.",
    "bibtex": "",
    "date": "2026-01",
    "cover": "papers/2026-IEEE TCSVT-RAG-Adapter：A Plug-and-Play RAG-enhanced Framework for Long Video Understanding/media/cover.webp"
  },
  {
    "id": "pidinet",
    "short": "PIDINet-MC",
    "title": "PIDINet-MC: Real-Time Multi-Class Edge Detection with PiDiNet",
    "authors": "Mingming Huang, Yunfan Ye†, Zhiping Cai",
    "venue": "Computers, Materials & Continua",
    "year": 2025,
    "theme": "visual",
    "desc": "A lightweight PiDiNet-based model predicts edges caused by changes in reflectance, illumination, surface normals, and depth in real time, using dynamic class balancing to improve semantic edge detection.",
    "links": {
      "Paper": "https://doi.org/10.32604/cmc.2025.072399"
    },
    "image": "papers/2025-CMC-PIDINet-MC：Real-Time Multi-Class Edge Detection with PiDiNet/media/main.webp",
    "category": "ai",
    "selected": false,
    "abstract": "As a fundamental component in computer vision, edges can be categorized into four types based on discontinuities in reflectance, illumination, surface normal, or depth. While deep CNNs have significantly advanced generic edge detection, real-time multi-class semantic edge detection under resource constraints remains challenging. To address this, we propose a lightweight framework based on PiDiNet that enables fine-grained semantic edge detection. Our model simultaneously predicts background and four edge categories from full-resolution inputs, balancing accuracy and efficiency. Key contributions include: a multi-channel output structure expanding binary edge prediction to five classes, supported by a deep supervision mechanism; a dynamic class-balancing strategy combining adaptive weighting with physical priors to handle extreme class imbalance; and maintained architectural efficiency enabling real-time inference. Extensive evaluations on BSDS-RIND show our approach achieves accuracy competitive with state-of-the-art methods while operating in real time.",
    "bibtex": "",
    "date": "2025-12-09",
    "cover": "papers/2025-CMC-PIDINet-MC：Real-Time Multi-Class Edge Detection with PiDiNet/media/cover.webp"
  },
  {
    "id": "starburst",
    "short": "StarBurst",
    "title": "StarBurst: Aiding Design Ideation Through AI-Generated Remote Associations",
    "authors": "Pengfei Zhang*, Runqi Fang*, Fang Liu†, Yunfan Ye, Shenglan Cui, Ming Yin",
    "venue": "International Journal of Human–Computer Interaction",
    "year": 2025,
    "theme": "design",
    "desc": "StarBurst helps designers generate unexpected associations from images, explore their connections, and integrate them into design ideas. User studies demonstrate support for more diverse and creative ideation.",
    "links": {
      "Paper": "https://doi.org/10.1080/10447318.2025.2582774"
    },
    "image": "papers/2025-IJHCI-StarBurst：Aiding Design Ideation Through AI-Generated Remote Associations/media/main.webp",
    "category": "hci",
    "selected": false,
    "abstract": "Remote associations play a crucial role in enhancing creativity during design ideation, yet designers face challenges in effectively creating and integrating them. Our formative study (N = 5) shows the potential of AI-generated remote associations to facilitate this process, but there are still challenges to understand and apply them. To address these, we propose StarBurst, which supports design ideation through AI-generated remote associations. It consists of three core components: (1) generating diverse remote associations from images to expand creative possibilities; (2) constructing an attribute map to explore connections between associative elements; and (3) providing suggestions to integrate these associations into the final design idea. Through two forms of user studies (N = 32, N = 16), we found that StarBurst outperformed designers in generating remote associations and provided more effective support for diverse and creative idea development compared to the baseline system. Additionally, we discussed how users’ usage patterns and perceptions influence StarBurst’s effectiveness.",
    "bibtex": "",
    "date": "2025-12-01",
    "cover": "papers/2025-IJHCI-StarBurst：Aiding Design Ideation Through AI-Generated Remote Associations/media/cover.webp"
  },
  {
    "id": "waterbeauty",
    "short": "Where Watermark Meets Beauty",
    "title": "Where Watermark Meets Beauty: Expert-Guided Aesthetic Visible Watermarking for Digital Artworks",
    "authors": "Changjuan Ran, Fang Liu†, Runqi Fang, Xiangyu Meng, Shenglan Cui, Yunfan Ye",
    "venue": "ACM MM",
    "year": 2025,
    "theme": "generation",
    "desc": "An expert-informed vision-language model workflow generates and iteratively evaluates visible watermark designs, balancing copyright protection with the aesthetics of digital artworks.",
    "links": {
      "Paper": "https://doi.org/10.1145/3746027.3754738"
    },
    "image": "papers/2025-ACM MM-Where Watermark Meets Beauty：Expert-Guided Aesthetic Visible Watermarking for Digital Artworks/media/main.webp",
    "category": "ai",
    "selected": false,
    "abstract": "In the era of widespread digital art dissemination, visible watermarks provide immediate copyright identification by overlaying visible markers, addressing the lag issue of invisible watermarks that are difficult to prevent in advance due to post hoc evidence collection, thus meeting artists’ needs for preemptive prevention and explicit protection. However, existing approaches struggle to balance aesthetics and functionality. To address this challenge, we conducted an exploratory study with watermarking experts, identifying key principles, six common design patterns, and a systematic watermarking workflow. Based on these insights, we developed an end-to-end, perceptual-aware framework for aesthetic-preserving watermark embedding, modeled after expert workflows in 5 phases. Using the Chain-of-Thought strategy, we optimized prompt instructions to guide the Vision-Language Model in emulating experts’ decision-making, generating effective watermarking schemes and conducting objective visual evaluations. Iterative feedback optimization ensures watermarked images adhere to aesthetic principles. Quantitative and qualitative experiments demonstrate the system’s superiority over baseline methods in preserving aesthetics and ensuring effective copyright protection.",
    "bibtex": "",
    "date": "2025-10-27",
    "cover": "papers/2025-ACM MM-Where Watermark Meets Beauty：Expert-Guided Aesthetic Visible Watermarking for Digital Artworks/media/cover.webp"
  },
  {
    "id": "human",
    "short": "HumanSAM",
    "title": "HumanSAM: Classifying Human-centric Forgery Videos in Human Spatial, Appearance, and Motion Anomaly",
    "authors": "Chang Liu*, Yunfan Ye*, Fan Zhang, Qingyang Zhou, Yuchuan Luo, Zhiping Cai†",
    "venue": "ICCV",
    "year": 2025,
    "theme": "visual",
    "desc": "HumanSAM distinguishes spatial, appearance, and motion anomalies in human-centric forged videos by fusing video and depth features. It also introduces an annotated benchmark for fine-grained forgery classification.",
    "links": {
      "Paper": "https://openaccess.thecvf.com/content/ICCV2025/html/Liu_HumanSAM_Classifying_Human-centric_Forgery_Videos_in_Human_Spatial_Appearance_and_ICCV_2025_paper.html",
      "Preprint": "https://arxiv.org/abs/2507.19924",
      "Project Page": "https://dejian-lc.github.io/humansam/",
      "Code": "https://github.com/dejian-lc/humansam"
    },
    "image": "papers/2025-ICCV-HumanSAM：Classifying Human-centric Forgery Videos in Human Spatial, Appearance, and Motion Anomaly/media/main.jpg",
    "cover": "papers/2025-ICCV-HumanSAM：Classifying Human-centric Forgery Videos in Human Spatial, Appearance, and Motion Anomaly/media/cover.webp",
    "category": "ai",
    "selected": true,
    "abstract": "Numerous synthesized videos from generative models, especially human-centric ones that simulate realistic human actions, pose significant threats to human information security and authenticity. While progress has been made in binary forgery video detection, the lack of fine-grained understanding of forgery types raises concerns regarding both reliability and interpretability, which are critical for real-world applications. To address this limitation, we propose HumanSAM, a new framework that builds upon the fundamental challenges of video generation models. Specifically, HumanSAM aims to classify human-centric forgeries into three distinct types of artifacts commonly observed in generated content: spatial, appearance, and motion anomaly. To better capture the features of geometry, semantics and spatiotemporal consistency, we propose to generate the human forgery representation by fusing two branches of video understanding and spatial depth. We also adopt a rank-based confidence enhancement strategy during the training process to learn more robust representation by introducing three prior scores. For training and evaluation, we construct the first public benchmark, the Human-centric Forgery Video (HFV) dataset, with all types of forgeries carefully annotated semi-automatically. In our experiments, HumanSAM yields promising results in comparison with state-of-the-art methods, both in binary and multi-class forgery classification.",
    "bibtex": "",
    "date": "2025-10-19"
  },
  {
    "id": "nonlocal",
    "short": "Non-Local 4D CT",
    "title": "Non-Local Guided Neural Fields for 4D CT Reconstruction",
    "authors": "Qingyang Zhou, Yunfan Ye†, Zhihuang Liu, Chang Liu, Zhiping Cai",
    "venue": "IEEE TCSVT",
    "year": 2025,
    "date": "2025-08-20",
    "theme": "visual",
    "desc": "NG-NeRF combines 3D and 4D hash grids with non-local attention to distinguish static and dynamic regions, improving reconstruction quality in complex medical and industrial CT scenes.",
    "links": {
      "Paper": "https://doi.org/10.1109/TCSVT.2025.3600922"
    },
    "image": "papers/2025-IEEE TCSVT-Non-Local Guided Neural Fields for 4D CT Reconstruction/media/main.webp",
    "cover": "papers/2025-IEEE TCSVT-Non-Local Guided Neural Fields for 4D CT Reconstruction/media/cover.webp",
    "category": "ai",
    "selected": false,
    "abstract": "Dynamic CT reconstruction plays a crucial role in both medical and industrial applications. However, existing 4D CT reconstruction methods typically rely on complex regularization techniques or external large-scale training datasets, posing challenges for reconstruction quality and generalization when handling complex object motion and varied imaging modes. Neural Radiance Fields (NeRF) offer a promising approach to dynamic CT reconstruction, but existing NeRF-based methods often assume that the scene is low-rank, limiting their representation capabilities. To address these issues, we propose NG-NeRF. First, we combine 3D and 4D hash grids for scene representation, effectively reducing temporal redundancy in static regions of dynamic scenes while improving the model’s representation capabilities and efficiency. Next, we design a non-local hash attention module to establish non-local dependencies between the features of different hash grids. This guides the model to adaptively select features based on hash table load information, significantly alleviating hash collisions and achieving the decoupling of dynamic and static regions. Besides, we introduce global continuity by employing mask positional encoding, which helps reduce the noise often introduced by grid features. Our experimental results on medical and industrial datasets demonstrate that the proposed method outperforms existing state-of-the-art methods by 5.84 dB and 3.4 dB, respectively, and exhibits excellent generalization ability across different 4D CT scenarios.",
    "bibtex": ""
  },
  {
    "id": "deblur",
    "short": "DeblurTomo",
    "title": "DeblurTomo: Self-Supervised Computed Tomography Reconstruction from Blurry Images",
    "authors": "Qingyang Zhou, Guofeng Lu, Yunfan Ye†, Zhiping Cai",
    "venue": "Computers, Materials & Continua",
    "year": 2025,
    "theme": "visual",
    "desc": "DeblurTomo reconstructs sharp CT volumes from blurry projections through self-supervised neural representations and learned ray corrections, without external training data or blur measurements.",
    "links": {
      "Paper": "https://doi.org/10.32604/cmc.2025.066810"
    },
    "image": "papers/2025-CMC-DeblurTomo：Self-Supervised Computed Tomography Reconstruction from Blurry Images/media/main.webp",
    "category": "ai",
    "selected": false,
    "abstract": "Computed Tomography (CT) reconstruction is essential in medical imaging and other engineering fields. However, blurring of the projection during CT imaging can lead to artifacts in the reconstructed images. Projection blur combines factors such as larger ray sources, scattering and imaging system vibration. To address the problem, we propose DeblurTomo, a novel self-supervised learning-based deblurring and reconstruction algorithm that efficiently reconstructs sharp CT images from blurry input without needing external data and blur measurement. Specifically, we constructed a coordinate-based implicit neural representation reconstruction network, which can map the coordinates to the attenuation coefficient in the reconstructed space for more convenient ray representation. Then, we model the blur as a weighted sum of offset rays and design the Ray Correction Network (RCN) and Weight Proposal Network (WPN) to fit these rays and their weights by multi-view consistency and geometric information, thereby extending 2D deblurring to 3D space. In the training phase, we use the blurry input as the supervision signal to optimize the reconstruction network, the RCN, and the WPN simultaneously. Extensive experiments on the widely used synthetic dataset show that DeblurTomo performs superiorly on the limited-angle and sparse-view in the simulated blurred scenarios. Further experiments on real datasets demonstrate the superiority of our method in practical scenarios.",
    "bibtex": "",
    "date": "2025-07-03",
    "cover": "papers/2025-CMC-DeblurTomo：Self-Supervised Computed Tomography Reconstruction from Blurry Images/media/cover.webp"
  },
  {
    "id": "allvb",
    "short": "ALLVB",
    "title": "ALLVB: All-in-One Long Video Understanding Benchmark",
    "authors": "Xichen Tan, Yuanjing Luo, Yunfan Ye, Fang Liu†, Zhiping Cai",
    "venue": "AAAI",
    "year": 2025,
    "theme": "visual",
    "desc": "ALLVB evaluates nine long-video understanding capabilities using 1,376 videos averaging nearly two hours and 252,000 question–answer pairs, revealing limitations of advanced multimodal models.",
    "links": {
      "Paper": "https://doi.org/10.1609/aaai.v39i7.32775",
      "Preprint": "https://arxiv.org/abs/2503.07298",
      "Dataset": "https://huggingface.co/datasets/ALLVB/ALLVB"
    },
    "image": "papers/2025-AAAI-ALLVB：All-in-One Long Video Understanding Benchmark/media/main.jpg",
    "cover": "papers/2025-AAAI-ALLVB：All-in-One Long Video Understanding Benchmark/media/cover.webp",
    "category": "ai",
    "selected": false,
    "abstract": "From image to video understanding, the capabilities of Multimodal LLMs (MLLMs) are increasingly powerful. However, most existing video understanding benchmarks are relatively short, which makes them inadequate for effectively evaluating the long-sequence modeling capabilities of MLLMs. This highlights the urgent need for a comprehensive and integrated long video understanding benchmark to assess the ability of MLLMs thoroughly. To this end, we propose ALLVB (ALL-in-One Long Video Understanding Benchmark). ALLVB’s main contributions include: 1) It integrates 9 major video understanding tasks. These tasks are converted into video QA formats, allowing a single benchmark to evaluate 9 different video understanding capabilities of MLLMs, highlighting the versatility, comprehensiveness, and challenging nature of ALLVB. 2) A fully automated annotation pipeline using GPT-4o is designed, requiring only human quality control, which facilitates the maintenance and expansion of the benchmark. 3) It contains 1,376 videos across 16 categories, averaging nearly 2 hours each, with a total of 252k QAs. To the best of our knowledge, it is the largest long video understanding benchmark in terms of the number of videos, average duration, and number of QAs. We have tested various mainstream MLLMs on ALLVB, and the results indicate that even the most advanced commercial models have significant room for improvement. This reflects the benchmark’s challenging nature and demonstrates the substantial potential for development in long video understanding.",
    "bibtex": "",
    "date": "2025-04-11"
  },
  {
    "id": "ct",
    "short": "STNF4D",
    "title": "Spatiotemporal-aware Neural Fields for Dynamic CT Reconstruction",
    "authors": "Qingyang Zhou, Yunfan Ye†, Zhiping Cai",
    "venue": "AAAI",
    "year": 2025,
    "theme": "visual",
    "desc": "STNF4D represents dynamic CT scenes with compact, orthogonal hash-grid volumes. A spatiotemporal transformer guides feature selection and optimization to mitigate reconstruction artifacts and improve image quality.",
    "links": {
      "Paper": "https://ojs.aaai.org/index.php/AAAI/article/view/33177",
      "Project Page": "https://qingyangzhou69.github.io/STNF4D/",
      "Code": "https://github.com/qingyangzhou69/STNF4D_code"
    },
    "image": "papers/2025-AAAI-Spatiotemporal-Aware Neural Fields for Dynamic CT Reconstruction/media/poster.webp",
    "cover": "papers/2025-AAAI-Spatiotemporal-Aware Neural Fields for Dynamic CT Reconstruction/media/poster.webp",
    "category": "ai",
    "selected": true,
    "abstract": "We propose a dynamic Computed Tomography (CT) reconstruction framework called STNF4D (SpatioTemporal-aware Neural Fields). First, we represent the 4D scene using four orthogonal volumes and compress these volumes into more compact hash grids. Compared to the plane decomposition method, this method enhances the model’s capacity while keeping the representation compact and efficient. However, in densely predicted high-resolution dynamic CT scenes, the lack of constraints and hash conflicts in the hash grid features lead to obvious dot-like artifact and blurring in the reconstructed images. To address these issues, we propose the Spatiotemporal Transformer (ST-Former) that guides the model in selecting and optimizing features by sensing the spatiotemporal information in different hash grids, significantly improving the quality of reconstructed images. We conducted experiments on medical and industrial datasets covering various motion types, sampling modes, and reconstruction resolutions. Experimental results show that our method outperforms the second-best by 5.99 dB and 4.11 dB in medical and industrial scenes, respectively.",
    "bibtex": "",
    "motion": {
      "type": "video",
      "src": "papers/2025-AAAI-Spatiotemporal-Aware Neural Fields for Dynamic CT Reconstruction/media/clip.mp4"
    },
    "date": "2025-04-11"
  },
  {
    "id": "plagiarism",
    "short": "Visual Plagiarism Detection",
    "title": "Integrating conceptual and visual representations with domain expertise for scalable visual plagiarism detection",
    "authors": "Shenglan Cui, Zhixiong Liu, Fang Liu†, Yunfan Ye, Mohan Zhang",
    "venue": "Expert Systems with Applications",
    "year": 2024,
    "date": "2024-12-16",
    "theme": "design",
    "desc": "A multi-grained plagiarism detection framework retrieves conceptually similar artworks and matches salient visual elements using expert-defined criteria, with poster design as a running case.",
    "links": {
      "Paper": "https://doi.org/10.1016/j.eswa.2024.125974"
    },
    "image": "papers/2024-ESWA-Integrating conceptual and visual representations with domain expertise for scalable visual plagiarism detection/media/main.webp",
    "cover": "papers/2024-ESWA-Integrating conceptual and visual representations with domain expertise for scalable visual plagiarism detection/media/cover.webp",
    "category": "ai",
    "selected": false,
    "abstract": "The broad sharing and rapid dissemination of digital artworks have aggravated plagiarism issues, raising significant concerns about original creation and copyright protection. However, the mode of plagiarism remains unexplored, leading to unsatisfactory outcomes of existing methods based on duplicate or similarity checks. In this study, using poster design as a running case, we propose an expertise-based multi-grained detection framework that integrates conceptual (coarse-grained) and visual (fine-grained) representations to identify suspect cases. First, a contrastive learning-driven multi-modal pre-training framework for coarse-grained retrieval is used to collect images that share similar concepts. Second, in collaboration with domain experts, we integrate a simple yet effective valuable object extraction method and fine-grained feature matching that relies on visual plagiarism criteria. Experimental results demonstrate that our method outperforms the existing visual plagiarism detection methods, and image retrieval method. We also compare our method with the chatGPT for evaluating artwork plagiarism. Furthermore, we propose three potential application scenarios and discuss how to develop technology-based creativity protection methods.",
    "bibtex": ""
  },
  {
    "id": "crosshand",
    "short": "Cross-Hand Policies",
    "title": "Learning Cross-Hand Policies of High-DOF Reaching and Grasping",
    "authors": "Qijin She, Shishun Zhang, Yunfan Ye, Ruizhen Hu, Kai Xu†",
    "venue": "ECCV",
    "year": 2024,
    "date": "2024-10-30",
    "theme": "visual",
    "desc": "A gripper-agnostic policy predicts finger-level keypoint motions and adapts them to individual dexterous hands, enabling reaching and grasping skills to transfer across different robotic grippers.",
    "links": {
      "Paper": "https://doi.org/10.1007/978-3-031-73404-5_16",
      "Preprint": "https://arxiv.org/abs/2404.09150",
      "Project Page": "https://qijinshe.github.io/IBS-Retargeting.github.io/"
    },
    "image": "papers/2024-ECCV-Learning Cross-Hand Policies of High-DOF Reaching and Grasping/media/poster.webp",
    "cover": "papers/2024-ECCV-Learning Cross-Hand Policies of High-DOF Reaching and Grasping/media/poster.webp",
    "motion": {
      "type": "video",
      "src": "papers/2024-ECCV-Learning Cross-Hand Policies of High-DOF Reaching and Grasping/media/clip.mp4"
    },
    "category": "ai",
    "selected": false,
    "abstract": "Reaching-and-grasping is a fundamental skill for robotic manipulation, but existing methods usually train models on a specific gripper and cannot be reused on another gripper. In this paper, we propose a novel method that can learn a unified policy model that can be easily transferred to different dexterous grippers. Our method consists of two stages: a gripper-agnostic policy model that predicts the displacements of pre-defined key points on the gripper, and a gripper-specific adaptation model that translates these displacements into adjustments for controlling the grippers’ joints. The gripper state and interactions with objects are captured at the finger level using robust geometric representations, integrated with a transformer-based network to address variations in gripper morphology and geometry. In the experiments, we evaluate our method on several dexterous grippers and diverse objects, and the result shows that our method significantly outperforms the baseline methods. Pioneering the transfer of grasp policies across dexterous grippers, our method effectively demonstrates its potential for learning generalizable and transferable manipulation skills for various robotic hands.",
    "bibtex": ""
  },
  {
    "id": "fedstyle",
    "short": "FedStyle",
    "title": "FedStyle: Style-Based Federated Learning Crowdsourcing Framework for Art Commissions",
    "authors": "Changjuan Ran, Yeting Guo†, Fang Liu†, Shenglan Cui, Yunfan Ye",
    "venue": "ICME",
    "year": 2024,
    "date": "2024-07-15",
    "theme": "design",
    "desc": "FedStyle supports art commission platforms with style-based retrieval without sharing artists’ original artworks. Federated alignment and contrastive learning address the heterogeneity of artists’ styles.",
    "links": {
      "Paper": "https://doi.org/10.1109/ICME57554.2024.10688004",
      "Preprint": "https://arxiv.org/abs/2404.16336"
    },
    "image": "papers/2024-ICME-FedStyle：Style-Based Federated Learning Crowdsourcing Framework for Art Commissions/media/main.webp",
    "cover": "papers/2024-ICME-FedStyle：Style-Based Federated Learning Crowdsourcing Framework for Art Commissions/media/cover.webp",
    "category": "ai",
    "selected": false,
    "abstract": "The unique artistic style is crucial to artists’ occupational competitiveness, yet prevailing Art Commission Platforms rarely support style-based retrieval. Meanwhile, the fast-growing generative AI techniques aggravate artists’ concerns about releasing personal artworks to public platforms. To achieve artistic style-based retrieval without exposing personal artworks, we propose FedStyle, a style-based federated learning crowdsourcing framework. It allows artists to train local style models and share model parameters rather than artworks for collaboration. However, most artists possess a unique artistic style, resulting in severe model drift among them. FedStyle addresses such extreme data heterogeneity by having artists learn their abstract style representations and align with the server, rather than merely aggregating model parameters lacking semantics. Besides, we introduce contrastive learning to meticulously construct the style representation space, pulling artworks with similar styles closer and keeping different ones apart in the embedding space. Extensive experiments on the proposed datasets demonstrate the superiority of FedStyle.",
    "bibtex": ""
  },
  {
    "id": "diff",
    "short": "DiffusionEdge",
    "title": "DiffusionEdge: Diffusion Probabilistic Model for Crisp Edge Detection",
    "authors": "Yunfan Ye*, Kai Xu*, Yuhang Huang†, Renjiao Yi, Zhiping Cai",
    "venue": "AAAI",
    "year": 2024,
    "theme": "visual",
    "desc": "DiffusionEdge adapts latent diffusion to general edge detection, producing crisp and accurate boundaries without post-processing. A decoupled denoising architecture and adaptive Fourier filtering support efficient inference.",
    "links": {
      "Paper": "https://ojs.aaai.org/index.php/AAAI/article/view/28490",
      "Preprint": "https://arxiv.org/abs/2401.02032",
      "Code": "https://github.com/GuHuangAI/DiffusionEdge",
      "News": "https://mp.weixin.qq.com/s/rHMO1nFCvz44tLVcpDWOPw"
    },
    "image": "papers/2024-AAAI-DiffusionEdge：Diffusion Probabilistic Model for Crisp Edge Detection/media/main.png",
    "cover": "papers/2024-AAAI-DiffusionEdge：Diffusion Probabilistic Model for Crisp Edge Detection/media/cover.webp",
    "category": "ai",
    "selected": true,
    "abstract": "Limited by the encoder-decoder architecture, learning-based edge detectors usually have difficulty predicting edge maps that satisfy both correctness and crispness. With the recent success of the diffusion probabilistic model (DPM), we found it is especially suitable for accurate and crisp edge detection since the denoising process is directly applied to the original image size. Therefore, we propose the first diffusion model for the task of general edge detection, which we call DiffusionEdge. To avoid expensive computational resources while retaining the final performance, we apply DPM in the latent space and enable the classic cross-entropy loss which is uncertainty-aware in pixel level to directly optimize the parameters in latent space in a distillation manner. We also adopt a decoupled architecture to speed up the denoising process and propose a corresponding adaptive Fourier filter to adjust the latent features of specific frequencies. With all the technical designs, DiffusionEdge can be stably trained with limited resources, predicting crisp and accurate edge maps with much fewer augmentation strategies. Extensive experiments on four edge detection benchmarks demonstrate the superiority of DiffusionEdge both in correctness and crispness. On the NYUDv2 dataset, compared to the second best, we increase the ODS, OIS (without post-processing) and AC by 30.2%, 28.1% and 65.1%, respectively. Code: https://github.com/GuHuangAI/DiffusionEdge.",
    "bibtex": "",
    "date": "2024-03-24"
  },
  {
    "id": "template",
    "short": "Template Matching",
    "title": "Learning Accurate Template Matching with Differentiable Coarse-to-Fine Correspondence Refinement",
    "authors": "Zhirui Gao, Renjiao Yi, Zheng Qin, Yunfan Ye, Chenyang Zhu, Kai Xu†",
    "venue": "Computational Visual Media",
    "year": 2024,
    "theme": "visual",
    "desc": "A differentiable coarse-to-fine correspondence framework aligns mask templates with grayscale images, combining edge-aware features and subpixel refinement for accurate geometric matching in challenging industrial scenes.",
    "links": {
      "Paper": "https://doi.org/10.1007/s41095-023-0333-9",
      "Preprint": "https://arxiv.org/abs/2303.08438"
    },
    "image": "papers/2024-CVM-Learning accurate template matching with differentiable coarse-to-fine correspondence refinement/media/main.jpg",
    "cover": "papers/2024-CVM-Learning accurate template matching with differentiable coarse-to-fine correspondence refinement/media/cover.webp",
    "category": "ai",
    "selected": false,
    "abstract": "Template matching is a fundamental task in computer vision and has been studied for decades. It plays an essential role in manufacturing industry for estimating the poses of different parts, facilitating downstream tasks such as robotic grasping. Existing methods fail when the template and source images have different modalities, cluttered backgrounds, or weak textures. They also rarely consider geometric transformations via homographies, which commonly exist even for planar industrial parts. To tackle the challenges, we propose an accurate template matching method based on differentiable coarse-to-fine correspondence refinement. We use an edge-aware module to overcome the domain gap between the mask template and the grayscale image, allowing robust matching. An initial warp is estimated using coarse correspondences based on novel structure-aware information provided by transformers. This initial alignment is passed to a refinement network using references and aligned images to obtain sub-pixel level correspondences which are used to give the final geometric transformation. Extensive evaluation shows that our method to be significantly better than state-of-the-art methods and baselines, providing good generalization ability and visually plausible results even on unseen real data.",
    "bibtex": "",
    "date": "2024-01-03"
  },
  {
    "id": "stedge",
    "short": "STEdge",
    "title": "STEdge: Self-Training Edge Detection With Multilayer Teaching and Regularization",
    "authors": "Yunfan Ye*, Renjiao Yi*, Zhiping Cai†, Kai Xu†",
    "venue": "IEEE TNNLS",
    "year": 2023,
    "theme": "visual",
    "desc": "STEdge learns edge detectors from unlabeled images through multilayer consistency regularization and iterative self-teaching. The framework demonstrates strong cross-dataset generalization with lightweight target-dataset refinement.",
    "links": {
      "Paper": "https://doi.org/10.1109/TNNLS.2023.3292905",
      "Preprint": "https://arxiv.org/abs/2201.05121",
      "Code": "https://github.com/yunfan1202/STEdge"
    },
    "image": "papers/2023-IEEE TNNLS-STEdge：Self-Training Edge Detection With Multilayer Teaching and Regularization/media/main.png",
    "cover": "papers/2023-IEEE TNNLS-STEdge：Self-Training Edge Detection With Multilayer Teaching and Regularization/media/cover.webp",
    "category": "ai",
    "selected": true,
    "abstract": "Learning-based edge detection has hereunto been strongly supervised with pixel-wise annotations which are tedious to obtain manually. We study the problem of self-training edge detection, leveraging the untapped wealth of large-scale unlabeled image datasets. We design a self-supervised framework with multilayer regularization and self-teaching. In particular, we impose a consistency regularization which enforces the outputs from each of the multiple layers to be consistent for the input image and its perturbed counterpart. We adopt L0-smoothing as the “perturbation” to encourage edge prediction lying on salient boundaries following the cluster assumption in self-supervised learning. Meanwhile, the network is trained with multilayer supervision by pseudo labels which are initialized with Canny edges and then iteratively refined by the network as the training proceeds. The regularization and self-teaching together attain a good balance of precision and recall, leading to a significant performance boost over supervised methods, with lightweight refinement on the target dataset. Through extensive experiments, our method demonstrates strong cross-dataset generality and can improve the original performance of edge detectors after self-training and fine-tuning.",
    "bibtex": "",
    "date": "2023-07-19"
  },
  {
    "id": "crisp",
    "short": "Delving into Crispness",
    "title": "Delving into Crispness: Guided Label Refinement for Crisp Edge Detection",
    "authors": "Yunfan Ye, Renjiao Yi, Zhirui Gao, Zhiping Cai†, Kai Xu†",
    "venue": "IEEE TIP",
    "year": 2023,
    "theme": "visual",
    "desc": "This work identifies noisy human-labeled edges as a major cause of thick predictions. Canny-guided label refinement enables existing edge detectors to produce sharper boundaries without non-maximal suppression.",
    "links": {
      "Paper": "https://doi.org/10.1109/TIP.2023.3289296",
      "Preprint": "https://arxiv.org/abs/2306.15172",
      "Code": "https://github.com/yunfan1202/Delving-into-Crispness"
    },
    "image": "papers/2023-IEEE TIP-Delving Into Crispness：Guided Label Refinement for Crisp Edge Detection/media/main.png",
    "cover": "papers/2023-IEEE TIP-Delving Into Crispness：Guided Label Refinement for Crisp Edge Detection/media/cover.webp",
    "category": "ai",
    "selected": true,
    "abstract": "Learning-based edge detection usually suffers from predicting thick edges. Through extensive quantitative study with a new edge crispness measure, we find that noisy human-labeled edges are the main cause of thick predictions. Based on this observation, we advocate that more attention should be paid on label quality than on model design to achieve crisp edge detection. To this end, we propose an effective Canny-guided refinement of human-labeled edges whose result can be used to train crisp edge detectors. Essentially, it seeks for a subset of over-detected Canny edges that best align human labels. We show that several existing edge detectors can be turned into a crisp edge detector through training on our refined edge maps. Experiments demonstrate that deep models trained with refined edges achieve significant performance boost of crispness from 17.4% to 30.6%. With the PiDiNet backbone, our method improves ODS and OIS by 12.2% and 12.6% on the Multicue dataset, respectively, without relying on non-maximal suppression. We further conduct experiments and show the superiority of our crisp edge detection for optical flow estimation and image segmentation.",
    "bibtex": "",
    "date": "2023-06-29"
  },
  {
    "id": "nef",
    "short": "Neural Edge Fields",
    "title": "NEF: Neural Edge Fields for 3D Parametric Curve Reconstruction from Multi-view Images",
    "authors": "Yunfan Ye, Renjiao Yi, Zhirui Gao, Chenyang Zhu, Zhiping Cai, Kai Xu†",
    "venue": "CVPR",
    "year": 2023,
    "theme": "visual",
    "desc": "NEF learns a view-independent neural field of 3D edges from calibrated multi-view images and extracts editable parametric curves, without 3D edge annotations or explicit cross-view correspondences.",
    "links": {
      "Paper": "https://openaccess.thecvf.com/content/CVPR2023/papers/Ye_NEF_Neural_Edge_Fields_for_3D_Parametric_Curve_Reconstruction_From_CVPR_2023_paper.pdf",
      "Preprint": "https://arxiv.org/abs/2303.07653",
      "Project Page": "https://yunfan1202.github.io/NEF/",
      "Code": "https://github.com/yunfan1202/NEF_code"
    },
    "image": "papers/2023-CVPR-NEF：Neural Edge Fields for 3D Parametric Curve Reconstruction from Multi-View Images/media/poster.webp",
    "cover": "papers/2023-CVPR-NEF：Neural Edge Fields for 3D Parametric Curve Reconstruction from Multi-View Images/media/poster.webp",
    "category": "ai",
    "selected": true,
    "abstract": "We study the problem of reconstructing 3D feature curves of an object from a set of calibrated multi-view images. To do so, we learn a neural implicit field representing the density distribution of 3D edges which we refer to as Neural Edge Field (NEF). Inspired by NeRF [20], NEF is optimized with a view-based rendering loss where a 2D edge map is rendered at a given view and is compared to the ground-truth edge map extracted from the image of that view. The rendering-based differentiable optimization of NEF fully exploits 2D edge detection, without needing a supervision of 3D edges, a 3D geometric operator or cross-view edge correspondence. Several technical designs are devised to ensure learning a range-limited and view-independent NEF for robust edge extraction. The final parametric 3D curves are extracted from NEF with an iterative optimization method. On our benchmark with synthetic data, we demonstrate that NEF outperforms existing state-of-the-art methods on all metrics. Project page: https://yunfan1202.github.io/NEF/.",
    "bibtex": "",
    "motion": {
      "type": "video",
      "src": "papers/2023-CVPR-NEF：Neural Edge Fields for 3D Parametric Curve Reconstruction from Multi-View Images/media/clip.mp4"
    },
    "date": "2023-06"
  },
  {
    "id": "ceramics",
    "short": "Cultural Artwork Captioning",
    "title": "Image Captioning for Cultural Artworks: a Case Study on Ceramics",
    "authors": "Baoying Zheng, Fang Liu†, Mohan Zhang, Tongqing Zhou, Shenglan Cui, Yunfan Ye, Yeting Guo",
    "venue": "Multimedia Systems",
    "year": 2023,
    "theme": "design",
    "desc": "ARTalk combines expert-defined caption factors, visual recognition, and a knowledge graph to describe ancient ceramics and infer cultural metaphors, supporting interactive expert-assisted caption generation.",
    "links": {
      "Paper": "https://link.springer.com/article/10.1007/s00530-023-01178-8"
    },
    "image": "papers/2023-Multimedia Systems-Image captioning for cultural artworks：a case study on ceramics/media/main.jpg",
    "cover": "papers/2023-Multimedia Systems-Image captioning for cultural artworks：a case study on ceramics/media/cover.webp",
    "category": "ai",
    "selected": false,
    "abstract": "When viewing ancient artworks, people try to build connections with them to ‘read’ the correct messages from the past. A proper descriptive caption is essential for viewers to attain universal understanding and cognitive appreciation. Recent advance in tailoring deep learning for image analysis predominately focuses on generating captions for natural images. However, these relevant techniques are ill-suited for interpreting ancient artworks, which exhibit differential appearances, various design functions, and more importantly, implicit cultural metaphors, hardly summarized in a short caption/sentence. This work presents the design and implementation of a novel framework, termed as ARTalk, for comprehensive image captioning for ancient artworks, with ceramics as the running case. First, we launch an exploratory study on understanding ancient artwork captions, elaborate 15 factors via semi-structural discussion with experts, and form a dedicated caption template with statistical importance analysis on factors. Second, we build a dataset (i.e., CArt15K) with factor-granularity annotations on visuals and texts of ceramics. Third, we jointly fine-tune multiple deep networks for automatic factor extraction and construct a knowledge graph for metaphor inference. We train the networks on CArt15K, evaluate performance by comparing with the baselines, and conduct qualitative analysis on practical generation. We have also implemented a prototype of ARTalk for interactively assisting experts in caption generation. We will release the CArt15K dataset for further research.",
    "bibtex": "",
    "date": "2023-09-23"
  },
  {
    "id": "watermark",
    "short": "Patch-level Watermarking",
    "title": "Fixing the Double Agent Vulnerability of Deep Watermarking: A Patch-Level Solution against Artwork Plagiarism",
    "authors": "Yuanjing Luo*, Tongqing Zhou*, Shenglan Cui, Yunfan Ye, Fang Liu†, Zhiping Cai",
    "venue": "IEEE TCSVT",
    "year": 2023,
    "theme": "generation",
    "desc": "DIPW embeds copyright evidence in feature-rich artwork patches, improving resistance to deliberate plagiarism while preserving watermark secrecy and imperceptibility.",
    "links": {
      "Paper": "https://doi.org/10.1109/TCSVT.2023.3295895",
      "Code": "https://github.com/1024yy/DIPW"
    },
    "image": "papers/2023-IEEE TCSVT-Fixing the Double Agent Vulnerability of Deep Watermarking：A Patch-Level Solution Against Artwork Plagiarism/media/main.jpg",
    "cover": "papers/2023-IEEE TCSVT-Fixing the Double Agent Vulnerability of Deep Watermarking：A Patch-Level Solution Against Artwork Plagiarism/media/cover.webp",
    "category": "ai",
    "selected": false,
    "abstract": "Increasing artwork plagiarism incidents stresses the urgent need for proper copyright protection on behalf of the creators. The latest development in this context focuses on embedding watermarks via deep encoder-decoder networks. However, we find that deep watermarking has a serious vulnerability on its robustness when facing deliberate plagiarism. To manifest it, we construct an attack that misuses watermarking encoder as a plagiarism lookout for bypassing copyright detection. As a remedy, we propose a patch-level deep watermarking framework (DIPW) to retain copyright evidence in essential patches with plagiarism resistance, inspired by a user study observation that subject elements in artworks are the principal plagiarism entities. Technically, DIPW adaptively finds the embedding patches by identifying a subset of non-overlapping and feature-rich objects; and tailors the model with dual-distortion losses and adversarial plagiarism noise injection for robustness. Experimental results demonstrate the superiority of DIPW in facilitating better robustness, secrecy, and imperceptibility with acceptable time burden.",
    "bibtex": "",
    "date": "2023-07-17"
  }
];
