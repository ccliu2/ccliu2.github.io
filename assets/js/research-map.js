// research-map: draws the map that build.py lays out. build.py puts the data and the styles into this
// file (the two placeholders below) and writes the result to site/research-map.js.
// Each theme is a bubble and each paper a dot (filled: published; hollow: working paper). Pointing at a
// dot shows its title and the papers it is linked to; clicking it opens a card. Clicking a bubble or a
// theme name shows only that theme. Map / Timeline switches the view. With layout: overlap the bubbles
// are overlapping circles, and a paper in two themes sits where they overlap. With timeline: beside, a
// wide box shows the map and the timeline side by side, and what you point at shows in both. A narrow screen (a phone) gets the
// same map turned on its side: themes stacked down the page, years running down the timeline.
(function () {
  var D = {"owner":"CC Liu","style":"bubbles","layouts":{"wide":{"W":741,"H":447,"Ht":447,"map":[[273.3,109.1],[217.5,151.4],[237.8,146.0],[507.9,158.8],[197.4,157.7],[278.3,129.9],[256.6,121.7],[248.2,189.4],[230.1,200.9],[227.9,180.1],[224.8,129.2],[205.0,134.7],[521.8,373.5],[498.9,371.8],[519.9,350.6],[506.6,181.1],[244.2,348.8],[265.4,356.9],[488.2,150.5],[527.6,148.5]],"time":[[691.5,64.6],[691.5,83.6],[710.5,45.6],[710.5,161.9],[638.9,55.1],[657.9,55.1],[638.9,74.1],[710.5,64.6],[710.5,83.6],[691.5,45.6],[657.9,74.1],[595.9,64.6],[648.4,259.1],[552.8,259.1],[533.8,259.1],[490.7,161.9],[586.4,356.4],[605.4,356.4],[691.5,161.9],[333.0,161.9]],"ghost":[],"labels":[{"x":249.6,"y":24.5,"size":16.5,"lines":["Cultural Adaptation","& Alignment"],"w":176,"anchor":"middle"},{"x":516.4,"y":87.0,"size":13.9,"lines":["Pragmatics,","Figurative & Emotion"],"w":156,"anchor":"middle"},{"x":520.2,"y":428.0,"size":13.6,"lines":["Multimodal"],"w":76,"anchor":"middle"},{"x":248.3,"y":421.7,"size":13.2,"lines":["Generalization & Early","Period of Training"],"w":163,"anchor":"middle"}],"halos":[{"x":249.6,"y":154.5,"r":103.0},{"x":516.4,"y":154.5,"r":43.5},{"x":520.2,"y":372.0,"r":40.4},{"x":248.3,"y":369.9,"r":36.6}],"subhalos":[{"id":0,"theme":0,"name":"Cultural Learning","x":269.4,"y":120.2,"r":30.2},{"id":1,"theme":0,"name":"Commonsense & Benchmarks","x":235.4,"y":190.2,"r":29.8}],"axis":{"left":333,"right":40,"top":8,"lane":97.2,"y0":2019,"y1":2026}},"tall":{"W":427,"H":507,"Ht":303,"map":[[120.3,207.8],[175.8,155.1],[138.7,155.7],[104.3,406.3],[156.9,143.3],[106.2,192.1],[129.6,189.0],[104.5,124.9],[115.2,106.3],[126.8,123.8],[165.2,186.2],[157.1,166.8],[335.6,426.6],[333.9,403.8],[312.6,424.7],[142.2,409.5],[310.9,149.1],[318.9,170.3],[122.2,393.5],[118.8,423.9]],"time":[[100.6,260.5],[62.6,279.5],[81.6,260.5],[194.9,270.0],[62.6,233.5],[81.6,233.5],[100.6,233.5],[119.6,260.5],[81.6,279.5],[62.6,260.5],[119.6,233.5],[91.1,206.5],[279.6,233.5],[289.1,179.5],[270.1,179.5],[185.4,152.5],[364.4,206.5],[383.4,206.5],[175.9,270.0],[185.4,73.5]],"ghost":[],"labels":[{"x":116.5,"y":24.5,"size":16.5,"lines":["Cultural Adaptation","& Alignment"],"w":176,"anchor":"middle"},{"x":116.5,"y":480.6,"size":13.9,"lines":["Pragmatics,","Figurative & Emotion"],"w":156,"anchor":"middle"},{"x":334.1,"y":481.1,"size":13.6,"lines":["Multimodal"],"w":76,"anchor":"middle"},{"x":331.9,"y":93.4,"size":13.2,"lines":["Generalization & Early","Period of Training"],"w":163,"anchor":"middle"}],"halos":[{"x":116.5,"y":154.5,"r":103.0},{"x":116.5,"y":421.2,"r":43.5},{"x":334.1,"y":425.1,"r":40.4},{"x":331.9,"y":153.2,"r":36.6}],"subhalos":[{"id":0,"theme":0,"name":"Cultural Learning","x":118.8,"y":196.3,"r":30.2},{"id":1,"theme":0,"name":"Commonsense & Benchmarks","x":115.5,"y":118.3,"r":29.8}],"axis":{"tall":true,"left":44,"top":60,"colw":94.2,"y0":2019,"y1":2026,"names":[["Cultural","Adaptation &","Alignment"],["Pragmatics,","Figurative &","Emotion"],["Multimodal"],["Generalization","& Early Period","of Training"]],"fs":10.5,"off":[0,0,0,0],"years":[[2019,73.5],[2020,100.0],[2021,126.0],[2022,152.5],[2023,179.5],[2024,206.5],[2025,233.5],[2026,270.0]]}},"beside":{"map":{"W":475,"H":447,"map":[[140.3,109.1],[84.5,151.4],[104.8,146.0],[374.9,158.8],[64.4,157.7],[145.3,129.9],[123.6,121.7],[115.2,189.4],[97.1,200.9],[94.9,180.1],[91.8,129.2],[72.0,134.7],[388.8,373.5],[365.9,371.8],[386.9,350.6],[373.6,181.1],[111.2,348.8],[132.4,356.9],[355.2,150.5],[394.6,148.5]],"labels":[{"x":116.6,"y":24.5,"size":16.5,"lines":["Cultural Adaptation","& Alignment"],"w":176,"anchor":"middle"},{"x":383.4,"y":87.0,"size":13.9,"lines":["Pragmatics,","Figurative & Emotion"],"w":156,"anchor":"middle"},{"x":387.2,"y":428.0,"size":13.6,"lines":["Multimodal"],"w":76,"anchor":"middle"},{"x":115.3,"y":421.7,"size":13.2,"lines":["Generalization & Early","Period of Training"],"w":163,"anchor":"middle"}],"halos":[{"x":116.6,"y":154.5,"r":103.0},{"x":383.4,"y":154.5,"r":43.5},{"x":387.2,"y":372.0,"r":40.4},{"x":115.3,"y":369.9,"r":36.6}],"subhalos":[{"id":0,"theme":0,"name":"Cultural Learning","x":136.4,"y":120.2,"r":30.2},{"id":1,"theme":0,"name":"Commonsense & Benchmarks","x":102.4,"y":190.2,"r":29.8}]},"time":{"W":587,"H":570,"time":[[573.0,70.5],[573.0,108.5],[573.0,51.5],[573.0,217.5],[538.7,51.5],[538.7,70.5],[538.7,89.5],[573.0,89.5],[573.0,127.5],[573.0,32.5],[538.7,108.5],[504.4,80.0],[538.7,336.0],[470.1,345.5],[470.1,326.5],[435.9,208.0],[504.4,454.5],[504.4,473.5],[573.0,198.5],[333.0,208.0]],"ghost":[],"axis":{"left":333,"right":14,"top":8,"lane":128,"y0":2019,"y1":2026}}}},"themes":[{"id":"cultural-adaptation-alignment","name":"Cultural Adaptation & Alignment","color":"#344f60"},{"id":"pragmatics-figurative-emotion","name":"Pragmatics, Figurative & Emotion","color":"#9c5a44"},{"id":"multimodal","name":"Multimodal","color":"#6c5b7b"},{"id":"generalization-early-period-of-training","name":"Generalization & Early Period of Training","color":"#8b734b"}],"subclusters":[{"id":0,"theme":0,"name":"Cultural Learning","color":"#1b6085"},{"id":1,"theme":0,"name":"Commonsense & Benchmarks","color":"#6d94ab"}],"papers":[{"t":"Cultural Adaptation within Repeated Social Interactions","h":"CARSI: Repeated Social Interactions","a":["CC Liu","R Reichart","A Korhonen"],"v":"arXiv preprint","y":"2026","w":true,"u":"https://arxiv.org/pdf/2611.08334","s":"","ab":"Much of human culture is tacit and is typically learned through situated social interaction. As LLMs are deployed as interactive agents across diverse communities, assessing their cultural competence demands moving beyond existing question-answering approaches, shifting from what they know to how they adapt. In this work, we broaden the scope of cultural adaptation in NLP by investigating whether LLMs can adapt through repeated interactions via a sandbox environment. By reframing \u2026","f":"","th":0,"sc":0},{"t":"Unintended Side Effects of Value Training in LLMs","h":"Side Effects of Value Training","a":["S Pawar","CC Liu","A Korhonen","I Augenstein"],"v":"arXiv preprint","y":"2026","w":true,"u":"https://arxiv.org/pdf/2610.29922","s":"","ab":"As LLMs are increasingly deployed in value-sensitive contexts, aligning them with human values has emerged as a post-training objective in NLP, aimed at instilling additional values and guiding model behaviour. However, current evaluations remain narrow. Because values are interconnected, it is unclear how fine-tuning for specific values alters unrelated capabilities and behaviours. In this work, we adapt four instruction-tuned LLMs across individual Hofstede's value dimensions and evaluate them on both \u2026","f":"","th":0},{"t":"LLMs Can Better Capture Human Judgments-With the Right Prompts","h":"Capturing Human Judgments","a":["D Dillion","CC Liu","B Wang","D Barolo","T Rajore","N Tandon","P Ravikumar","et al."],"v":"Frontiers in Social Psychology (in-press)","y":"2026","w":false,"u":"https://arxiv.org/abs/2606.12754","s":"","ab":"Are large language models (LLMs) bad at capturing human judgment? Two commonly stated limitations are that LLMs fail to capture full distributions of responses, and that their judgments are unstable across wording variations. We demonstrate simple prompting strategies that mitigate these limitations. Across two datasets--a U.S.-representative set of 144 moral scenarios and 38 moral beliefs from the International Social Survey Programme's Family and Changing Gender Roles module covering 32 countries--we \u2026","f":"","th":0},{"t":"Tailored Emotional LLM-Supporter: Enhancing Cultural Sensitivity","h":"CultureCare: Emotional Support","a":["CC Liu","H Arnaout","N Kova\u010di\u0107","D Atzil-Slonim","I Gurevych"],"v":"EACL","y":"2026","w":false,"u":"https://arxiv.org/pdf/2508.07902","s":"","ab":"Large language models (LLMs) show promise in offering emotional support and generating empathetic responses for individuals in distress, but their ability to deliver culturally sensitive support remains underexplored due to a lack of resources. In this work, we introduce CultureCare, the first dataset designed for this task, spanning four cultures and including 1729 distress messages, 1523 cultural signals, and 1041 support strategies with fine-grained emotional and cultural annotations. Leveraging CultureCare \u2026","f":"","th":1},{"t":"From Surveys to Narratives: Rethinking Cultural Value Adaptation in LLMs","h":"From Surveys to Narratives","a":["F Adilazuarda","CC Liu","I Gurevych","AF Aji"],"v":"EMNLP","y":"2025","w":false,"u":"https://arxiv.org/abs/2505.16408","s":"","ab":"Adapting cultural values in Large Language Models (LLMs) presents significant challenges, particularly due to biases and limited training data. Prior work primarily aligns LLMs with different cultural values using World Values Survey (WVS) data. However, it remains unclear whether this approach effectively captures cultural nuances or produces distinct cultural representations for various downstream tasks. In this paper, we systematically investigate WVS-based training for cultural value adaptation and find that relying \u2026","f":"","th":0},{"t":"Cultural Learning-Based Culture Adaptation of Language Models","h":"CLCA: Cultural Learning Adaptation","a":["CC Liu","A Korhonen","I Gurevych"],"v":"ACL","y":"2025","w":false,"u":"https://aclanthology.org/2025.acl-long.156.pdf","s":"","ab":"Adapting large language models (LLMs) to diverse cultural values is a challenging task, as existing LLMs often reflect the values of specific groups by default, and potentially cause harm to others. In this paper, we present CLCA, a novel framework for enhancing LLM alignment with cultural values based on cultural learning. The framework leverages simulated social interactions to generate conversations in which LLMs engage in role-playing within culturally adapted social \u2026","f":"","th":0,"sc":0},{"t":"Cooperative Behaviour in LLMs via Cultural Evolution of Norms and Strategies","h":"Cultural Evolution & Cooperation","a":["CC Liu"],"v":"SocialSim Workshop at COLM","y":"2025","w":false,"u":"","s":"","ab":"","f":"","th":0,"sc":0},{"t":"CulturalRiddles: A Multicultural Benchmark of Riddles","h":"CulturalRiddles Benchmark","a":["MC Nguyen","T Hu","V Anbalagan","H Gagnier","P Sadeghi","F Abdou","et al."],"v":"arXiv preprint","y":"2026","w":true,"u":"https://arxiv.org/pdf/2610.29968","s":"","ab":"As LLMs expand their language coverage, evaluating how well they understand and represent diverse cultures becomes increasingly important. However, many benchmarks remain English-centric, with limited cultural coverage and a focus on factual knowledge over its application in real-world cultural contexts. We propose CulturalRiddles, a benchmark of original, culturally grounded riddles created entirely by humans through a participatory community effort, spanning 62 cultures (45 countries, 51 languages). These riddles are deeply \u2026","f":"","th":0,"sc":1},{"t":"LLMs as Cultural Archives: Cultural Commonsense Knowledge Graph Extraction","h":"LLMs as Cultural Archives (CCKG)","a":["JC Tonga","CC Liu","I Gurevych","F Koto"],"v":"EACL","y":"2026","w":false,"u":"https://arxiv.org/abs/2601.17971","s":"","ab":"Large language models (LLMs) encode rich cultural knowledge learned from diverse web-scale data, offering an unprecedented opportunity to model cultural commonsense at scale. Yet this knowledge remains mostly implicit and unstructured, limiting its interpretability and use. We present an iterative, prompt-based framework for constructing a Cultural Commonsense Knowledge Graph (CCKG) that treats LLMs as cultural archives, systematically eliciting culture-specific entities, relations, and practices and composing them into multi-step inferential chains \u2026","f":"","th":0,"sc":1},{"t":"Global PIQA: Evaluating Physical Commonsense Reasoning Across 100+ Languages and Cultures","h":"Global PIQA (100+ Languages)","a":["TA Chang","C Arnett","A Eldesokey","A Sadallah","A Kashar","A Daud","et al."],"v":"NeurIPS Datasets and Benchmarks (to appear)","y":"2026","w":false,"u":"https://arxiv.org/abs/2510.24081","s":"","ab":"To date, there exist almost no culturally-specific evaluation benchmarks for large language models (LLMs) that cover a large number of languages and cultures. In this paper, we present Global PIQA, a participatory commonsense reasoning benchmark for over 100 languages, constructed by hand by over 350 researchers from over 65 countries around the world. The 141 language varieties in Global PIQA cover five continents, 19 language families, and 24 writing systems \u2026","f":"","th":0,"sc":1},{"t":"Culturally Aware and Adapted NLP: A Taxonomy and a Survey of the State of the Art","h":"Culturally Aware NLP Survey","a":["CC Liu","I Gurevych","A Korhonen"],"v":"TACL","y":"2025","w":false,"u":"https://aclanthology.org/2025.tacl-1.31.pdf","s":"","ab":"The surge of interest in culture in NLP has inspired much recent research, but a shared understanding of culture remains unclear, making it difficult to evaluate progress in this emerging area. Drawing on prior research in NLP and related fields, we propose a fine-grained taxonomy of elements in culture that can provide a systematic framework for analyzing and understanding research progress. Using the taxonomy, we survey existing resources and methods \u2026","f":"","th":0},{"t":"Are Multilingual LLMs Culturally-Diverse Reasoners? An Investigation into Multicultural Proverbs and Sayings","h":"MAPS: Multicultural Proverbs","a":["CC Liu","F Koto","T Baldwin","I Gurevych"],"v":"NAACL","y":"2024","w":false,"u":"https://aclanthology.org/2024.naacl-long.112.pdf","s":"","ab":"Large language models (LLMs) are highly adept at question answering and reasoning tasks, but when reasoning in a situational context, human expectations vary depending on the relevant cultural common ground. As languages are associated with diverse cultures, LLMs should also be culturally-diverse reasoners. In this paper, we study the ability of a wide range of state-of-the-art multilingual LLMs (mLLMs) to reason with proverbs and sayings in a conversational context. Our \u2026","f":"","th":0},{"t":"Behind Maya: Building a Multilingual Vision Language Model","h":"Maya: Multilingual VLM","a":["N Alam","KR Kanjula","S Guthikonda","T Chung","BKS Vegesna","A Das","et al."],"v":"VLMs4ALL Workshop at CVPR","y":"2025","w":false,"u":"https://arxiv.org/abs/2505.08910","s":"","ab":"In recent times, we have seen a rapid development of large Vision-Language Models (VLMs). They have shown impressive results on academic benchmarks, primarily in widely spoken languages but lack performance on low-resource languages and varied cultural contexts. To address these limitations, we introduce Maya, an open-source Multilingual VLM. Our contributions are a multilingual image-text pretraining dataset in eight languages, based on the LLaVA pretraining dataset, and a multilingual image-text model \u2026","f":"","th":2},{"t":"Delving Deeper into Cross-lingual Visual Question Answering","h":"Cross-lingual VQA","a":["CC Liu","J Pfeiffer","A Korhonen","I Vuli\u0107","I Gurevych"],"v":"Findings of EACL","y":"2023","w":false,"u":"https://aclanthology.org/2023.findings-eacl.186.pdf","s":"","ab":"Visual question answering (VQA) is one of the crucial vision-and-language tasks. Yet, existing VQA research has mostly focused on the English language, due to a lack of suitable evaluation resources. Previous work on cross-lingual VQA has reported poor zero-shot transfer performance of current multilingual multimodal Transformers with large gaps to monolingual performance, without any deeper analysis. In this work, we delve deeper into the different aspects of cross-lingual VQA, aiming \u2026","f":"","th":2},{"t":"One Does Not Fit All! On the Complementarity of Vision Encoders for Vision and Language Tasks","h":"Complementarity of Vision Encoders","a":["G Geigle","CC Liu","J Pfeiffer","I Gurevych"],"v":"RepL4NLP Workshop at ACL","y":"2023","w":false,"u":"https://aclanthology.org/2023.repl4nlp-1.9.pdf","s":"","ab":"Current multimodal models, aimed at solving Vision and Language (V+L) tasks, predominantly repurpose Vision Encoders (VE) as feature extractors. While many VEs of different architectures, trained on different data and objectives, are publicly available, they are not designed for downstream V+L tasks. Nonetheless, most current work assumes that a single pre-trained VE can serve as a general-purpose encoder. In this work, we aim to understand whether the information stored within \u2026","f":"","th":2},{"t":"FigMemes: A Dataset for Figurative Language Identification in Politically-Opinionated Memes","h":"FigMemes: Figurative Language","a":["CC Liu","G Geigle","R Krebs","I Gurevych"],"v":"EMNLP","y":"2022","w":false,"u":"https://aclanthology.org/2022.emnlp-main.476.pdf","s":"","ab":"Real-world politically-opinionated memes often rely on figurative language to cloak propaganda and radical ideas to help them spread. These memes are fast-evolving in both topics and visuals and it remains unclear whether current multimodal machine learning models are robust to such distribution shifts. To enable future research into this area, we present FigMemes, a dataset for figurative language classification in politically-opinionated memes, with annotations of six commonly used types of \u2026","f":"","th":1},{"t":"Early Period of Training Impacts Out-of-Distribution Generalization","h":"Early Training & OOD Generalization","a":["CC Liu","I Gurevych"],"v":"HiLD Workshop at ICML","y":"2024","w":false,"u":"https://arxiv.org/pdf/2403.15210","s":"","ab":"Prior research shows that differences in the early period of neural network training significantly impact in-distribution (ID) performance, yet the implications of early learning dynamics on out-of-distribution (OOD) generalization remain poorly understood. In this work, we investigate the relationship between learning dynamics, OOD generalization under covariate shift, and the early period of neural network training using the trace of Fisher Information and sharpness with gradual unfreezing. Through empirical experiments on \u2026","f":"","th":3},{"t":"FUN with Fisher: Improving Generalization of Adapter-Based Cross-lingual Transfer with Scheduled Unfreezing","h":"FUN with Fisher: Cross-lingual Transfer","a":["CC Liu","J Pfeiffer","I Vuli\u0107","I Gurevych"],"v":"NAACL","y":"2024","w":false,"u":"https://aclanthology.org/2024.naacl-long.111.pdf","s":"","ab":"Standard fine-tuning of language models typically performs well on in-distribution data, but suffers with generalization to distribution shifts. In this work, we aim to improve the generalization of adapter-based cross-lingual task transfer where such cross-language distribution shifts are imminent. We investigate scheduled unfreezing algorithms for fine-tuning task adapters and show they close the gap to full fine-tuning and achieve stronger cross-lingual transfer performance. Using Fisher Information, we reveal that scheduled \u2026","f":"","th":3},{"t":"PILAPS: A Bilingual Benchmark for Evaluating Pragmatic Inference across Phenomena and Settings","h":"PILAPS: Pragmatic Inference","a":["J Cao","A Korhonen","CC Liu"],"v":"arXiv preprint","y":"2026","w":true,"u":"https://arxiv.org/pdf/2611.25459","s":"","ab":"Recent work reports strong pragmatic performance by large language models (LLMs) in English, yet whether this performance generalises across languages and evaluation settings remains unclear. We introduce PILAPS, a bilingual English/Mandarin Chinese benchmark covering eight pragmatic phenomena across purpose-written and dialogue-derived items, with both culturally adapted and independently sourced data. Evaluating eight LLMs from four families across model sizes and prompting strategies reveals substantial variation across models and pragmatic phenomena \u2026","f":"","th":1},{"t":"DENS: A Dataset for Multi-Class Emotion Analysis","h":"DENS: Multi-Class Emotion Analysis","a":["CC Liu","M Osama","A De Andrade"],"v":"EMNLP","y":"2019","w":false,"u":"https://aclanthology.org/D19-1656.pdf","s":"","ab":"We introduce a new dataset for multi-class emotion analysis from long-form narratives in English. The Dataset for Emotions of Narrative Sequences (DENS) was collected from both classic literature available on Project Gutenberg and modern online narratives available on Wattpad, annotated using Amazon Mechanical Turk. A number of statistics and baseline benchmarks are provided for the dataset, where fine-tuning a pre-trained BERT model achieves the best results with an average micro-F1 \u2026","f":"","th":1}],"links":[[0,1,0.143,"adapt, social, deployed"],[0,4,0.165,"adaptation, cultural, different"],[0,5,0.437,"interactions, adaptation, social"],[0,6,0.2,"norms and social interaction in LLM agents"],[0,11,0.159,"multilingual, know, cultural"],[1,4,0.322,"cultural values"],[1,5,0.289,"cultural values"],[1,16,0.2,"early period of training"],[1,17,0.2,"early period of training"],[2,5,0.151,"alignment, scenarios, social"],[2,6,0.114,"strategies"],[2,11,0.112,"human, common, associated"],[3,10,0.2,"culture"],[3,18,0.13,"strategies, culturally, introduce"],[4,5,0.494,"cultural values"],[4,6,0.151,"cultural, norms"],[4,8,0.177,"cultural, knowledge, systematically"],[4,10,0.141,"survey, prior, remains unclear"],[5,6,0.2,"cultural learning, social interaction"],[5,8,0.224,"cultural, framework, improves cultural"],[5,10,0.24,"culture, survey, adapted"],[5,18,0.2,"theory-of-mind, intention"],[6,8,0.125,"cultural"],[7,8,0.303,"common sense"],[7,9,0.357,"common sense"],[7,11,0.289,"multicultural, reasoning, cultures"],[8,9,0.322,"common sense"],[8,10,0.102,"culturally, framework, evaluate"],[9,11,0.24,"reasoning, cultures, exhibit"],[10,11,0.2,"culture"],[11,18,0.2,"pragmatics"],[12,14,0.206,"vision"],[13,14,0.116,"current, different, understand"],[13,17,0.2,"generalization"],[14,15,0.2,"multimodal"],[15,17,0.2,"generalization"],[16,17,0.461,"early period of training"]]}, CSS = "/* research-map styles. Everything sits under .rmap, so the map keeps its look on any page and leaves\n   the page alone. Change the colors here; theme colors are in themes.yaml. */\n\n  .rmap {\n    --rmap-ink: #30332f;\n    --rmap-muted: #696c66;\n    --rmap-title: #30332f;\n    --rmap-link: #344f60;\n    --rmap-line: #e0dfd9;\n    --rmap-mat: #f5f4f0;\n    position: relative;\n    margin: 6px 0 12px;\n    color: var(--rmap-ink);\n    line-height: 1.6;\n  }\n\n  .rmap *,\n  .rmap *::before,\n  .rmap *::after {\n    box-sizing: border-box;\n  }\n\n  .rmap a {\n    color: var(--rmap-link);\n    text-decoration: none;\n  }\n\n\n  .rmap a:hover {\n    color: var(--rmap-ink);\n    text-decoration: underline;\n    text-decoration-color: currentColor;\n    text-underline-offset: 3px;\n  }\n\n  .rmap-wrap {\n    position: relative;\n  }\n\n  .rmap-row {\n    position: relative;\n    display: flex;\n    align-items: center;\n    gap: 28px;\n  }\n\n  /* timeline: beside */\n  .rmap-row>.rmap-wrap {\n    min-width: 0;\n  }\n\n  .rmap-svg {\n    width: 100%;\n    height: auto;\n    display: block;\n    overflow: visible;\n    margin: 0 auto;\n  }\n\n  .rmap-key {\n    display: flex;\n    flex-wrap: wrap;\n    justify-content: space-between;\n    gap: 4px 18px;\n    color: var(--rmap-muted);\n    font-size: 13px;\n    margin: 6px 0 0;\n  }\n\n  .rmap-views a.rmap-on {\n    color: var(--rmap-ink);\n    font-weight: 600;\n  }\n\n  .rmap-key .rmap-dot {\n    display: inline-block;\n    width: 10px;\n    height: 10px;\n    border-radius: 50%;\n    background: var(--rmap-muted);\n    border: 2px solid var(--rmap-muted);\n    margin: 0 4px -1px 10px;\n  }\n\n  .rmap-key .rmap-dot:first-child {\n    margin-left: 0;\n  }\n\n  .rmap-key .rmap-dot.rmap-hollow {\n    background: #fff;\n  }\n\n\n  .rmap-link {\n    stroke: #a8aaa4;\n    stroke-opacity: 0;\n    fill: none;\n    transition: stroke-opacity .2s;\n  }\n\n  .rmap-node {\n    cursor: pointer;\n    transition: opacity .2s;\n    outline: none;\n  }\n\n  .rmap-node circle {\n    stroke-width: 2.4;\n    transition: transform .18s ease-out;\n  }\n\n  .rmap-node.rmap-hot circle {\n    transform: scale(1.6);\n  }\n\n  .rmap-node:focus-visible circle {\n    stroke-width: 4;\n  }\n\n  .rmap-label {\n    font-size: 13.5px;\n    font-weight: 600;\n    text-anchor: middle;\n    paint-order: stroke;\n    stroke: #fff;\n    stroke-width: 5px;\n    stroke-linejoin: round;\n    transition: opacity .4s;\n    cursor: pointer;\n  }\n\n  .rmap-label:hover {\n    text-decoration: underline;\n    text-underline-offset: 3px;\n  }\n\n  .rmap-halo {\n    fill-opacity: .09;\n    cursor: pointer;\n    transition: fill-opacity .2s, opacity .4s;\n  }\n\n  .rmap-halo:hover {\n    fill-opacity: .17;\n  }\n\n  .rmap-halo {\n    stroke-opacity: 0;\n  }\n\n  .rmap-subhalo {\n    fill-opacity: .09;\n    stroke-opacity: .42;\n    stroke-width: 1.25;\n    stroke-dasharray: 4 3;\n    cursor: pointer;\n    transition: fill-opacity .2s, stroke-opacity .2s, opacity .4s;\n  }\n\n  .rmap-subhalo:hover {\n    fill-opacity: .18;\n    stroke-opacity: .75;\n  }\n\n  .rmap-sublabel {\n    font-size: 11px;\n    font-weight: 500;\n    text-anchor: middle;\n    paint-order: stroke;\n    stroke: #fff;\n    stroke-width: 4px;\n    stroke-linejoin: round;\n    opacity: .9;\n    transition: opacity .4s;\n    cursor: pointer;\n  }\n\n  .rmap-sublabel:hover {\n    text-decoration: underline;\n    text-underline-offset: 2px;\n  }\n\n  /* layout: overlap: each circle drawn with a thin edge, so the overlaps read */\n  .rmap-venn .rmap-halo {\n    fill-opacity: .1;\n    stroke-opacity: .35;\n    stroke-width: 1.2;\n  }\n\n  .rmap-venn .rmap-halo:hover {\n    fill-opacity: .17;\n  }\n\n  /* the year a published paper first came out (posted:), shown on the timeline while you point at it */\n  .rmap-ghost {\n    pointer-events: none;\n  }\n\n  .rmap-ghost path {\n    fill: none;\n    stroke-width: 1.8;\n    stroke-opacity: .8;\n  }\n\n  .rmap-ghost circle {\n    fill: #fff;\n    stroke-width: 2.4;\n    stroke-dasharray: 3 2.4;\n  }\n\n\n  .rmap-band {\n    fill: none;\n    stroke: #d4d3cd;\n    stroke-opacity: .75;\n    stroke-linecap: round;\n    pointer-events: none;\n  }\n\n  .rmap-bands {\n    transition: opacity .4s;\n  }\n\n  .rmap-hover {\n    font-size: 12.5px;\n    fill: var(--rmap-ink);\n    paint-order: stroke;\n    stroke: #fff;\n    stroke-width: 4px;\n    stroke-linejoin: round;\n    pointer-events: none;\n  }\n\n  .rmap-axis {\n    opacity: 0;\n    transition: opacity .4s;\n    pointer-events: none;\n  }\n\n  .rmap-axis line {\n    stroke: var(--rmap-line);\n  }\n\n  .rmap-axis .rmap-lane {\n    font-size: 12.5px;\n    font-weight: 600;\n    text-anchor: end;\n    dominant-baseline: middle;\n  }\n\n  .rmap-axis .rmap-year {\n    font-size: 12px;\n    fill: var(--rmap-muted);\n    text-anchor: middle;\n  }\n\n  .rmap-axis .rmap-lane-top {\n    text-anchor: middle;\n    dominant-baseline: auto;\n    font-size: 12.5px;\n  }\n\n  .rmap-axis .rmap-year-side {\n    text-anchor: end;\n  }\n\n  /* pointing at a dot, or showing one theme, dims the rest */\n  .rmap-svg.rmap-dim .rmap-bands {\n    opacity: .25;\n  }\n\n  .rmap-svg.rmap-dim .rmap-halo {\n    opacity: .5;\n  }\n\n  .rmap-svg.rmap-dim .rmap-node {\n    opacity: .2;\n  }\n\n  .rmap-svg.rmap-dim .rmap-node.rmap-on {\n    opacity: 1;\n  }\n\n  .rmap-svg.rmap-dim .rmap-link.rmap-on {\n    stroke-opacity: .85;\n    stroke: #5e615b;\n  }\n\n  .rmap-svg.rmap-dim .rmap-label {\n    opacity: .35;\n  }\n\n  .rmap-svg.rmap-dim .rmap-label.rmap-on {\n    opacity: 1;\n  }\n\n  .rmap-svg.rmap-dim .rmap-subhalo {\n    opacity: .45;\n  }\n\n  .rmap-svg.rmap-dim .rmap-sublabel {\n    opacity: .3;\n  }\n\n  .rmap-svg.rmap-dim .rmap-sublabel.rmap-on {\n    opacity: 1;\n  }\n\n  /* the timeline hides the bubbles, bands and theme names */\n  .rmap-svg.rmap-time .rmap-halos,\n  .rmap-svg.rmap-time .rmap-bands {\n    opacity: 0;\n    pointer-events: none;\n  }\n\n  .rmap-svg.rmap-time .rmap-axis {\n    opacity: 1;\n  }\n\n  .rmap-svg.rmap-time .rmap-label,\n  .rmap-svg.rmap-time.rmap-dim .rmap-label,\n  .rmap-svg.rmap-time .rmap-sublabel,\n  .rmap-svg.rmap-time.rmap-dim .rmap-sublabel {\n    opacity: 0;\n    pointer-events: none;\n  }\n\n  /* the card */\n  .rmap-pop {\n    position: absolute;\n    z-index: 5;\n    width: 540px;\n    max-width: 100%;\n    background: rgba(255, 255, 255, .94);\n    -webkit-backdrop-filter: blur(4px);\n    backdrop-filter: blur(4px);\n    border: 1px solid #e0dfd9;\n    border-radius: 6px;\n    box-shadow: 0 8px 24px rgba(48, 51, 47, .10);\n    padding: 20px 22px 16px;\n    font-size: 14.5px;\n    line-height: 1.65;\n  }\n\n  .rmap-pop[hidden] {\n    display: none;\n  }\n\n  .rmap-pop .rmap-x {\n    position: absolute;\n    top: 6px;\n    right: 8px;\n    border: 0;\n    background: none;\n    font-size: 24px;\n    line-height: 1;\n    color: var(--rmap-muted);\n    cursor: pointer;\n    padding: 4px;\n  }\n\n  .rmap-pop .rmap-head {\n    display: grid;\n    grid-template-columns: 180px 1fr;\n    gap: 18px;\n    align-items: start;\n    padding-right: 14px;\n  }\n\n  .rmap-pop .rmap-head:not(:has(img)) {\n    grid-template-columns: 1fr;\n  }\n\n  .rmap-pop img {\n    width: 180px;\n    height: 180px;\n    object-fit: contain;\n    background: var(--rmap-mat);\n    border-radius: 4px;\n  }\n\n  .rmap-pop .rmap-tag {\n    display: block;\n    font-size: 13px;\n    margin-bottom: 2px;\n    font-weight: 600;\n  }\n\n  .rmap-pop .rmap-t {\n    display: block;\n    font-family: Georgia, \"Times New Roman\", serif;\n    font-weight: 400;\n    font-size: 18px;\n    color: var(--rmap-title);\n    line-height: 1.35;\n    margin: 2px 0 6px;\n  }\n\n  .rmap-pop .rmap-au,\n  .rmap-pop .rmap-ve {\n    color: var(--rmap-muted);\n    font-size: 14px;\n  }\n\n  .rmap-pop .rmap-s {\n    margin: 14px 0 0;\n  }\n\n  .rmap-pop .rmap-ab {\n    margin: 14px 0 0;\n    color: var(--rmap-muted);\n    font-size: 14px;\n  }\n\n  .rmap-pop .rmap-go {\n    margin: 12px 0 0;\n    font-weight: 600;\n  }\n\n  @media (prefers-reduced-motion: reduce) {\n    .rmap-node circle {\n      transition: none;\n    }\n  }\n\n  /* narrow screens: a smaller card, the picture above the text */\n  @media (max-width: 640px) {\n    .rmap-pop {\n      padding: 14px 16px 12px;\n      font-size: 14px;\n      line-height: 1.5;\n    }\n\n    .rmap-pop .rmap-head {\n      grid-template-columns: 1fr;\n    }\n\n    .rmap-pop img {\n      width: 100%;\n      height: 140px;\n    }\n\n    .rmap-pop .rmap-t {\n      font-size: 16.5px;\n    }\n  }";
  if (!D) return;
  var script = document.currentScript;
  // images sit next to this file, wherever the page that shows the map is
  var here = script && script.src ? script.src.replace(/[^\/]*([?#].*)?$/, "") : "";

  // the map goes into the first empty <div data-research-map></div> on the page; without one, where
  // this script sits in the page, or at the end of the page if the script sits in <head>
  var draw = function (box) {
    box.dataset.rmapDone = "1";
    box.classList.add("rmap");
    if (!document.getElementById("rmap-style")) {
      var st = document.createElement("style");
      st.id = "rmap-style"; st.textContent = CSS;
      document.head.appendChild(st);
    }

    var T = D.themes, R = 8, NS = "http://www.w3.org/2000/svg", cur = {};
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var safeUrl = function (u) {  // only web, mail and same-site addresses
      if (!u) return "";
      try { var p = new URL(u, location.href).protocol; } catch (e) { return ""; }
      return p === "http:" || p === "https:" || p === "mailto:" ? u : "";
    };
    var el = function (tag, attrs, parent) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(e);
      return e;
    };
    var short = function (t) { return t.split(/[:?]/)[0]; };
    // touch screens: a dot is smaller than a fingertip, so a tap opens the nearest dot within reach, and
    // the fake hover a browser sends after a tap is ignored
    var lastTouch = 0, touchy = navigator.maxTouchPoints > 0;
    document.addEventListener("touchstart", function () { lastTouch = Date.now(); }, { passive: true, capture: true });
    var fromTouch = function () { return Date.now() - lastTouch < 900; };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && cur.esc) cur.esc(); });
    document.addEventListener("click", function (e) { if (cur.outside && !box.contains(e.target)) cur.outside(); });

    var render = function (mode) {
      var beside = mode === "beside", B = D.layouts[mode], panes = [];
      box.innerHTML = '<div class="' + (beside ? "rmap-row" : "rmap-wrap") + '"></div>' +
        '<p class="rmap-key"><span class="rmap-k"><i class="rmap-dot"></i>Published <i class="rmap-dot rmap-hollow"></i>Preprint / Under review</span>' +
        (beside ? "" : '<span class="rmap-views"><a href="#" data-mv="map" class="rmap-on">Map</a> \u00b7 <a href="#" data-mv="time">Timeline</a></span>') + "</p>";
      var host = box.firstChild;
      if (beside) {
        // the map and the timeline side by side, each pane as wide as its drawing, so both share one scale
        ["map", "time"].forEach(function (v) {
          var w = document.createElement("div");
          w.className = "rmap-wrap";
          w.style.flex = B[v].W + " 1 0";
          host.appendChild(w);
          panes.push(pane(w, host, B[v], v, panes));
        });
      } else panes.push(pane(host, host, B, "both", panes));
      cur.esc = function () { panes.forEach(function (q) { q.esc(); }); };
      cur.outside = function () { panes.forEach(function (q) { q.outside(); }); };
    };

    // one drawing: view "both" (the map, which switches to the timeline), "map" or "time". The card goes
    // in popHost, so a card opened on the timeline may reach over the map beside it. A pane tells the
    // other panes what the reader points at, opens or filters, and they show the same paper or theme.
    var pane = function (wrap, popHost, L, view, panes) {
      var W = L.W, H = L.H, Ht = L.Ht || L.H, M = L.map || L.time, TM = L.time || L.map, api = {};
      var others = function (fn) { panes.forEach(function (q) { if (q !== api) fn(q); }); };

      var venn = D.style === "overlap";
      var count = T.map(function () { return 0; });
      var P = D.papers.map(function (f) {
        var ts = f.ts || [f.th];  // every theme the paper is in; f.th, its home theme, sets its color
        ts.forEach(function (k) { count[k]++; });
        return { f: f, theme: f.th, ts: ts, nb: {} };
      });
      P.forEach(function (p, i) { p.m = M[i]; p.tm = TM[i]; var at = view === "time" ? p.tm : p.m; p.x = at[0]; p.y = at[1]; });

      wrap.innerHTML = '<svg class="rmap-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' +
        (view === "time" ? "Timeline" : "Map") + " of " + P.length + ' papers, grouped by theme"></svg>';
      var svg = wrap.querySelector("svg"), pop = document.createElement("div");
      pop.className = "rmap-pop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", "Paper details"); pop.hidden = true;
      popHost.appendChild(pop);
      if (view === "time") svg.classList.add("rmap-time");
      svg.style.maxWidth = Math.round(W * 1.3) + "px";  // a small map is not blown up past 1.3 times its size
      if (venn) svg.classList.add("rmap-venn");

      var byLine = function (f) {
        return f.a.map(function (a) { return a === D.owner ? "<b>" + esc(a) + "</b>" : esc(a); }).join(", ");
      };
      var yearOf = function (f) { return f.y && f.v.toLowerCase().indexOf(String(f.y).toLowerCase()) < 0 ? (f.v ? ", " : "") + esc(f.y) : ""; };

      // timeline scaffolding. Wide: a lane per theme (names in the left margin), years along the bottom.
      // Tall: a column per theme (names on top), years down the left side.
      var A = L.axis || {}, span = Math.max(A.y1 - A.y0, 1), every = span > 12 ? 2 : 1;
      var axis = el("g", { class: "rmap-axis" }, svg);
      if (!L.axis) {  // a map-only pane has no timeline
      } else if (A.tall) {
        T.forEach(function (t, i) {
          if (i) el("line", { x1: A.left + i * A.colw, x2: A.left + i * A.colw, y1: 4, y2: Ht - 4 }, axis);
          var e = el("text", { x: A.left + (i + .5) * A.colw, y: 16 + A.off[i], style: "fill:" + t.color + ";font-size:" + A.fs + "px", class: "rmap-lane rmap-lane-top" }, axis);
          A.names[i].forEach(function (s, j) { el("tspan", { x: A.left + (i + .5) * A.colw, dy: j ? Math.round(A.fs * 1.2) : 0 }, e).textContent = s; });
        });
        el("line", { x1: 4, x2: W - 4, y1: A.top - 6, y2: A.top - 6 }, axis);
        A.years.forEach(function (yy) {
          if (yy[0] === A.y1 || (yy[0] - A.y0) % every === 0 && A.y1 - yy[0] >= every) el("text", { x: A.left - 8, y: yy[1] + 4, class: "rmap-year rmap-year-side" }, axis).textContent = yy[0];
        });
      } else {
        if ((W - A.left - A.right) / span < 34) every = 2;  // a label on every other year when years sit close
        var xOf = function (y) { return A.y1 > A.y0 ? A.left + (y - A.y0) / span * (W - A.left - A.right) : (A.left + W - A.right) / 2; };
        T.forEach(function (t, i) {
          el("line", { x1: 8, x2: W - 8, y1: A.top + i * A.lane, y2: A.top + i * A.lane }, axis);
          el("text", { x: A.left - 30, y: A.top + (i + .5) * A.lane + 8, style: "fill:" + t.color, class: "rmap-lane" }, axis).textContent = t.name;
        });
        el("line", { x1: 8, x2: W - 8, y1: A.top + T.length * A.lane, y2: A.top + T.length * A.lane }, axis);
        for (var y = A.y0; y <= A.y1; y++) if (y === A.y1 || (y - A.y0) % every === 0 && A.y1 - y >= every) el("text", { x: xOf(y), y: Ht - 18, class: "rmap-year" }, axis).textContent = y;
      }

      var haloG = el("g", { class: "rmap-halos" }, svg), bandG = el("g", { class: "rmap-bands" }, svg);
      var linkG = el("g", {}, svg), labelG = el("g", {}, svg), ghostG = el("g", { class: "rmap-ghost" }, svg);
      var nodeG = el("g", {}, svg), hoverG = el("g", {}, svg);

      var tapNearest = function (ev) {
        var m = svg.getScreenCTM(); if (!m) return false;
        var pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
        var best = -1, bd = (R * 3.2) * (R * 3.2);
        P.forEach(function (p, j) { var dx = p.x - pt.x, dy = p.y - pt.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = j; } });
        if (best < 0) return false;
        if (pinned === best) closePop(); else openPop(best);
        return true;
      };

      // a click on a bubble or a theme name shows only that theme; a second click shows all again
      var themeOn = null, subOn = null, held = null;  // held: a paper whose card is open in the other pane
      var setTheme = function (k) {
        if (pinned !== null) { pinned = null; pop.hidden = true; }
        held = null;
        themeOn = k; subOn = null;
        svg.classList.toggle("rmap-dim", k !== null);
        P.forEach(function (p) { p.g.classList.toggle("rmap-on", p.ts.indexOf(k) >= 0); });
        labels.forEach(function (e, j) { e.classList.toggle("rmap-on", j === k); });
        subLabels.forEach(function (e) { e.el.classList.toggle("rmap-on", e.theme === k); });
      };
      var setSub = function (s) {
        if (pinned !== null) { pinned = null; pop.hidden = true; }
        held = null;
        themeOn = null; subOn = s;
        svg.classList.toggle("rmap-dim", s !== null);
        P.forEach(function (p) { p.g.classList.toggle("rmap-on", p.f.sc === s); });
        var scObj = s !== null && D.subclusters ? D.subclusters[s] : null;
        labels.forEach(function (e, j) { e.classList.toggle("rmap-on", scObj ? j === scObj.theme : false); });
        subLabels.forEach(function (e) { e.el.classList.toggle("rmap-on", e.id === s); });
      };
      var showTheme = function (k) {
        closePop();
        var to = themeOn === k ? null : k;
        setTheme(to);
        others(function (q) { q.peerTheme(to); });
      };
      var showSub = function (s) {
        closePop();
        var to = subOn === s ? null : s;
        setSub(to);
        others(function (q) { q.peerSub(to); });
      };
      (L.halos || []).forEach(function (h, k) {
        var c = el("circle", { class: "rmap-halo", cx: h.x, cy: h.y, r: h.r, style: "fill:" + T[k].color + ";stroke:" + T[k].color }, haloG);
        el("title", {}, c).textContent = T[k].name + ": " + count[k] + (count[k] === 1 ? " paper" : " papers");
        c.addEventListener("click", function (ev) {
          ev.stopPropagation();
          if (touchy && fromTouch() && tapNearest(ev)) return;
          showTheme(k);
        });
      });
      var subLabels = [];
      (L.subhalos || []).forEach(function (sh) {
        var scMeta = D.subclusters && D.subclusters[sh.id];
        var col = (scMeta && scMeta.color) || T[sh.theme].color;
        var scCount = P.filter(function (p) { return p.f.sc === sh.id; }).length;
        var c = el("circle", { class: "rmap-subhalo", cx: sh.x, cy: sh.y, r: sh.r, style: "fill:" + col + ";stroke:" + col }, haloG);
        el("title", {}, c).textContent = sh.name + ": " + scCount + (scCount === 1 ? " paper" : " papers");
        c.addEventListener("click", function (ev) {
          ev.stopPropagation();
          if (touchy && fromTouch() && tapNearest(ev)) return;
          showSub(sh.id);
        });
        var lines = [sh.name];
        if (sh.name.length > 20 && sh.name.indexOf(" ") >= 0) {
          var mid = sh.name.length / 2, best = -1;
          for (var j = 0; j < sh.name.length; j++) if (sh.name[j] === " " && (best < 0 || Math.abs(j - mid) < Math.abs(best - mid))) best = j;
          if (best > 0) lines = [sh.name.slice(0, best), sh.name.slice(best + 1)];
        }
        var lb = el("text", { class: "rmap-sublabel", x: sh.x, y: sh.y + sh.r + 12, style: "fill:" + col }, labelG);
        lines.forEach(function (s, idx) { el("tspan", { x: sh.x, dy: idx ? 12.5 : 0 }, lb).textContent = s; });
        lb.addEventListener("click", function (ev) { ev.stopPropagation(); showSub(sh.id); });
        subLabels.push({ id: sh.id, theme: sh.theme, el: lb });
      });
      // one soft band per pair of linked themes, thicker for more links; paper-to-paper lines show only for
      // the paper you point at
      var pair = {};
      if (!venn && L.halos) D.links.forEach(function (l) {  // overlapping circles need no bands
        var a = P[l[0]], b = P[l[1]];
        if (a.theme === b.theme) return;
        var k = Math.min(a.theme, b.theme) + "-" + Math.max(a.theme, b.theme);
        pair[k] = (pair[k] || 0) + 1;
      });
      Object.keys(pair).forEach(function (k) {
        var ab = k.split("-").map(Number), h1 = L.halos[ab[0]], h2 = L.halos[ab[1]];
        var dx = h2.x - h1.x, dy = h2.y - h1.y, d = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / d, uy = dy / d;
        var x1 = h1.x + ux * h1.r, y1 = h1.y + uy * h1.r, x2 = h2.x - ux * h2.r, y2 = h2.y - uy * h2.r;
        var bend = 0.12 * (d - h1.r - h2.r), cx = (x1 + x2) / 2 - uy * bend, cy = (y1 + y2) / 2 + ux * bend;
        el("path", { class: "rmap-band", d: "M" + x1 + "," + y1 + " Q" + cx + "," + cy + " " + x2 + "," + y2,
                     "stroke-width": Math.min(1 + 1.1 * pair[k], 14) }, bandG);
      });
      var labels = !L.labels ? [] : T.map(function (t, k) {
        var lb = L.labels[k], lines = lb.lines || [t.name], size = lb.size || 13.5, an = lb.anchor || "middle";
        var wd = Math.max.apply(null, lines.map(function (s) { return s.length; })) * size * 0.56;
        var lo = an === "start" ? 6 : an === "end" ? wd + 6 : wd / 2 + 6, hi = an === "start" ? W - wd - 6 : an === "end" ? W - 6 : W - wd / 2 - 6;
        var x = Math.min(Math.max(lb.x, lo), hi);
        var e = el("text", { class: "rmap-label", x: x, y: lb.y, style: "fill:" + t.color }, labelG);
        e.style.fontSize = size + "px";
        e.style.textAnchor = an;
        lines.forEach(function (s, i) { el("tspan", { x: x, dy: i ? size * 1.15 : 0 }, e).textContent = s; });
        e.addEventListener("click", function (ev) { ev.stopPropagation(); showTheme(k); });
        return e;
      });

      var dotColor = function (p, isTime) {
        if (isTime && p.f.sc !== undefined && D.subclusters && D.subclusters[p.f.sc] && D.subclusters[p.f.sc].color) {
          return D.subclusters[p.f.sc].color;
        }
        return T[p.theme].color;
      };
      var syncColors = function (isTime) {
        P.forEach(function (p) {
          var c = dotColor(p, isTime);
          p.dot.setAttribute("style", "fill:" + (p.f.w ? "#fff" : c) + ";stroke:" + c);
        });
      };
      var pinned = null, links = [];
      P.forEach(function (p, i) {
        var c = dotColor(p, view === "time");
        var g = el("g", { class: "rmap-node", transform: "translate(" + p.x + "," + p.y + ")", tabindex: 0, role: "button",
                          "aria-label": p.f.t + (p.f.y ? " (" + p.f.y + ")" : "") }, nodeG);
        p.dot = el("circle", { r: R, style: "fill:" + (p.f.w ? "#fff" : c) + ";stroke:" + c }, g);  // inline, so the host page's CSS cannot recolor it
        // hover: the title at once; the card only on a click or tap
        g.addEventListener("mouseenter", function () {
          if (fromTouch()) return;
          if (pinned === null && themeOn === null && subOn === null && held === null) focus(i); else hoverLabel(p);
          nudge(i);
          others(function (q) { q.peerHover(i); });
        });
        g.addEventListener("mouseleave", function () {
          if (fromTouch()) return;
          nudge(null);
          if (pinned === null && themeOn === null && subOn === null && held === null) unfocus(); else hoverG.textContent = "";
          others(function (q) { q.peerLeave(); });
        });
        var toggle = function () { if (pinned === i) closePop(); else openPop(i); };
        g.addEventListener("click", function (ev) { ev.stopPropagation(); toggle(); });
        g.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggle(); } });
        p.g = g;
      });
      svg.addEventListener("click", function (ev) {
        if (touchy && fromTouch() && tapNearest(ev)) return;
        if (pinned !== null) closePop();
        else if (held !== null) others(function (q) { q.closePop(); });
        else if (subOn !== null) showSub(subOn);
        else if (themeOn !== null) showTheme(themeOn);
      });

      D.links.forEach(function (l) {
        var a = l[0], b = l[1];
        var e = el("line", { class: "rmap-link", "stroke-width": 0.6 + 5 * l[2] }, linkG);
        P[a].nb[b] = l[3]; P[b].nb[a] = l[3];
        links.push({ a: a, b: b, e: e });
      });
      var place = function () {
        P.forEach(function (p) { p.g.setAttribute("transform", "translate(" + (p.x + p.dx) + "," + (p.y + p.dy) + ")"); });
        links.forEach(function (l) {
          var a = P[l.a], b = P[l.b];
          l.e.setAttribute("x1", a.x + a.dx); l.e.setAttribute("y1", a.y + a.dy);
          l.e.setAttribute("x2", b.x + b.dx); l.e.setAttribute("y2", b.y + b.dy);
        });
      };

      // the dots drift a little away from the pointer as it moves through them; a hovered dot grows and its
      // neighbours step aside; all settle back when the pointer leaves
      var GROW = 1.6, PUSH = 9, REACH = 46, DRIFT = 5, FIELD = 60, hot = null;
      var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      P.forEach(function (p) { p.dx = p.dy = p.tx = p.ty = 0; });
      var easing = false;
      var ease = function () {
        var moving = false;
        P.forEach(function (p) {
          p.dx += (p.tx - p.dx) * 0.14; p.dy += (p.ty - p.dy) * 0.14;
          if (Math.abs(p.tx - p.dx) > 0.05 || Math.abs(p.ty - p.dy) > 0.05) moving = true; else { p.dx = p.tx; p.dy = p.ty; }
        });
        place();
        easing = moving;
        if (moving) requestAnimationFrame(ease);
      };
      var kick = function () { if (!easing) { easing = true; requestAnimationFrame(ease); } };
      // a dot drifts away from the pointer, most at a third of FIELD and not at all right under it, so a dot
      // never slips away from the pointer that reaches for it
      var drift = function (mx, my) {
        if (still || hot !== null) return;
        P.forEach(function (q) {
          q.tx = q.ty = 0;
          if (mx === null) return;
          var ex = q.x - mx, ey = q.y - my, d = Math.sqrt(ex * ex + ey * ey) || 1;
          if (d >= FIELD) return;
          var u = d / FIELD, f = DRIFT * 6.75 * u * (1 - u) * (1 - u);
          q.tx = ex / d * f; q.ty = ey / d * f;
        });
        kick();
      };
      svg.addEventListener("mousemove", function (ev) {
        var m = svg.getScreenCTM();
        if (!m) return;
        var pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
        drift(pt.x, pt.y);
      });
      svg.addEventListener("mouseleave", function () { drift(null, null); });
      var nudge = function (i) {
        hot = i;
        P.forEach(function (q, j) {
          q.g.classList.toggle("rmap-hot", j === i);
          q.tx = q.ty = 0;
          if (i === null || j === i || still) return;
          var ex = q.x - P[i].x, ey = q.y - P[i].y, d = Math.sqrt(ex * ex + ey * ey) || 1;
          if (d >= REACH) return;
          var f = PUSH * (1 - d / REACH) * (1 - d / REACH) + (d < R * GROW + R ? R * GROW + R + 2 - d : 0);
          q.tx = ex / d * f; q.ty = ey / d * f;
        });
        kick();
      };

      var hoverLabel = function (p) {
        hoverG.textContent = "";
        var s = p.f.h || short(p.f.t);  // a long title's short handle (papers.yaml, handle:)
        var t = el("text", { class: "rmap-hover", x: p.x, y: p.y - R * GROW - 5, "text-anchor": "middle" }, hoverG);
        t.textContent = s.length > 60 ? s.slice(0, 58) + "\u2026" : s;
        // keep it inside the box: shorten it if it is wider than the box, then slide it in from the edge
        var w = t.getComputedTextLength ? t.getComputedTextLength() : 0;
        while (w > W - 8 && s.length > 8) { s = s.slice(0, Math.floor(s.length * (W - 8) / w) - 1); t.textContent = s + "\u2026"; w = t.getComputedTextLength(); }
        if (w) t.setAttribute("x", Math.min(Math.max(p.x, w / 2 + 4), W - w / 2 - 4));
      };
      var focus = function (i, quiet) {  // quiet: no title (the reader points at the paper in the other pane)
        var p = P[i];
        svg.classList.add("rmap-dim");
        P.forEach(function (q, j) { q.g.classList.toggle("rmap-on", j === i || p.nb[j] !== undefined); });
        links.forEach(function (l) { l.e.classList.toggle("rmap-on", l.a === i || l.b === i); });
        if (quiet) hoverG.textContent = ""; else hoverLabel(p);
        showPosted(i);
      };
      // on the timeline, a published paper with posted: also shows the year it first came out (a hollow
      // dot in a slot kept free for it), joined to the published dot by a curve
      var G = {};
      (L.ghost || []).forEach(function (g) { G[g[0]] = [g[1], g[2]]; });
      var showPosted = function (i) {
        ghostG.textContent = "";
        var g = G[i], p = P[i];
        if (!g || !svg.classList.contains("rmap-time")) return;
        // an arc that bows over the dots between the two years (to the left of them on the tall timeline)
        var c = dotColor(p, true), x = p.tm[0], y = p.tm[1];
        var bow = Math.min(0.22 * Math.hypot(x - g[0], y - g[1]) + 8, A.tall ? 0.45 * A.colw : 0.45 * A.lane);
        var d = "M" + g[0] + "," + g[1] + " Q" + (A.tall ? Math.min(g[0], x) - 2 * bow + "," + (g[1] + y) / 2
                                                          : (g[0] + x) / 2 + "," + (Math.min(g[1], y) - 2 * bow)) + " " + x + "," + y;
        el("path", { d: d, style: "stroke:" + c }, ghostG);
        el("circle", { cx: g[0], cy: g[1], r: R, style: "stroke:" + c }, ghostG);
      };
      var unfocus = function () {
        hoverG.textContent = ""; ghostG.textContent = "";
        svg.classList.remove("rmap-dim");
        P.forEach(function (p) { p.g.classList.remove("rmap-on"); });
        links.forEach(function (l) { l.e.classList.remove("rmap-on"); });
      };

      // the card: opens beside the dot, inside the map's box, never over the dot
      var openPop = function (i) {
        var p = P[i], f = p.f, u = safeUrl(f.u), img = safeUrl(f.f);
        if (themeOn !== null || subOn !== null) { themeOn = null; subOn = null; labels.forEach(function (e) { e.classList.remove("rmap-on"); }); subLabels.forEach(function (e) { e.el.classList.remove("rmap-on"); }); }
        pinned = i; held = null; focus(i);
        others(function (q) { q.peerPin(i); });
        var scTag = (f.sc !== undefined && D.subclusters && D.subclusters[f.sc]) ? " \u00b7 " + esc(D.subclusters[f.sc].name) : "";
        pop.innerHTML =
          '<button type="button" class="rmap-x" aria-label="Close">\u00d7</button>' +
          '<div class="rmap-head">' + (img ? '<img src="' + esc(/^(https?:|\/)/i.test(img) ? img : here + img) + '" alt="">' : "") +
          '<div><span class="rmap-tag">' + p.ts.map(function (k) { return '<span style="color:' + esc(T[k].color) + '">' + esc(T[k].name) + scTag + "</span>"; }).join(" \u00b7 ") + "</span>" +
          (u ? '<a class="rmap-t" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(f.t) + "</a>" : '<span class="rmap-t">' + esc(f.t) + "</span>") +
          '<div class="rmap-au">' + byLine(f) + '</div><div class="rmap-ve"><em>' + esc(f.v) + "</em>" + yearOf(f) + "</div>" +
          (f.ps ? '<div class="rmap-ve">Working paper ' + esc(f.ps) + " \u2192 published " + esc(f.y) + "</div>" : "") + "</div></div>" +
          (f.s ? '<p class="rmap-s">' + esc(f.s) + "</p>" : f.ab ? '<p class="rmap-ab">' + esc(f.ab) + "</p>" : "") +
          (u ? '<p class="rmap-go"><a href="' + esc(u) + '" target="_blank" rel="noopener">Read the paper \u2197</a></p>' : "");
        pop.hidden = false;
        pop.querySelector(".rmap-x").addEventListener("click", function (e) { e.stopPropagation(); closePop(); });
        placePop(p);
      };
      pop.addEventListener("click", function (e) { e.stopPropagation(); });
      var placePop = function (p) {
        var r = svg.getBoundingClientRect(), w = popHost.getBoundingClientRect(), k = r.width / W;
        var x = r.left - w.left + (p.x + p.dx) * k, y = r.top - w.top + (p.y + p.dy) * k, pw = pop.offsetWidth, ph = pop.offsetHeight, gap = R * k + 14;
        // beside the dot if a side has room; otherwise above or below it
        var side = x + gap + pw <= w.width ? x + gap : x - gap - pw >= 0 ? x - gap - pw : null, top;
        if (side !== null) top = Math.max(0, Math.min(y - 40, w.height - ph));
        else {
          side = Math.max(0, Math.min(x - pw / 2, w.width - pw));
          var dn = y + R * GROW * k + 10, up = y - (R * GROW * k + 24) - ph;
          top = dn + ph <= w.height || up < 0 && w.height - y >= y ? dn : up;
        }
        pop.style.left = side + "px";
        pop.style.top = top + "px";
      };
      var closePop = function () {
        var was = pinned;
        pinned = null; pop.hidden = true; unfocus();
        if (was !== null) others(function (q) { q.peerUnpin(); });
      };

      // Map / Timeline
      var animate = function (to, done) {
        var from = P.map(function (p) { return [p.x, p.y]; }), t0 = performance.now(), dur = still ? 1 : 650;
        var step = function (now) {
          var u = Math.min(1, (now - t0) / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          P.forEach(function (p, i) { p.x = from[i][0] + (to[i][0] - from[i][0]) * e; p.y = from[i][1] + (to[i][1] - from[i][1]) * e; });
          place();
          if (u < 1) requestAnimationFrame(step); else if (done) done();
        };
        requestAnimationFrame(step);
      };
      // the map and the timeline may differ in height: grow the box before the dots move, shrink it after
      var setH = function (h) { svg.setAttribute("viewBox", "0 0 " + W + " " + h); };
      box.querySelectorAll("[data-mv]").forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          box.querySelectorAll("[data-mv]").forEach(function (b) { b.classList.toggle("rmap-on", b === a); });
          closePop(); nudge(null);
          if (themeOn !== null) showTheme(themeOn);
          if (subOn !== null) showSub(subOn);
          var time = a.dataset.mv === "time";
          svg.classList.toggle("rmap-time", time);
          syncColors(time);
          var h = time ? Ht : H, now = +svg.getAttribute("viewBox").split(" ")[3];
          if (h > now) setH(h);
          animate(P.map(function (p) { return time ? p.tm : p.m; }), function () { setH(h); });
        });
      });
      // what the other pane asks for
      api.peerHover = function (i) { if (pinned === null && themeOn === null && subOn === null && held === null) focus(i, true); nudge(i); };
      api.peerLeave = function () { nudge(null); if (pinned === null && themeOn === null && subOn === null && held === null) unfocus(); };
      api.peerPin = function (i) { setTheme(null); held = i; focus(i, true); };
      api.peerUnpin = function () { held = null; if (pinned === null && themeOn === null && subOn === null) unfocus(); };
      api.peerTheme = function (k) { unfocus(); setTheme(k); };
      api.peerSub = function (s) { unfocus(); setSub(s); };
      api.closePop = function () { closePop(); };
      api.esc = function () { if (pinned !== null) closePop(); else if (subOn !== null) showSub(subOn); else if (themeOn !== null) showTheme(themeOn); };
      api.outside = function () { if (pinned !== null) closePop(); };
      place();
      return api;
    };

    // a narrow box (a phone, or a narrow column) gets the tall layout; redraw when the width crosses over.
    // The switch point moves 20 px away from the current layout, so a scrollbar that comes and goes with
    // the new layout cannot flip it back and forth.
    // With timeline: beside, a box wide enough to show both at four fifths of their size or more gets them
    // side by side.
    var mode = null, S = D.layouts.beside;
    var fit = function () {
      var w = box.clientWidth, cut = mode === "wide" ? 580 : mode === "tall" ? 620 : 600;
      var m = w && w < cut ? "tall" : "wide";
      if (S && w >= 0.7 * (S.map.W + S.time.W + 28) + (mode === "beside" ? -20 : mode ? 20 : 0)) m = "beside";
      if (m !== mode) { mode = m; render(m); }
    };
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(box); else window.addEventListener("resize", fit);
  };
  var slot = function () {
    var s = document.querySelectorAll("[data-research-map]");
    for (var i = 0; i < s.length; i++) if (!s[i].dataset.rmapDone) return s[i];
    return null;
  };
  if (script && document.body && document.body.contains(script)) {
    var b = slot();
    if (!b) { b = document.createElement("div"); script.parentNode.insertBefore(b, script); }
    draw(b);
  } else {
    var later = function () {
      var b = slot();
      if (!b) { b = document.createElement("div"); document.body.appendChild(b); }
      draw(b);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", later); else later();
  }
})();
