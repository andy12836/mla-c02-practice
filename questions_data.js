// Auto-generated MLA-C02 Practice Exam Bilingual Dataset (65 Questions)
window.MLA_QUESTIONS = [
  {
    "id": 1,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multi-select",
    "select_count": 2,
    "question": "A mobile game studio's personalization team receives player events from match servers throughout the day. The team wants a managed feature repository that several models can reuse. The game API must retrieve the latest per-player feature values when it decides which in-game offer to show during an active match.\n\nWhich TWO actions will meet these requirements?",
    "question_zh": "一家手遊工作室的個人化團隊全天候從對戰伺服器接收玩家事件。該團隊希望建立一個受管特徵儲存庫（managed feature repository），讓多個模型能夠重複使用。遊戲 API 在進行中的對戰裡決定要顯示哪個遊戲內優惠時，必須擷取每位玩家的最新特徵值。\n\n以下哪兩項操作能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Maintain one S3 feature dataset per model, and use AWS Glue crawlers to publish schemas.",
        "text_zh": "為每個模型維護一個獨立的 S3 特徵資料集，並使用 AWS Glue crawlers 發布結構描述（schemas）。",
        "is_correct": false,
        "feedback": "AWS Glue crawlers can discover schemas and populate the AWS Glue Data Catalog for data in Amazon S3. This action does not provide a managed online feature repository or a low-latency record lookup path for the game API.",
        "feedback_zh": "AWS Glue crawlers 可以探索結構描述並將 Amazon S3 中資料的資訊填入 AWS Glue Data Catalog。但這項做法並未提供受管的線上特徵儲存庫，也未提供遊戲 API 所需的低延遲記錄查詢路徑。"
      },
      {
        "letter": "B",
        "text": "Query the offline S3 store with Athena from the game API for every in-match offer decision.",
        "text_zh": "在每次對戰中決定優惠時，從遊戲 API 使用 Athena 查詢離線 S3 儲存庫。",
        "is_correct": false,
        "feedback": "The offline store is useful for batch access and historical training datasets through S3-compatible analytics tools. Athena queries are not the right serving mechanism for retrieving current feature values during every API request.",
        "feedback_zh": "離線儲存庫適合透過相容於 S3 的分析工具進行批次存取與歷史訓練資料集處理。Athena 查詢並不適合在每次 API 請求時用來擷取最新的特徵值。"
      },
      {
        "letter": "C",
        "text": "Ingest updates with PutRecord, and retrieve current feature records with GetRecord at serving time.",
        "text_zh": "使用 PutRecord 擷取更新，並在推論服務時使用 GetRecord 取得目前的特徵記錄。",
        "is_correct": true,
        "feedback": "PutRecord and GetRecord are the Feature Store APIs used for streaming writes and reads of feature records. This action fits a serving path that needs current values during an active user interaction.",
        "feedback_zh": "PutRecord 與 GetRecord 是 Feature Store 用於串流寫入與讀取特徵記錄的 API。這項操作非常適合在活躍使用者互動期間需要即時最新特徵值的服務路徑。"
      },
      {
        "letter": "D",
        "text": "Deliver events to Amazon Data Firehose, and run Spark consumers that read directly from Firehose.",
        "text_zh": "將事件傳送至 Amazon Data Firehose，並執行直接從 Firehose 讀取資料的 Spark 消費者。",
        "is_correct": false,
        "feedback": "Amazon Data Firehose is a managed delivery service for destinations such as Amazon S3, Amazon Redshift, and Amazon OpenSearch Service. It is not a Feature Store serving interface, and Spark or KCL consumers do not read directly from Firehose.",
        "feedback_zh": "Amazon Data Firehose 是用於將資料傳送至 Amazon S3、Amazon Redshift 與 Amazon OpenSearch Service 等目的地的受管傳送服務。它不是 Feature Store 的服務介面，而且 Spark 或 KCL 消費者也無法直接從 Firehose 讀取資料。"
      },
      {
        "letter": "E",
        "text": "Enable the online store on a SageMaker Feature Store feature group for player feature records.",
        "text_zh": "在 SageMaker Feature Store 的特徵群組（feature group）上啟用線上儲存庫（online store），以存放玩家特徵記錄。",
        "is_correct": true,
        "feedback": "This action supports low-latency access to current feature values for serving use cases. A feature group also gives the team a managed place to organize and reuse feature definitions across models.",
        "feedback_zh": "這項操作支援推論服務情境下對最新特徵值的低延遲存取。特徵群組也為團隊提供一個受管的位置，方便跨模型組織與重複使用特徵定義。"
      }
    ],
    "correct_answers": [
      "C",
      "E"
    ],
    "explanation": "SageMaker Feature Store is designed to manage, share, and serve features instead of leaving each model team to maintain separate feature files. A feature group can be configured with an online store for low-latency access to current feature records and an offline store for historical analysis and training data. For the serving requirement in this scenario, the online store and the PutRecord and GetRecord APIs are the appropriate fit.\n\nThe offline store is valuable when data scientists need batch access through Amazon S3 based tools such as Athena, but it is not the right path for every real-time application request. Amazon Data Firehose, AWS Glue, and Athena can all be useful in data pipelines, but they do not replace Feature Store's managed feature serving capability. For more information, see Amazon SageMaker AI Feature Store [https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html], Feature Store storage configurations [https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-storage-configurations.html], and Ingest data into Feature Store [https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-ingest-data.html].",
    "explanation_zh": "Amazon SageMaker Feature Store 專為管理、共用及提供特徵而設計，可避免每個模型團隊各自維護獨立的特徵檔案。特徵群組可設定為使用線上儲存庫（online store）來低延遲存取最新特徵記錄，以及離線儲存庫（offline store）來進行歷史分析與訓練資料準備。針對本情境的即時推論服務需求，啟用線上儲存庫並搭配 PutRecord 與 GetRecord API 是最適合的方案。\n\n離線儲存庫在資料科學家需要透過 Athena 等 Amazon S3 工具進行批次存取時非常有用，但不適合用於每一次的即時應用程式請求。Amazon Data Firehose、AWS Glue 與 Athena 雖然在資料管線中各有用途，但都無法取代 Feature Store 的受管特徵服務能力。更多資訊請參閱 Amazon SageMaker AI Feature Store [https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html]、Feature Store 儲存設定 [https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-storage-configurations.html] 及將資料擷取至 Feature Store [https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-ingest-data.html]。",
    "ai_summary": {
      "key_points": "本題考點為 Amazon SageMaker Feature Store 的即時特徵服務架構。核心需求包含：跨多模型共用的受管特徵儲存庫、全天候串流寫入玩家最新事件，以及遊戲對戰期間由 API 低延遲讀取單一玩家的最新特徵值。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "AWS Glue Crawler 用於探索 S3 資料結構並建立 Data Catalog 中繼資料，無法提供受管線上特徵庫或即時查詢，且每個模型獨立維護資料集違反共用需求。"
        },
        {
          "letter": "B",
          "purpose": "Amazon Athena 屬於無伺服器互動式 SQL 查詢服務，適合對離線儲存庫進行批次分析或探索，延遲過高，不適合每次即時 API 請求的特徵查詢。"
        },
        {
          "letter": "C",
          "purpose": "PutRecord 與 GetRecord 是 SageMaker Feature Store 專為低延遲串流寫入與即時單筆讀取設計的 API，完全符合遊戲 API 即時更新與查詢需求（正確）。"
        },
        {
          "letter": "D",
          "purpose": "Amazon Data Firehose 用於將串流資料自動批次傳送至 S3、Redshift 或 OpenSearch 等目的地，不支援讓 Spark 直接消費，也不是即時特徵查詢介面。"
        },
        {
          "letter": "E",
          "purpose": "SageMaker Feature Store 的 feature group 搭配 online store 可集中管理並跨模型共用特徵，並提供低延遲讀取最新特徵值的能力（正確）。"
        }
      ]
    }
  },
  {
    "id": 2,
    "domain": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A precision agriculture software team's ML engineers trained a TensorFlow image classifier in Amazon SageMaker AI. The model uses common TensorFlow operations and does not require extra operating system packages or a custom serving protocol. The team needs to deploy the model to a SageMaker AI real-time endpoint through a repeatable release process while minimizing container maintenance.\n\nWhich action should the team take?",
    "question_zh": "一家精準農業軟體團隊的 ML 工程師在 Amazon SageMaker AI 中訓練了一個 TensorFlow 影像分類模型。該模型僅使用常見的 TensorFlow 運算，不需要額外的作業系統套件或自訂推論服務協定。團隊需要透過可重複的發布流程將模型部署到 SageMaker AI 即時端點（real-time endpoint），同時將容器維護工作降到最低。\n\n該團隊應該採取哪項行動？",
    "options": [
      {
        "letter": "A",
        "text": "Use a SageMaker AI pre-built TensorFlow inference image and package the model artifacts with an entry script.",
        "text_zh": "使用 SageMaker AI 預建的（pre-built）TensorFlow 推論映像檔，並將模型成品（model artifacts）與進入點腳本（entry script）一起打包。",
        "is_correct": true,
        "feedback": "This approach uses a managed framework container that already includes the common TensorFlow serving and SageMaker integration components. The team can keep the release process repeatable by versioning the model artifacts and deployment configuration without maintaining a custom base image.",
        "feedback_zh": "此做法使用受管的框架容器，其中已包含常見的 TensorFlow 推論服務與 SageMaker 整合元件。團隊只需對模型成品與部署組態進行版本控制，即可維持可重複的發布流程，無須維護自訂基礎映像檔。"
      },
      {
        "letter": "B",
        "text": "Build an Ubuntu-based Docker image with TensorFlow and a custom web server, then publish the image to Amazon ECR.",
        "text_zh": "以 Ubuntu 為基礎建立包含 TensorFlow 與自訂網頁伺服器的 Docker 映像檔，再將映像檔發布至 Amazon ECR。",
        "is_correct": false,
        "feedback": "Building a full custom container can work when a workload needs custom dependencies or a custom serving stack. In this scenario, that approach adds unnecessary build, patching, and runtime maintenance for a standard TensorFlow workload.",
        "feedback_zh": "當工作負載需要自訂相依套件或自訂推論堆疊時，建立完整的自訂容器才適用。在本情境中，對標準 TensorFlow 工作負載採用此做法只會增加不必要的建置、修補與執行環境維護負擔。"
      },
      {
        "letter": "C",
        "text": "Import the TensorFlow model into Amazon Bedrock Custom Model Import and invoke it through Bedrock APIs.",
        "text_zh": "將 TensorFlow 模型匯入 Amazon Bedrock Custom Model Import，並透過 Bedrock API 呼叫。",
        "is_correct": false,
        "feedback": "Amazon Bedrock Custom Model Import is intended for supported custom foundation model use cases in Bedrock. The workload is a TensorFlow image classifier that needs a SageMaker AI real-time endpoint, so this does not match the deployment target.",
        "feedback_zh": "Amazon Bedrock Custom Model Import 是針對 Bedrock 支援的自訂基礎模型（foundation model）使用案例所設計。本工作負載是需要部署在 SageMaker AI 即時端點的 TensorFlow 影像分類器，因此不符合部署目標。"
      },
      {
        "letter": "D",
        "text": "Deploy the model on a SageMaker AI multi-container endpoint with separate TensorFlow and routing containers.",
        "text_zh": "將模型部署在 SageMaker AI 多容器端點（multi-container endpoint）上，分別使用獨立的 TensorFlow 容器與路由容器。",
        "is_correct": false,
        "feedback": "A multi-container endpoint is useful when a deployment needs multiple containers, such as different frameworks or separate components. The scenario describes one standard TensorFlow model, so adding multiple containers increases complexity without addressing a stated need.",
        "feedback_zh": "多容器端點適用於單一部署需要多個容器的情況，例如不同框架或分離的元件。本情境僅描述單一標準 TensorFlow 模型，因此增加多個容器只會提高複雜度而無助於解決既定需求。"
      }
    ],
    "correct_answers": [
      "A"
    ],
    "explanation": "For containerized ML workloads on SageMaker AI, the practical decision is usually whether to use a pre-built framework image, extend an existing image, or build a fully custom image. When a model uses a common framework and does not need nonstandard libraries or a custom serving protocol, a pre-built framework inference image reduces operational overhead because AWS maintains the framework container integration and expected runtime behavior.\n\nExtending or building a custom image is valuable when the workload needs extra native dependencies, specialized preprocessing inside the container, or a serving stack that the pre-built image does not provide. Starting from a generic operating system image and writing the server layer is an anti-pattern for a routine TensorFlow deployment because it shifts security patching, dependency compatibility, and serving behavior onto the ML team without a clear benefit. Multi-container endpoints solve a different problem, isolating multiple containers behind one endpoint, and Bedrock Custom Model Import is not the normal path for hosting a standard TensorFlow classifier on a SageMaker AI real-time endpoint. For more information, see SageMaker AI container overview and decision guidance [https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers.html] and SageMaker AI pre-built Docker images [https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers-prebuilt.html].",
    "explanation_zh": "在 SageMaker AI 上處理容器化 ML 工作負載時，實務決策通常是在「使用預建框架映像檔」、「擴充現有映像檔」與「建立完全自訂映像檔」之間做選擇。當模型使用常見框架且不需要非標準函式庫或自訂推論協定時，使用預建框架推論映像檔（pre-built framework inference image）可大幅降低維運負擔，因為 AWS 會負責維護框架容器整合與預期的執行時期行為。\n\n只有在工作負載需要額外原生相依套件、容器內特殊前處理，或預建映像檔未提供的推論堆疊時，才值得擴充或自訂映像檔。針對一般 TensorFlow 部署從通用作業系統映像檔開始自行撰寫伺服器層屬於反模式，因為這會把安全性修補、相依性相容與推論服務維護全數轉嫁給 ML 團隊，卻沒有明顯好處。多容器端點解決的是在單一端點背後隔離多個容器的問題；而 Bedrock Custom Model Import 則不是在 SageMaker AI 即時端點上託管標準 TensorFlow 分類器的常規做法。更多資訊請參閱 SageMaker AI 容器概觀與決策指南 [https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers.html] 及 SageMaker AI 預建 Docker 映像檔 [https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers-prebuilt.html]。",
    "ai_summary": {
      "key_points": "本題考點為 Amazon SageMaker AI 推論容器的選型原則。關鍵限制為標準 TensorFlow 影像分類模型、無額外 OS 套件或自訂協定需求，且需部署至 SageMaker AI real-time endpoint 並「最小化容器維護負擔」。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "SageMaker AI pre-built TensorFlow inference image 由 AWS 維護基礎環境與推論框架，搭配模型成品與 entry script 即可重複部署，維護成本最低（正確）。"
        },
        {
          "letter": "B",
          "purpose": "從頭自建 Docker 映像檔並推送至 ECR 適用於特殊系統套件或自訂伺服器協定，對標準 TensorFlow 模型而言會增加多餘的建置與安全性修補負擔。"
        },
        {
          "letter": "C",
          "purpose": "Amazon Bedrock Custom Model Import 用於匯入受支援架構的自訂基礎模型（FM）以透過 Bedrock API 呼叫，不適用於標準 TensorFlow 影像分類器與 SageMaker 端點需求。"
        },
        {
          "letter": "D",
          "purpose": "SageMaker multi-container endpoint 用於在同一端點中託管多個不同容器或框架（如推論管線或多模型直接呼叫），本題僅有單一標準模型，無此必要。"
        }
      ]
    }
  },
  {
    "id": 3,
    "domain": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A freight railroad's operations automation team is building a generative AI assistant for dispatchers. The assistant must answer questions from internal operating manuals and must also submit a dispatch-review request by using an existing AWS Lambda function when a dispatcher asks for an exception review. The assistant should choose whether to retrieve manual content, call the function, or ask for missing request details, with the least custom orchestration code.\n\nWhich solution will meet these requirements?",
    "question_zh": "一家貨運鐵路公司的營運自動化團隊正在為調度員建置生成式 AI 助理。該助理必須能夠根據內部操作手冊回答問題，並且在調度員要求例外審查時，使用現有的 AWS Lambda 函式提交調度審查請求。該助理應自行決定要檢索手冊內容、呼叫函式，或向使用者詢問缺少的請求細節，同時盡可能減少自訂編排程式碼。\n\n哪個解決方案能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Call RetrieveAndGenerate from the application, then invoke the Lambda function for every dispatcher request after the generated response is returned.",
        "text_zh": "從應用程式呼叫 RetrieveAndGenerate，並在回傳生成回應後，針對每一次調度員請求都呼叫該 Lambda 函式。",
        "is_correct": false,
        "feedback": "This option is incorrect because RetrieveAndGenerate supports retrieval-augmented responses, but it does not by itself orchestrate conditional tool use. Invoking the Lambda function for every request would add unnecessary actions and would not handle missing request details appropriately.",
        "feedback_zh": "此選項不正確，因為 RetrieveAndGenerate 支援檢索增強生成回應，但本身並不負責編排條件式工具使用。對每一次請求都呼叫 Lambda 函式會產生不必要的動作，也無法妥善處理缺少請求細節的情況。"
      },
      {
        "letter": "B",
        "text": "Build the assistant with Amazon Bedrock AgentCore, expose the Lambda function as a Gateway tool, and connect the knowledge base for retrieval.",
        "text_zh": "使用 Amazon Bedrock AgentCore 建置該助理，透過 Gateway 將 Lambda 函式公開為工具，並連接知識庫進行檢索。",
        "is_correct": true,
        "feedback": "This option is correct because Amazon Bedrock AgentCore can expose tools to an agent through AgentCore Gateway and can support retrieval from knowledge sources. Tool descriptions and parameter schemas help the foundation model decide when to call the tool and what details are required.",
        "feedback_zh": "此選項正確，因為 Amazon Bedrock AgentCore 可透過 AgentCore Gateway 向代理人公開工具，並支援從知識來源進行檢索。工具描述與參數結構描述（parameter schemas）能協助基礎模型決定何時呼叫工具以及需要哪些必要資訊。"
      },
      {
        "letter": "C",
        "text": "Query a vector store from a custom Lambda function, append matching passages to the prompt, and route every request through that function.",
        "text_zh": "從自訂 Lambda 函式查詢向量資料庫，將符合的段落附加到提示詞中，並將所有請求路由至該函式。",
        "is_correct": false,
        "feedback": "This option is incorrect because a custom retrieval function can implement RAG, but it requires the team to build more orchestration logic. The requirement asks for the least custom orchestration code while also supporting retrieval, tool invocation, and missing-parameter handling.",
        "feedback_zh": "此選項不正確，雖然自訂檢索函式可以實作 RAG，但團隊必須自行撰寫更多編排邏輯。題目要求以最少的自訂編排程式碼同時支援檢索、工具呼叫與缺少參數的追問處理。"
      },
      {
        "letter": "D",
        "text": "Store the manuals as Bedrock prompt versions, add dispatch-field variables, and invoke the model with the latest approved prompt version.",
        "text_zh": "將手冊儲存為 Bedrock 提示詞版本（prompt versions），新增調度欄位變數，並使用最新核准的提示詞版本呼叫模型。",
        "is_correct": false,
        "feedback": "This option is incorrect because Prompt Management is useful for reusable and versioned prompts, including prompts with variables. It is not a retrieval pipeline for keeping a searchable document corpus available to the model.",
        "feedback_zh": "此選項不正確，因為 Prompt Management 適用於可重複使用且具版本控制的提示詞（包含含變數的提示詞），並非用來讓模型搜尋文件語料庫的檢索管線。"
      }
    ],
    "correct_answers": [
      "B"
    ],
    "explanation": "Amazon Bedrock Knowledge Bases provide managed retrieval-augmented generation for use cases such as answering questions from internal manuals, runbooks, or policy documents. The knowledge base handles the retrieval side of the pipeline by using indexed document content to provide relevant context to the foundation model.\n\nWhen the workflow must also perform actions, such as calling an existing Lambda function, Amazon Bedrock AgentCore is the appropriate current pattern for new agent development. AgentCore can expose tools through AgentCore Gateway and use tool descriptions and schemas so the model can decide whether to retrieve context, invoke a tool, or ask the user for missing information. This matches the operational need without forcing the application team to write all routing logic itself.\n\nRetrieveAndGenerate is appropriate when an application needs a direct RAG response, but it is not a complete tool-orchestration pattern. Prompt versions help standardize reusable prompts, and a custom vector-search Lambda can work, but those approaches either omit retrieval management or increase custom orchestration effort. For more information, see Overview of Amazon Bedrock Knowledge Bases [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html] and Retrieve from knowledge bases [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html].",
    "explanation_zh": "Amazon Bedrock Knowledge Bases 提供受管的檢索增強生成（RAG）能力，適合用於從內部手冊、維運手冊（runbooks）或政策文件回答問題。知識庫會透過已建立索引的文件內容來處理管線中的檢索端，為基礎模型提供相關上下文。\n\n當工作流程還必須執行外部動作（例如呼叫現有的 Lambda 函式）時，Amazon Bedrock AgentCore 是新建代理人開發的適當模式。AgentCore 可透過 AgentCore Gateway 公開工具，並利用工具描述與結構描述，讓模型自行決定要檢索上下文、呼叫工具，或向使用者追問缺少的資訊。這符合營運需求，且無須讓應用程式團隊自行撰寫全部的路由邏輯。\n\nRetrieveAndGenerate 適合應用程式需要直接取得 RAG 回應的情境，但並非完整的工具編排模式。提示詞版本有助於標準化可重複使用的提示詞，而自訂向量搜尋 Lambda 雖可運作，但這些方法要不是缺少受管檢索機制，就是會大幅增加自訂編排的開發工作。更多資訊請參閱 Amazon Bedrock Knowledge Bases 概觀 [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html] 與從知識庫檢索 [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html]。",
    "ai_summary": {
      "key_points": "本題考點為 Amazon Bedrock AgentCore 與 Knowledge Bases 的整合應用。核心需求是讓 AI 助理具備自主決策能力——在「RAG 文件檢索」、「條件式呼叫 Lambda 工具」與「追問缺少參數」之間自動編排，且要求最少自訂編排程式碼。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "RetrieveAndGenerate API 專為直接執行 RAG 問答而設計，不具備代理人的條件式工具決策與缺漏參數追問能力；每次都強制呼叫 Lambda 也會觸發錯誤動作。"
        },
        {
          "letter": "B",
          "purpose": "Amazon Bedrock AgentCore 搭配 AgentCore Gateway 可受管地將 Lambda 公開為具結構描述的工具，並整合 Knowledge Base 執行 RAG，由模型自主編排檢索、呼叫與追問（正確）。"
        },
        {
          "letter": "C",
          "purpose": "以自訂 Lambda 查詢向量庫並手動組裝提示詞屬於自行實作 RAG 與路由邏輯，開發與維護成本高，違反「最少自訂編排程式碼」的限制。"
        },
        {
          "letter": "D",
          "purpose": "Amazon Bedrock Prompt Management 用於版本化管理與重複使用提示詞範本，無法作為大量文件的檢索管線，也不提供工具編排能力。"
        }
      ]
    }
  },
  {
    "id": 4,
    "domain": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A municipal tax office's automation team uses Amazon Bedrock Knowledge Bases for a RAG assistant that answers employee questions about current tax filing rules. The source S3 bucket also contains old draft procedures, scanned payment receipts, and legacy training slide decks. The assistant sometimes retrieves unrelated passages, and the team wants to reduce embedding and vector store costs without reducing answer coverage for the current rules.\n\nWhich solution will meet these requirements with the LEAST operational overhead?",
    "question_zh": "某市政府稅務局的自動化團隊使用 Amazon Bedrock Knowledge Bases 建置 RAG 助理，以回答員工關於現行報稅規定的問題。來源 S3 儲存貯體中還包含舊版草稿程序、掃描的繳款收據以及過時的訓練投影片。該助理有時會檢索到不相關的段落，團隊希望在不降低現行規定回答覆蓋率的情況下，降低嵌入（embedding）與向量儲存庫成本。\n\n哪個解決方案能以最少的維運負擔滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Increase the retrieved result count for each query and retain the full document source.",
        "text_zh": "增加每次查詢的檢索結果數量，並保留完整的文件來源。",
        "is_correct": false,
        "feedback": "Increasing the number of retrieved results can add more context, but it can also return more irrelevant passages from unrelated documents. This option does not reduce embedding or vector store costs because the unnecessary content remains indexed.",
        "feedback_zh": "增加檢索結果數量雖然可以提供更多上下文，但同時也可能回傳更多來自無關文件的不相關段落。由於不必要的內容仍保留在索引中，此選項並不會降低嵌入或向量儲存庫的成本。"
      },
      {
        "letter": "B",
        "text": "Use a larger foundation model for generation and keep the full vector index in place.",
        "text_zh": "在生成階段改用較大的基礎模型，並維持現有的完整向量索引不變。",
        "is_correct": false,
        "feedback": "A larger foundation model might improve generation quality in some cases, but it does not fix irrelevant retrieval from the vector index. This option can increase inference cost and leaves the existing embedding and vector store footprint unchanged.",
        "feedback_zh": "較大的基礎模型在某些情況下可能提升生成品質，但無法解決向量索引檢索到無關內容的問題。此選項可能提高推論成本，且既有的嵌入與向量儲存庫佔用空間仍毫無減少。"
      },
      {
        "letter": "C",
        "text": "Generate fresh embeddings for all source documents at query time before answering.",
        "text_zh": "在每次查詢回答前，即時為所有來源文件重新產生新的嵌入向量。",
        "is_correct": false,
        "feedback": "Generating embeddings for the full document set on every query is an inefficient pattern for a knowledge base workload. Knowledge bases are designed to ingest, chunk, embed, and index documents ahead of retrieval, then synchronize the index when source content changes.",
        "feedback_zh": "在每次查詢時對整批文件產生嵌入向量，對知識庫工作負載而言是極沒效率的反模式。知識庫的設計是在檢索前預先擷取、分塊、嵌入並建立索引，僅在來源內容變更時才同步索引。"
      },
      {
        "letter": "D",
        "text": "Limit the knowledge base data source to current rule documents and resynchronize the index.",
        "text_zh": "將知識庫的資料來源限縮為現行規定文件，並重新同步（resynchronize）索引。",
        "is_correct": true,
        "feedback": "This option keeps the vector index focused on the content that the assistant actually needs for retrieval. Reducing unrelated indexed content can lower embedding and vector store usage while improving the relevance of retrieved passages.",
        "feedback_zh": "此選項能讓向量索引專注於助理真正需要檢索的內容。減少不相關的索引內容不僅能降低嵌入與向量儲存庫用量，還能提升檢索段落的相關性。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "In a RAG workload, an Amazon Bedrock knowledge base retrieves relevant chunks from an indexed document collection before the foundation model generates an answer. The vector store is most useful when it contains content that matches the application's retrieval purpose, because unrelated documents increase storage, indexing, query, and context costs while making semantic search less precise.\n\nThe practical optimization is to index only the content that retrieval actually needs. After narrowing the data source to the current rule documents, the team should synchronize the knowledge base so the ingestion process parses, chunks, embeds, and indexes the intended corpus. See Build a knowledge base in Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build.html] and Sync to ingest your data sources into your Amazon Bedrock knowledge base [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html].\n\nIncreasing the number of retrieved results treats the symptom by adding more context, but it can also increase token usage and bring in more irrelevant passages. Choosing a larger foundation model does not correct the retrieval index, and re-embedding all documents for every user query is an avoidable cost anti-pattern compared with maintaining an indexed knowledge base.",
    "explanation_zh": "在 RAG 工作負載中，Amazon Bedrock 知識庫會在基礎模型生成答案之前，先從已建立索引的文件集合中檢索相關區塊（chunks）。唯有當向量儲存庫僅包含符合應用程式檢索目的的內容時才能發揮最大效益，因為無關文件會增加儲存、索引、查詢與上下文成本，同時降低語意搜尋的精準度。\n\n最務實的最佳化做法是僅針對檢索真正需要的內容建立索引。將資料來源限縮為現行規定文件後，團隊應同步知識庫，讓擷取程序針對目標語料庫重新解析、分塊、嵌入與建立索引。請參閱在 Amazon Bedrock 中建置知識庫 [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build.html] 與將資料來源同步擷取至 Amazon Bedrock 知識庫 [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html]。\n\n增加檢索結果數量只是治標，不僅會增加 Token 用量，還可能引入更多雜訊。選擇更大的基礎模型無法修正檢索索引本身的問題；而在每次使用者查詢時重新嵌入所有文件，相較於維護已建索引的知識庫，更是應避免的高成本反模式。",
    "ai_summary": {
      "key_points": "本題考點為 Amazon Bedrock Knowledge Bases 的資料來源治理與成本／精準度最佳化。核心問題在於來源 S3 混入大量過時與無關文件，導致 RAG 檢索雜訊增加並浪費嵌入與向量儲存庫費用，需以最低維運負擔解決。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "調高 top-k 檢索數量會拉進更多不相關區塊與推論 Token 成本，且未移除多餘文件，無法降低向量庫與嵌入開銷。"
        },
        {
          "letter": "B",
          "purpose": "升級為更大的基礎模型會提高推論成本，卻無法解決上游索引汙染與向量儲存費用過高的根本問題。"
        },
        {
          "letter": "C",
          "purpose": "查詢時即時對全部文件重新計算 embeddings 會導致極高的延遲與嵌入費用，完全違背 RAG 預先建置向量索引的設計原則。"
        },
        {
          "letter": "D",
          "purpose": "將 Knowledge Base 資料來源範圍限縮至現行規定文件並執行同步（sync），可從源頭清除雜訊並同時降低嵌入與向量儲存庫成本，維運負擔最低（正確）。"
        }
      ]
    }
  },
  {
    "id": 5,
    "domain": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A pharmaceutical research platform team is deploying an agentic assistant on Amazon Bedrock. Researchers will ask the assistant to summarize cohort metadata and produce small derived tables. The assistant must decide when to call existing AWS Lambda functions, provide the required function inputs from the user request, and write short code snippets when calculations are needed. The team wants managed agentic infrastructure instead of building a custom tool router and code execution service.\n\nWhich solution will meet these requirements?",
    "question_zh": "一家製藥研究平台團隊正在 Amazon Bedrock 上部署代理式（agentic）助理。研究人員將請該助理彙整研究世代（cohort）的中繼資料並產生小型衍生表格。該助理必須自行決定何時呼叫現有的 AWS Lambda 函式、從使用者請求中提供所需的函式輸入參數，並在需要計算時撰寫簡短程式碼片段。團隊希望使用受管的代理式基礎架構，而不是自行建置自訂工具路由器與程式碼執行服務。\n\n哪個解決方案能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Configure Amazon Bedrock AgentCore Gateway for the Lambda tools, and enable the AgentCore Code Interpreter tool.",
        "text_zh": "為 Lambda 工具設定 Amazon Bedrock AgentCore Gateway，並啟用 AgentCore Code Interpreter 工具。",
        "is_correct": true,
        "feedback": "This is correct because AgentCore Gateway exposes tools to agents and lets you define the parameters that a tool expects. AgentCore also provides a built-in Code Interpreter tool for agent workflows that need generated code for calculations or charts.",
        "feedback_zh": "此選項正確，因為 AgentCore Gateway 可向代理人公開工具，並讓您定義工具所需的參數。AgentCore 也內建 Code Interpreter 工具，專門支援需要生成並執行程式碼以進行計算或繪製圖表的代理人工作流程。"
      },
      {
        "letter": "B",
        "text": "Deploy a SageMaker multi-container endpoint for the Lambda tools, and run generated code in the endpoint container.",
        "text_zh": "為 Lambda 工具部署 SageMaker 多容器端點（multi-container endpoint），並在端點容器中執行生成的程式碼。",
        "is_correct": false,
        "feedback": "A SageMaker multi-container endpoint is intended for hosting inference containers, not for giving an agent structured access to external tools. Running generated code inside an inference container is unnecessary custom infrastructure for this agentic use case.",
        "feedback_zh": "SageMaker 多容器端點是用於託管模型推論容器，並非用來提供代理人對外部工具的結構化存取。在推論容器中執行生成的程式碼對本代理式應用而言是不必要的自訂基礎架構。"
      },
      {
        "letter": "C",
        "text": "Configure Amazon Bedrock Knowledge Bases for the Lambda tools, and run generated code in SageMaker notebooks.",
        "text_zh": "為 Lambda 工具設定 Amazon Bedrock Knowledge Bases，並在 SageMaker notebooks 中執行生成的程式碼。",
        "is_correct": false,
        "feedback": "Knowledge Bases are used for retrieval-augmented generation from indexed data sources, not for exposing Lambda functions as callable tools. SageMaker notebooks can run code for development, but they do not provide a managed tool gateway for an agentic workflow.",
        "feedback_zh": "Knowledge Bases 用於從已建索引的資料來源執行檢索增強生成（RAG），而非將 Lambda 函式公開為可呼叫的工具。SageMaker notebooks 可供開發時期執行程式碼，但不提供代理式工作流程所需的受管工具閘道。"
      },
      {
        "letter": "D",
        "text": "Store tool instructions in Amazon Bedrock Prompt Management, and call the Lambda tools from the client application.",
        "text_zh": "將工具指示儲存在 Amazon Bedrock Prompt Management 中，並由用戶端應用程式呼叫 Lambda 工具。",
        "is_correct": false,
        "feedback": "Prompt Management can version and reuse prompts, but it does not by itself expose tools to an agent through a managed gateway. Calling Lambda functions from the client application shifts tool routing logic into custom application code.",
        "feedback_zh": "Prompt Management 可以版本化並重複使用提示詞，但本身不會透過受管閘道向代理人公開工具。由用戶端應用程式呼叫 Lambda 函式會將工具路由邏輯轉移到自訂應用程式碼中。"
      }
    ],
    "correct_answers": [
      "A"
    ],
    "explanation": "Agentic workflow infrastructure separates the model's reasoning loop from the external capabilities that the agent can use. In Amazon Bedrock AgentCore, Gateway is the managed component that exposes tools to agents, including Lambda functions and API-based targets, with tool descriptions and input schemas that help the model decide when and how to call them. The Code Interpreter capability addresses the separate need to let an agent generate and execute short code for calculations or chart-like outputs without the team building its own execution service.\n\nKnowledge Bases solve a different problem: they add retrieval context from indexed documents for RAG. Prompt Management is useful for reusable and versioned prompts, but prompts alone do not provide a managed tool invocation layer. SageMaker endpoints are appropriate for model inference hosting, but using an endpoint container as an ad hoc tool router or generated-code environment is an operational anti-pattern for this requirement because it recreates capabilities that the agentic infrastructure already provides.\n\nFor more information, see the Amazon Bedrock AgentCore overview in the Amazon Bedrock AgentCore Developer Guide [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html] and the Gateway concepts in Gateway core concepts [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-core-concepts.html].",
    "explanation_zh": "代理式工作流程的基礎架構將模型的推理迴圈與代理人可使用的外部能力分離開來。在 Amazon Bedrock AgentCore 中，Gateway 是用來向代理人公開工具（包含 Lambda 函式與 API 目標）的受管元件，透過工具描述與輸入結構描述協助模型決定何時以及如何呼叫它們。Code Interpreter 功能則滿足另一項需求：讓代理人能夠生成並執行簡短程式碼以完成計算或表格／圖表輸出，無須團隊自行建置程式碼執行服務。\n\nKnowledge Bases 解決的是不同問題——從已建索引的文件中提供 RAG 檢索上下文。Prompt Management 適合管理可重複使用與版本化的提示詞，但單靠提示詞並無法提供受管的工具呼叫層。SageMaker 端點適用於模型推論託管，將端點容器拿來當作臨時工具路由器或生成程式碼的執行環境屬於維運反模式，因為它重複造輪子、重建了代理式基礎架構已內建的能力。\n\n更多資訊請參閱《Amazon Bedrock AgentCore 開發人員指南》中的 Amazon Bedrock AgentCore 概觀 [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html] 與 Gateway 核心概念 [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-core-concepts.html]。",
    "ai_summary": {
      "key_points": "本題考點為 Amazon Bedrock AgentCore 的受管工具閘道（Gateway）與內建程式碼解譯器（Code Interpreter）。核心需求為讓 AI 代理人自主呼叫現有 Lambda 函式並安全執行動態計算程式碼，且避免自建路由器與沙箱執行環境。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "AgentCore Gateway 負責受管公開 Lambda 工具與參數定義，AgentCore Code Interpreter 負責安全執行計算與資料處理程式碼，完全符合受管代理式架構需求（正確）。"
        },
        {
          "letter": "B",
          "purpose": "SageMaker multi-container endpoint 用於託管多個 ML 推論容器，並不提供代理人工具路由，在其中執行 LLM 生成程式碼更是高風險且多餘的自建架構。"
        },
        {
          "letter": "C",
          "purpose": "Bedrock Knowledge Bases 用於 RAG 文件檢索而非呼叫 Lambda；SageMaker notebooks 是互動式開發環境，不適合當作生產級代理人的受管程式碼執行服務。"
        },
        {
          "letter": "D",
          "purpose": "Bedrock Prompt Management 僅負責提示詞版本控制，無法提供工具閘道；改由用戶端呼叫 Lambda 等同自行撰寫路由程式碼，違反題目需求。"
        }
      ]
    }
  },
  {
    "id": 6,
    "domain": "Domain 2: ML Model and Foundation Model (FM) Development",
    "type": "multi-select",
    "select_count": 2,
    "question": "An online education provider's ML team trains a neural network in Amazon SageMaker AI to score short-answer responses. The team is tuning model architecture and hyperparameters. Some candidate runs may memorize training examples, while other candidate runs may fail to learn enough signal from the data. The team wants to compare candidates and catch generalization problems before deployment, without adopting services in maintenance mode.\n\nWhich actions should the team take? (Select TWO)",
    "question_zh": "一家線上教育業者的 ML 團隊在 Amazon SageMaker AI 中訓練一個神經網路，用於為簡答題評分。團隊正在調整模型架構與超參數。部分候選訓練可能會死背訓練範例（過度擬合），而其他候選訓練則可能無法從資料中學到足夠的訊號（擬合不足）。團隊希望在部署前比較候選模型並及早發現泛化問題，同時不採用已進入維護模式（maintenance mode）的服務。\n\n該團隊應該採取哪兩項行動？（選兩項）",
    "options": [
      {
        "letter": "A",
        "text": "Use CloudWatch CPU, GPU, memory, and disk metrics alone to select the candidate with the lowest compute utilization.",
        "text_zh": "僅使用 CloudWatch 的 CPU、GPU、記憶體與磁碟指標來挑選運算使用率最低的候選模型。",
        "is_correct": false,
        "feedback": "This action is incorrect because CloudWatch infrastructure metrics help identify resource bottlenecks, throttling, and anomalous system behavior. These metrics do not measure whether the model is memorizing the training set or failing to learn the task.",
        "feedback_zh": "此操作不正確，因為 CloudWatch 基礎架構指標是用來識別資源瓶頸、限流與異常系統行為。這些指標無法衡量模型是否過度擬合訓練集，或是否未能學會任務。"
      },
      {
        "letter": "B",
        "text": "Use TensorBoard on SageMaker AI to inspect training and validation curves during candidate training runs.",
        "text_zh": "在 SageMaker AI 上使用 TensorBoard 檢視候選訓練過程中的訓練與驗證曲線。",
        "is_correct": true,
        "feedback": "This action is correct because TensorBoard is useful for visualizing training and validation curves and deeper training behavior. These curves help reveal patterns that suggest overfitting or underfitting before a model is promoted.",
        "feedback_zh": "此操作正確，因為 TensorBoard 非常適合將訓練與驗證曲線以及更深層的訓練行為視覺化。這些曲線有助於在模型升級部署前，找出顯示過度擬合或擬合不足的模式。"
      },
      {
        "letter": "C",
        "text": "Adopt SageMaker Debugger tensor rules for new jobs as the main mechanism to approve model promotion.",
        "text_zh": "為新作業採用 SageMaker Debugger 張量規則（tensor rules），作為核准模型升級部署的主要機制。",
        "is_correct": false,
        "feedback": "This action is incorrect because SageMaker Debugger is in maintenance mode and should not be the go-forward choice for new monitoring workflows. Current practice is to use tools such as MLflow, TensorBoard, and CloudWatch for experiment tracking, model internals, and infrastructure metrics.",
        "feedback_zh": "此操作不正確，因為 SageMaker Debugger 已進入維護模式，不應作為新監控工作流程的長期選擇。目前建議的做法是使用 MLflow、TensorBoard 與 CloudWatch 等工具，分別處理實驗追蹤、模型內部狀態與基礎架構指標。"
      },
      {
        "letter": "D",
        "text": "Log training and validation losses, hyperparameters, and artifacts in SageMaker AI with MLflow for run comparison.",
        "text_zh": "在 SageMaker AI 中使用 MLflow 記錄訓練與驗證損失（losses）、超參數與成品，以進行跨次執行的比較。",
        "is_correct": true,
        "feedback": "This action is correct because MLflow can track scalar metrics, parameters, hyperparameters, artifacts, and model lineage across training runs. Comparing these records helps the team identify which candidate generalizes better instead of relying on a single training metric.",
        "feedback_zh": "此操作正確，因為 MLflow 可跨訓練執行追蹤純量指標、參數、超參數、成品與模型血統（lineage）。比較這些記錄有助於團隊辨識哪個候選模型具有較佳的泛化能力，而非僅依賴單一訓練指標。"
      },
      {
        "letter": "E",
        "text": "Promote the candidate run with the lowest final training loss after completing the maximum configured epochs.",
        "text_zh": "在完成最大設定紀元數（epochs）後，直接升級部署最終訓練損失最低的候選模型。",
        "is_correct": false,
        "feedback": "This action is incorrect because low training loss alone can indicate that the model fit the training examples too closely. The team must evaluate validation behavior and other generalization metrics before deciding that a candidate model is better.",
        "feedback_zh": "此操作不正確，因為光看訓練損失低可能代表模型過度貼合訓練範例（過度擬合）。團隊必須評估驗證集表現與其他泛化指標，才能判斷候選模型是否更佳。"
      }
    ],
    "correct_answers": [
      "B",
      "D"
    ],
    "explanation": "Preventing overfitting and underfitting requires looking beyond the final training loss. A model that memorizes training examples can show excellent training performance while validation performance worsens, and a model that lacks capacity or is over-regularized can perform poorly on both training and validation data.\n\nMLflow in SageMaker AI helps preserve the context of each experiment, including losses, hyperparameters, parameters, artifacts, and lineage. That record makes it practical to compare candidate runs side by side and choose a model version based on reproducible evidence rather than intuition.\n\nTensorBoard complements MLflow by making training dynamics visible. Training and validation curves help engineers see when a run is converging, diverging, memorizing, or failing to learn enough signal, which supports earlier adjustment before deployment.\n\nCloudWatch is still useful, but for a different layer of the problem: CPU, GPU, memory, disk, latency, and error metrics describe infrastructure behavior, not model generalization. Choosing the lowest training loss or adopting maintenance-mode tooling as the primary new workflow misses the validation-based mental model described in the SageMaker AI guidance on using training and validation curves [https://docs.aws.amazon.com/sagemaker/latest/dg/train-valid-curve.html].",
    "explanation_zh": "要預防過度擬合（overfitting）與擬合不足（underfitting），不能只看最終的訓練損失。死背訓練範例的模型在訓練集上可能表現極佳，但在驗證集上表現惡化；而容量不足或過度正規化的模型則在訓練與驗證資料上都會表現不佳。\n\nSageMaker AI 中的 MLflow 有助於保存每次實驗的完整脈絡，包括損失值、超參數、參數、成品與血統資訊。這讓團隊能並排比較候選執行，依據可重現的證據而非直覺來挑選模型版本。\n\nTensorBoard 則與 MLflow 互補，將訓練動態視覺化。透過訓練與驗證曲線，工程師能清楚觀察模型何時收斂、發散、過度記憶或學習訊號不足，進而在部署前及早調整。\n\nCloudWatch 依然重要，但屬於不同層面的問題：CPU、GPU、記憶體、磁碟、延遲與錯誤指標描述的是基礎架構行為，而非模型泛化能力。只挑訓練損失最低的模型，或採用已進入維護模式的工具作為主要新流程，都不符合 SageMaker AI 關於使用訓練與驗證曲線指南 [https://docs.aws.amazon.com/sagemaker/latest/dg/train-valid-curve.html] 中強調的驗證導向思維。",
    "ai_summary": {
      "key_points": "本題考點為 Amazon SageMaker AI 中現代化的實驗追蹤與訓練監控工具選擇，以及過度擬合／擬合不足的診斷方式。關鍵限制是必須比較候選模型泛化能力，且「不可採用維護模式（maintenance mode）的服務」（如 SageMaker Debugger）。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "CloudWatch 系統指標（CPU/GPU/記憶體）用於監控硬體資源與瓶頸，無法反映模型的泛化能力、過度擬合或擬合不足。"
        },
        {
          "letter": "B",
          "purpose": "SageMaker AI 整合的 TensorBoard 可即時視覺化訓練與驗證曲線，是辨識 overfitting 與 underfitting 的核心工具（正確）。"
        },
        {
          "letter": "C",
          "purpose": "SageMaker Debugger 雖曾用於檢查張量規則，但目前處於維護模式（maintenance mode），不符合題目對新工作流程的限制。"
        },
        {
          "letter": "D",
          "purpose": "SageMaker AI 的受管 MLflow 用於集中記錄與比較多次實驗的訓練／驗證指標、超參數、模型成品與血統（lineage），方便挑選泛化最佳的模型（正確）。"
        },
        {
          "letter": "E",
          "purpose": "僅依最終 training loss 最低來挑選模型容易誤選嚴重過度擬合的候選模型，忽略了驗證集上的泛化表現。"
        }
      ]
    }
  },
  {
    "id": 7,
    "domain": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A sports analytics firm's ML platform team must score millions of historical player-event records that are stored in Amazon S3. The scoring job runs once after each game day, and downstream analysts need the prediction files in Amazon S3 before the next morning. No application needs interactive predictions, and the team wants to avoid paying for an inference endpoint when no scoring job is running.\n\nWhich inference strategy will meet these requirements MOST cost-effectively?",
    "question_zh": "一家運動分析公司的 ML 平台團隊必須對儲存在 Amazon S3 中的數百萬筆歷史球員事件記錄進行評分。該評分作業會在每個比賽日結束後執行一次，下游分析師需要在隔天早上之前取得位於 Amazon S3 的預測結果檔案。沒有任何應用程式需要互動式預測，且團隊希望在沒有執行評分作業時，避免為推論端點付費。\n\n哪種推論策略能以最具成本效益的方式滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Deploy an Amazon SageMaker AI real-time endpoint for the S3 records.",
        "text_zh": "為 S3 記錄部署 Amazon SageMaker AI 即時端點（real-time endpoint）。",
        "is_correct": false,
        "feedback": "A real-time endpoint is appropriate when applications need low-latency interactive predictions. Keeping an endpoint available for a once-daily offline job adds unnecessary cost when no requests are being served.",
        "feedback_zh": "即時端點適合需要低延遲互動式預測的應用程式。針對每日僅執行一次的離線作業而持續維持端點運作，會在沒有請求時產生不必要的費用。"
      },
      {
        "letter": "B",
        "text": "Run an Amazon SageMaker AI batch transform job for the S3 records.",
        "text_zh": "為 S3 記錄執行 Amazon SageMaker AI 批次轉換作業（batch transform job）。",
        "is_correct": true,
        "feedback": "This option is correct because batch transform is designed for offline inference on datasets, such as files stored in Amazon S3. It does not require a persistent inference endpoint, which fits a scheduled scoring workload that has no interactive latency requirement.",
        "feedback_zh": "此選項正確，因為批次轉換專為對資料集（例如儲存在 Amazon S3 中的檔案）執行離線推論而設計。它不需要常駐的推論端點，非常適合沒有互動式延遲需求的排程評分工作負載。"
      },
      {
        "letter": "C",
        "text": "Deploy an Amazon SageMaker AI asynchronous endpoint for the S3 records.",
        "text_zh": "為 S3 記錄部署 Amazon SageMaker AI 非同步端點（asynchronous endpoint）。",
        "is_correct": false,
        "feedback": "Asynchronous inference is suitable for queued requests that take longer to process or have larger payloads than typical real-time requests. The scenario describes a recurring bulk scoring job with results written to Amazon S3, so batch transform better matches the workload pattern.",
        "feedback_zh": "非同步推論適合處理時間較長或承載資料（payload）比一般即時請求更大的佇列式請求。本情境描述的是定期大量資料集評分並將結果寫回 Amazon S3，因此批次轉換更符合此工作負載模式。"
      },
      {
        "letter": "D",
        "text": "Deploy an Amazon SageMaker AI serverless endpoint for the S3 records.",
        "text_zh": "為 S3 記錄部署 Amazon SageMaker AI 無伺服器端點（serverless endpoint）。",
        "is_correct": false,
        "feedback": "Serverless inference can be useful for workloads with idle periods and uneven traffic that can tolerate cold starts. However, the workload is a large scheduled dataset scoring job, so an offline batch strategy is a better fit than invoking an endpoint for many records.",
        "feedback_zh": "無伺服器推論適合具有閒置時段、流量不均且可容忍冷啟動的端點工作負載。然而本工作負載是大型排程資料集評分作業，採用離線批次策略比逐筆呼叫端點更合適。"
      }
    ],
    "correct_answers": [
      "B"
    ],
    "explanation": "For inference strategy selection, start with the workload shape. Real-time inference is for interactive applications that need low latency, while batch transform is for offline scoring of datasets when predictions can be produced as files rather than returned immediately to a caller.\n\nIn this scenario, the records already reside in Amazon S3, the job runs on a schedule, and there is no requirement to serve live requests. A SageMaker AI batch transform job can process the dataset and write predictions back to Amazon S3 without keeping an endpoint running between jobs.\n\nServerless inference and asynchronous inference both reduce some operational burden compared with managing fixed endpoint capacity, but they still represent endpoint-based invocation patterns. They are useful for different serving needs: serverless for intermittent endpoint traffic, and asynchronous inference for queued request processing when immediate responses are not required.\n\nSee the SageMaker AI guidance on deployment options for inference [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html] and the documentation for batch transform [https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html].",
    "explanation_zh": "選擇推論策略時，應先從工作負載型態出發。即時推論（Real-time inference）適用於需要低延遲的互動式應用程式；而批次轉換（Batch transform）則適用於不需要立即回傳給呼叫端、可直接產出預測檔案的離線資料集評分。\n\n在本情境中，記錄已存放在 Amazon S3、作業採排程執行，且沒有即時請求服務需求。Amazon SageMaker AI 批次轉換作業可直接處理整個資料集並將預測結果寫回 Amazon S3，且在作業之間無須維持任何常駐端點。\n\n無伺服器推論與非同步推論雖然相較固定容量端點降低了部分維運負擔，但兩者本質上仍屬於端點呼叫模式，各自適用於不同場景：無伺服器適合間歇性的端點流量，非同步推論則適合不需立即回應的佇列式請求處理。\n\n請參閱 SageMaker AI 推論部署選項指南 [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html] 與批次轉換文件 [https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html]。",
    "ai_summary": {
      "key_points": "本題考點為 Amazon SageMaker AI 四種推論部署選項的選型比較。核心情境特徵：S3 數百萬筆離線資料、每日賽後定時批次執行一次、輸出寫回 S3、無即時互動需求、不執行時不付費。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "SageMaker real-time endpoint 專為持續性低延遲線上請求設計，會 24/7 運行計費，不適合每日僅跑一次的離線批次評分。"
        },
        {
          "letter": "B",
          "purpose": "SageMaker batch transform 專為 S3 離線大型資料集批次推論設計，作業結束即釋放運算資源且直接輸出至 S3，最具成本效益（正確）。"
        },
        {
          "letter": "C",
          "purpose": "SageMaker asynchronous endpoint 適用於單筆 payload 大（最高 1 GB）或處理時間長（最高 1 小時）的佇列式 API 請求，雖可縮減至 0，但仍屬端點呼叫模式而非最佳批次資料集方案。"
        },
        {
          "letter": "D",
          "purpose": "SageMaker serverless endpoint 適用於間歇性、難以預測的小型 API 流量，並不適合用來對數百萬筆 S3 記錄逐一發送推論請求。"
        }
      ]
    }
  },
  {
    "id": 8,
    "domain": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A legal publisher's research platform team runs a RAG assistant by using Amazon Bedrock Knowledge Bases. The source repository receives a controlled publishing batch each night that can write hundreds of files over several hours. Attorneys use the assistant during business hours and need low-latency responses from a stable retrieval index. The team wants the index to include the latest batch by the next morning without starting redundant refresh work for each file write.\n\nWhich orchestration approach will meet these requirements?",
    "question_zh": "一家法律出版商的研究平台團隊使用 Amazon Bedrock Knowledge Bases 執行 RAG 助理。來源儲存庫每天晚上會接收一次受控的發布批次，該批次會在數小時內寫入數百個檔案。律師會在營業時間使用該助理，並需要來自穩定檢索索引的低延遲回應。團隊希望索引在隔天早上包含最新批次內容，同時避免每次寫入單一檔案就啟動多餘的重新整理作業。\n\n哪種編排方式能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Schedule one knowledge base refresh after the nightly publish job and keep query handling separate from refresh orchestration.",
        "text_zh": "在夜間發布作業完成後排程執行一次知識庫重新整理，並將查詢處理與重新整理編排分離。",
        "is_correct": true,
        "feedback": "This approach matches the update pattern because the source changes arrive as a predictable batch. Running one refresh after the batch completes avoids unnecessary refresh attempts during publishing and keeps inference requests from waiting on ingestion work.",
        "feedback_zh": "此方式與更新模式相符，因為來源變更是以可預測的批次形式到達。在批次完成後僅執行一次重新整理，可避免發布期間產生不必要的重新整理嘗試，並防止推論請求等待資料擷取完成。"
      },
      {
        "letter": "B",
        "text": "Trigger a knowledge base refresh for every source file write event and allow the nightly batch to create many refresh requests at once.",
        "text_zh": "針對每一個來源檔案寫入事件都觸發知識庫重新整理，並允許夜間批次同時建立大量重新整理請求。",
        "is_correct": false,
        "feedback": "This approach reacts to partial batch activity instead of the completed publishing cycle. It can create redundant refresh attempts while the repository is still changing, which does not provide a stable index during the batch.",
        "feedback_zh": "此方式是對尚未完成的部分批次活動做出反應，而非等待完整發布週期結束。這會在儲存庫仍在變動期間造成多餘的重新整理請求，無法在批次期間維持穩定的索引。"
      },
      {
        "letter": "C",
        "text": "Start a knowledge base refresh inside each attorney query request and delay every generated answer until the refresh finishes successfully.",
        "text_zh": "在每次律師查詢請求內啟動知識庫重新整理，並延遲所有生成答案直到重新整理成功完成。",
        "is_correct": false,
        "feedback": "This approach couples ingestion with interactive inference, which can increase latency for users. It also repeats refresh work even when many users ask questions against the same unchanged batch.",
        "feedback_zh": "此方式將資料擷取與互動式推論緊密耦合，會大幅增加使用者的等待延遲。此外，即使多位使用者針對同一個未變動的批次發問，也會不斷重複執行重新整理作業。"
      },
      {
        "letter": "D",
        "text": "Update the Bedrock prompt template after the nightly batch and leave the knowledge base refresh cycle outside the pipeline.",
        "text_zh": "在夜間批次結束後更新 Bedrock 提示詞範本，並將知識庫重新整理週期排除在管線之外。",
        "is_correct": false,
        "feedback": "Prompt changes can alter instructions or formatting, but they do not update the retrieval index. The knowledge base still needs an ingestion or synchronization step before newly added, modified, or deleted content can be reflected in retrieval.",
        "feedback_zh": "變更提示詞可以修改指令或輸出格式，但並不會更新檢索索引。知識庫仍必須經過擷取或同步步驟，才能讓新增、修改或刪除的內容反映在檢索結果中。"
      }
    ],
    "correct_answers": [
      "A"
    ],
    "explanation": "For a RAG system, the retrieval index is a separate operational artifact from the prompt and application code. Amazon Bedrock Knowledge Bases ingests source documents, chunks them, creates embeddings, and updates the backing vector store so retrieval can return current context for the model.\n\nWhen changes arrive as a predictable batch, a scheduled refresh after the publishing job is usually the right orchestration pattern. It avoids an anti-pattern where every file write or every user request initiates ingestion, which can waste capacity and introduce inconsistent behavior while the source repository is still being updated.\n\nThe important design tradeoff is to decouple index maintenance from interactive inference. Attorneys can continue to use a stable retrieval index during business hours, while the pipeline refreshes the knowledge base outside the request path and makes the new content available after the nightly batch has been processed.\n\nAmazon Bedrock provides APIs for knowledge base ingestion jobs, including StartIngestionJob, which can be invoked by an external scheduler or workflow when the source update process is ready. See the official AWS documentation for StartIngestionJob [https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_StartIngestionJob.html].",
    "explanation_zh": "在 RAG 系統中，檢索索引是獨立於提示詞與應用程式碼之外的維運成品。Amazon Bedrock Knowledge Bases 會擷取來源文件、進行分塊、建立嵌入向量，並更新背後的向量儲存庫，讓檢索能為模型回傳最新的上下文。\n\n當資料變更是以可預測的批次形式到達時，在發布作業完成後排程執行一次重新整理，通常是最適當的編排模式。這能避免每次檔案寫入或每次使用者查詢都觸發擷取的反模式，以免在來源儲存庫尚未更新完畢時浪費運算資源並造成不一致的行為。\n\n這裡關鍵的設計權衡在於「將索引維護與互動式推論解耦」。律師在營業時間可持續使用穩定的檢索索引獲得低延遲回應，而管線則在請求路徑之外完成知識庫重新整理，讓夜間批次的新內容於隔日生效。\n\nAmazon Bedrock 提供知識庫擷取作業 API（包含 StartIngestionJob），可由外部排程器或工作流程在來源更新就緒時呼叫。請參閱官方 AWS 文件 StartIngestionJob [https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_StartIngestionJob.html]。",
    "ai_summary": {
      "key_points": "本題考點為 Amazon Bedrock Knowledge Bases 的資料同步（ingestion）編排模式。核心需求是配合「每晚數小時批次發布數百檔案」的更新節奏，在隔日早上提供最新且穩定的索引，同時保持低延遲查詢並避免重複同步。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "於夜間批次發布完成後排程呼叫一次同步（如 StartIngestionJob），並與線上查詢路徑完全解耦，兼顧索引穩定、低延遲與零冗餘同步（正確）。"
        },
        {
          "letter": "B",
          "purpose": "依每個檔案寫入事件觸發同步（事件驅動）適合零星即時更新，但面對數百個檔案的夜間批次會引發大量冗餘與衝突的同步作業。"
        },
        {
          "letter": "C",
          "purpose": "將同步嵌入每次使用者查詢請求中會嚴重拖慢互動延遲並反覆執行無謂的索引更新，屬於典型反模式。"
        },
        {
          "letter": "D",
          "purpose": "更新 Bedrock 提示詞範本僅影響模型指令格式，不會將新文件寫入向量儲存庫，無法讓知識庫檢索到新內容。"
        }
      ]
    }
  },
  {
    "id": 9,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A media post-production studio's ML team trains a computer vision model in Amazon SageMaker AI on millions of small image files. The training job currently reads from Amazon S3 by using the default input behavior. As the team increases the number of training instances, GPU utilization remains low because workers spend too much time waiting on random file reads. The training code expects filesystem paths, and the team can use a storage source that requires VPC access.\n\nWhich solution will best address the storage scalability bottleneck?",
    "question_zh": "一家媒體後製工作室的 ML 團隊在 Amazon SageMaker AI 中，使用數百萬個小型影像檔案訓練電腦視覺模型。目前訓練作業採用預設的輸入行為從 Amazon S3 讀取資料。當團隊增加訓練執行個體數量時，GPU 使用率依然偏低，因為工作節點花費過多時間等待隨機檔案讀取。訓練程式碼預期使用檔案系統路徑（filesystem paths），且團隊可以使用需要 VPC 存取的儲存來源。\n\n哪個解決方案最能解決此儲存擴充性瓶頸？",
    "options": [
      {
        "letter": "A",
        "text": "Stream the dataset by using Pipe mode from the existing S3 bucket.",
        "text_zh": "使用 Pipe mode 從現有的 S3 儲存貯體串流傳輸資料集。",
        "is_correct": false,
        "feedback": "Pipe mode streams data from Amazon S3 and can reduce local staging time for sequential access patterns. The workload requires random file reads through filesystem paths, so streaming from S3 does not match the access pattern as well.",
        "feedback_zh": "Pipe mode 會從 Amazon S3 串流讀取資料，並能針對循序存取模式減少本機暫存時間。但本工作負載需要透過檔案系統路徑進行隨機檔案讀取，因此從 S3 串流並不符合此存取模式。"
      },
      {
        "letter": "B",
        "text": "Increase the EBS volume size and continue using S3 File mode.",
        "text_zh": "加大 EBS 磁碟區容量並繼續使用 S3 File mode。",
        "is_correct": false,
        "feedback": "Increasing the attached volume can help when local training storage capacity is too small. The described problem is read throughput and random-access scaling across workers, not primarily a lack of local disk space.",
        "feedback_zh": "加大掛載的磁碟區適用於本機訓練儲存空間不足的情況。但本題描述的問題是跨工作節點的讀取輸送量與隨機存取擴充瓶頸，並非本機磁碟空間不足。"
      },
      {
        "letter": "C",
        "text": "Move the dataset to Amazon EFS as the SageMaker AI training data source.",
        "text_zh": "將資料集移至 Amazon EFS 作為 SageMaker AI 訓練資料來源。",
        "is_correct": false,
        "feedback": "Amazon EFS can be used with SageMaker AI training jobs when the data already resides in EFS and the job runs in a VPC. However, FSx for Lustre is the better fit for very high-throughput and high-IOPS ML training access patterns.",
        "feedback_zh": "當資料已存放於 EFS 且作業於 VPC 內執行時，SageMaker AI 訓練作業確實可以使用 Amazon EFS。然而，針對極高輸送量與高 IOPS 的 ML 訓練存取模式，FSx for Lustre 是更合適的選擇。"
      },
      {
        "letter": "D",
        "text": "Use Amazon FSx for Lustre as the SageMaker AI training data source.",
        "text_zh": "使用 Amazon FSx for Lustre 作為 SageMaker AI 訓練資料來源。",
        "is_correct": true,
        "feedback": "Amazon FSx for Lustre is suited for high-throughput, low-latency training workloads that need filesystem-style access. SageMaker AI can use FSx for Lustre as a training data source, and the VPC requirement aligns with the stated constraint.",
        "feedback_zh": "Amazon FSx for Lustre 專為需要檔案系統介面、高輸送量與低延遲的訓練工作負載而設計。SageMaker AI 支援將 FSx for Lustre 作為訓練資料來源，且 VPC 需求也與題目所述的條件相符。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "For large-scale training, the storage path can become the bottleneck even when compute capacity increases. Amazon FSx for Lustre is designed for high-performance file workloads and is commonly used when training jobs need low-latency, high-throughput access with filesystem semantics.\n\nThe default S3 File mode copies data from Amazon S3 to local storage before training, which can be inefficient for very large datasets or many small files. Increasing EBS capacity addresses a different failure mode, local disk exhaustion, but it does not fundamentally change the read pattern or provide a shared high-performance file system.\n\nAmazon EFS is useful for shared file access, but for throughput-heavy ML training workloads, FSx for Lustre is the more appropriate SageMaker AI storage choice. Pipe mode and Fast File mode can improve S3-based access for some workloads, but streaming is a poor match when the training code depends on random file access through paths. See the SageMaker AI guidance on choosing training data input modes and storage sources [https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data-best-practices.html] and training storage behavior [https://docs.aws.amazon.com/sagemaker/latest/dg/model-train-storage-tips-considerations.html].",
    "explanation_zh": "在大規模訓練中，即使增加運算資源，儲存路徑仍可能成為瓶頸。Amazon FSx for Lustre 專為高效能檔案工作負載而設計，當訓練作業需要具備檔案系統語意的低延遲、高輸送量存取時最常採用。\n\n預設的 S3 File mode 會在訓練前將資料從 Amazon S3 複製到本機儲存空間，對於超大型資料集或數百萬個小型檔案效率不佳。加大 EBS 容量解決的是本機磁碟空間耗盡的問題，並不會從根本上改變讀取模式，也無法提供共用的高效能檔案系統。\n\nAmazon EFS 適合一般的共用檔案存取，但在高輸送量導向的 ML 訓練工作負載中，FSx for Lustre 是更適合的 SageMaker AI 儲存選擇。Pipe mode 與 Fast File mode 雖能改善部分 S3 存取情境，但串流模式並不適合高度依賴檔案路徑隨機存取的訓練程式碼。請參閱 SageMaker AI 選擇訓練資料輸入模式與儲存來源指南 [https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data-best-practices.html] 與訓練儲存注意事項 [https://docs.aws.amazon.com/sagemaker/latest/dg/model-train-storage-tips-considerations.html]。",
    "ai_summary": {
      "key_points": "本題考點為 Amazon SageMaker AI 大規模分散式訓練的儲存效能最佳化。關鍵線索為「數百萬個小型影像檔」、「隨機檔案讀取導致 GPU 使用率低」、「程式碼需要檔案系統路徑（POSIX）」以及「可接受 VPC 存取」。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "S3 Pipe mode 透過 Linux 命名管線循序串流資料，適合循序讀取的大型資料集，不適合需要透過檔案路徑進行大量小檔隨機讀取的電腦視覺訓練。"
        },
        {
          "letter": "B",
          "purpose": "加大 EBS 磁碟區僅解決本機容量不足，仍受限於 S3 File mode 訓練前大量小檔下載與本機 I/O 擴充瓶頸。"
        },
        {
          "letter": "C",
          "purpose": "Amazon EFS 提供受管 NFS 共用檔案系統，適合一般共用資料存取，但在大量小檔隨機讀取、極高 IOPS 與高輸送量分散式訓練上遠不如 FSx for Lustre。"
        },
        {
          "letter": "D",
          "purpose": "Amazon FSx for Lustre 提供高效能、亞毫秒延遲的 POSIX 檔案系統，可直接與 S3 連動並以極高輸送量與 IOPS 餵給多台 GPU 節點，徹底解決 I/O 瓶頸（正確）。"
        }
      ]
    }
  },
  {
    "id": 10,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multi-select",
    "select_count": 2,
    "question": "An insurance claims analytics team stores monthly Parquet claim extracts in an Amazon S3 data lake. The team does not need to transform the files immediately, but must discover schema changes, keep table metadata available for Athena queries, and run repeatable checks for completeness and valid value ranges before ML jobs consume the data.\n\nWhich TWO actions should the team take?",
    "question_zh": "一家保險理賠分析團隊在 Amazon S3 資料湖中儲存每月的 Parquet 理賠匯出檔。該團隊不需要立即轉換這些檔案，但必須探索結構描述（schema）變更、維持可供 Athena 查詢的資料表中繼資料，並在 ML 作業使用資料之前，針對完整性（completeness）與有效值範圍執行可重複的檢查。\n\n該團隊應該採取哪兩項行動？",
    "options": [
      {
        "letter": "A",
        "text": "Configure an AWS Glue crawler to update the Glue Data Catalog table and partitions for the S3 prefix.",
        "text_zh": "設定 AWS Glue crawler，以更新該 S3 前置詞（prefix）對應的 Glue Data Catalog 資料表與分割區。",
        "is_correct": true,
        "feedback": "This action discovers schemas and updates table and partition metadata for data stored in Amazon S3. Athena can use the Glue Data Catalog as the metadata store, so this action supports queryable data discovery without moving the source files.",
        "feedback_zh": "此操作能自動探索結構描述，並更新儲存在 Amazon S3 中資料的資料表與分割區中繼資料。Athena 可將 Glue Data Catalog 作為中繼資料儲存庫，因此無須搬移來源檔案即可支援可查詢的資料探索。"
      },
      {
        "letter": "B",
        "text": "Store the claims files on HDFS in an Amazon EMR cluster, and validate them before terminating the cluster.",
        "text_zh": "將理賠檔案儲存在 Amazon EMR 叢集的 HDFS 上，並在終止叢集前進行驗證。",
        "is_correct": false,
        "feedback": "HDFS on Amazon EMR is useful for distributed processing and intermediate data, but the storage is tied to the lifecycle of the cluster. This action adds unnecessary cluster management and does not maintain Athena-accessible table metadata for the S3 data lake.",
        "feedback_zh": "Amazon EMR 上的 HDFS 適合用於分散式處理與暫存中繼資料，但其儲存生命週期與叢集綁定。此做法增加了不必要的叢集管理負擔，且無法為 S3 資料湖維護可供 Athena 存取的資料表中繼資料。"
      },
      {
        "letter": "C",
        "text": "Create an AWS Glue Data Quality ruleset for the catalog table, and run it after each delivery.",
        "text_zh": "為目錄資料表建立 AWS Glue Data Quality 規則集（ruleset），並在每次資料交付後執行。",
        "is_correct": true,
        "feedback": "This action applies reusable validation rules to the dataset that is represented in the Glue Data Catalog. Completeness and valid range checks are typical data quality gates before downstream analytics or ML training jobs use a newly delivered dataset.",
        "feedback_zh": "此操作可對 Glue Data Catalog 所代表的資料集套用可重複使用的驗證規則。完整性與有效範圍檢查正是下游分析或 ML 訓練作業使用新交付資料前典型的資料品質把關機制。"
      },
      {
        "letter": "D",
        "text": "Use Amazon Data Firehose to convert the files to Parquet, and treat failed delivery records as quality results.",
        "text_zh": "使用 Amazon Data Firehose 將檔案轉換為 Parquet，並將傳送失敗的記錄視為品質驗證結果。",
        "is_correct": false,
        "feedback": "Amazon Data Firehose is designed for managed delivery of streaming data to destinations such as Amazon S3, Amazon Redshift, and Amazon OpenSearch Service. It can perform format conversion and Lambda transformations, but failed delivery handling is not a substitute for validating existing batch datasets against quality rules.",
        "feedback_zh": "Amazon Data Firehose 專為將串流資料受管傳送至 Amazon S3、Amazon Redshift 與 Amazon OpenSearch Service 等目的地而設計。雖然它支援格式轉換與 Lambda 轉換，但失敗傳送處理並不能取代針對既有批次資料集的品質規則驗證。"
      },
      {
        "letter": "E",
        "text": "Create an Amazon QuickSight dataset from the S3 files, and rely on data preparation steps for validation.",
        "text_zh": "從 S3 檔案建立 Amazon QuickSight 資料集，並依賴資料準備步驟進行驗證。",
        "is_correct": false,
        "feedback": "QuickSight data preparation can perform limited changes such as renaming fields, changing data types, and adding calculated fields. It is not the best fit for maintaining shared data lake metadata and enforcing repeatable data quality rules before ML jobs run.",
        "feedback_zh": "QuickSight 資料準備僅能執行有限的變更，例如重新命名欄位、修改資料類型與新增計算欄位。它並不適合用於維護共用的資料湖中繼資料，也不適合在 ML 作業執行前強制執行可重複的資料品質規則。"
      }
    ],
    "correct_answers": [
      "A",
      "C"
    ],
    "explanation": "For data lake validation, separate the metadata discovery concern from the data quality concern. An AWS Glue crawler can discover the layout and schema of files in Amazon S3 and update the Glue Data Catalog, which gives Athena and other analytics tools a shared view of the dataset. AWS Glue Data Quality can then apply rulesets to the cataloged table so the team can check conditions such as completeness and acceptable ranges before ML jobs depend on the data.\n\nThis design avoids converting a validation problem into an unnecessary ETL or cluster-management problem. QuickSight is useful for dashboards and light preparation, but it is not the control point for repeatable ML data quality gates. EMR and HDFS can process large data, but HDFS is not the durable metadata layer for an S3 data lake. Amazon Data Firehose is valuable for streaming ingestion and delivery, not for validating monthly batch extracts that already exist in S3.\n\nFor more information, see AWS Glue Data Quality overview [https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html] and Getting started with AWS Glue Data Quality [https://docs.aws.amazon.com/glue/latest/dg/data-quality-getting-started.html].",
    "explanation_zh": "在資料湖驗證架構中，應將「中繼資料探索」與「資料品質檢查」兩個關注點分開處理。AWS Glue crawler 可探索 Amazon S3 中檔案的結構與格式並更新 Glue Data Catalog，讓 Athena 與其他分析工具擁有共享的資料集檢視；接著，AWS Glue Data Quality 可對已編目的資料表套用規則集，讓團隊在 ML 作業依賴資料之前檢查完整性與合理數值範圍等條件。\n\n這項設計避免了將驗證問題轉化成不必要的 ETL 或叢集管理負擔。QuickSight 適用於儀表板與輕量資料準備，但並非可重複 ML 資料品質把關的控制點。EMR 與 HDFS 雖能處理巨量資料，但 HDFS 並非 S3 資料湖的持久中繼資料層。Amazon Data Firehose 適合串流資料擷取與傳送，而非驗證已存在於 S3 的每月批次匯出檔。\n\n更多資訊請參閱 AWS Glue Data Quality 概觀 [https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html] 與 AWS Glue Data Quality 入門 [https://docs.aws.amazon.com/glue/latest/dg/data-quality-getting-started.html]。",
    "ai_summary": {
      "key_points": "本題考點為 S3 資料湖的無伺服器中繼資料管理與資料品質驗證。關鍵需求：不需立即轉換既有的每月 Parquet 檔、自動探索 schema 變更並支援 Athena 查詢，以及在 ML 訓練前對資料完整性與數值範圍執行可重複的品質檢查。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "AWS Glue Crawler 可自動掃描 S3 Parquet 檔以探索 schema 變更並更新 Glue Data Catalog，讓 Athena 立即查詢，無須搬移檔案（正確）。"
        },
        {
          "letter": "B",
          "purpose": "Amazon EMR HDFS 是與叢集生命週期綁定的分散式暫存儲存，會增加不必要的叢集維運，且無法維護供 Athena 使用的 S3 目錄中繼資料。"
        },
        {
          "letter": "C",
          "purpose": "AWS Glue Data Quality 可直接針對 Glue Data Catalog 資料表定義與執行可重複的規則集（如完整性、值域檢查），作為 ML 管線前的品質閘門（正確）。"
        },
        {
          "letter": "D",
          "purpose": "Amazon Data Firehose 用於即時串流資料擷取與傳送，不適合驗證已靜態存放於 S3 的每月批次 Parquet 檔案。"
        },
        {
          "letter": "E",
          "purpose": "Amazon QuickSight 是 BI 視覺化工具，其資料準備功能僅供報表前輕量調整，不適合用來管理資料湖中繼資料與執行 ML 資料品質閘門。"
        }
      ]
    }
  },
  {
    "id": 11,
    "domain": "Domain 4: Operating, Monitoring, and Securing ML and AI Solutions",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A smart-grid utility's ML engineering team runs a containerized inference API on Amazon ECS. Each request validates meter readings, invokes an Amazon SageMaker AI endpoint, writes the prediction to Amazon DynamoDB, and publishes a follow-up message to Amazon SQS. Amazon CloudWatch shows intermittent high latency, but aggregate endpoint metrics do not show whether the delay occurs before inference, during inference, or after inference. The team needs request-level visibility across the downstream calls with minimal code changes.\n\nWhich solution will meet these requirements?",
    "question_zh": "一家智慧電網公用事業公司的 ML 工程團隊在 Amazon ECS 上執行容器化推論 API。每次請求都會驗證電表讀數、呼叫 Amazon SageMaker AI 端點、將預測結果寫入 Amazon DynamoDB，並發布後續訊息至 Amazon SQS。Amazon CloudWatch 顯示間歇性高延遲，但彙總的端點指標無法顯示延遲是發生在推論前、推論中還是推論後。團隊需要以最少的程式碼變更，取得跨越所有下游呼叫的單一請求層級可視性。\n\n哪個解決方案能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Build an Amazon CloudWatch dashboard for ECS CPU, endpoint latency, DynamoDB capacity, and SQS queue depth, and inspect correlated metrics.",
        "text_zh": "建立包含 ECS CPU、端點延遲、DynamoDB 容量與 SQS 佇列深度的 Amazon CloudWatch 儀表板，並檢視相關聯的指標。",
        "is_correct": false,
        "feedback": "CloudWatch metrics are useful for monitoring infrastructure health and service-level trends. Aggregate metrics can show that latency or errors increased, but they do not identify the exact downstream segment that delayed an individual request.",
        "feedback_zh": "CloudWatch 指標適合監控基礎架構健康狀態與服務層級趨勢。彙總指標雖然能看出延遲或錯誤上升，但無法指出是哪一個確切的下游區段拖慢了個別請求。"
      },
      {
        "letter": "B",
        "text": "Create an AWS CloudTrail trail for SageMaker AI, DynamoDB, and Amazon SQS management events, and review the audit records for failed API calls.",
        "text_zh": "為 SageMaker AI、DynamoDB 與 Amazon SQS 的管理事件建立 AWS CloudTrail 追蹤記錄，並檢閱失敗 API 呼叫的稽核記錄。",
        "is_correct": false,
        "feedback": "CloudTrail is used to record API activity for auditing, especially management actions such as configuration changes. It is not designed to show the timing of each downstream call within a single inference request path.",
        "feedback_zh": "CloudTrail 用於記錄 API 活動以供稽核，特別是組態變更等管理動作。它並非設計用來顯示單一推論請求路徑中各個下游呼叫的耗時。"
      },
      {
        "letter": "C",
        "text": "Configure AWS Config rules for the ECS service, SageMaker AI endpoint, DynamoDB table, and SQS queue, and review configuration timelines.",
        "text_zh": "為 ECS 服務、SageMaker AI 端點、DynamoDB 資料表與 SQS 佇列設定 AWS Config 規則，並檢視組態時間軸。",
        "is_correct": false,
        "feedback": "AWS Config records resource configurations and configuration changes over time. It can help with compliance and change tracking, but it does not provide per-request latency tracing across application dependencies.",
        "feedback_zh": "AWS Config 記錄資源組態及其隨時間的變更歷程，有助於合規性與變更追蹤，但無法提供跨應用程式相依服務的逐一請求延遲追蹤。"
      },
      {
        "letter": "D",
        "text": "Instrument the inference API with the AWS X-Ray SDK, enable an X-Ray daemon or service integration, and grant the task role permission to send traces.",
        "text_zh": "使用 AWS X-Ray SDK 檢測推論 API、啟用 X-Ray 常駐程式（daemon）或服務整合，並授予工作角色（task role）傳送追蹤資料的權限。",
        "is_correct": true,
        "feedback": "This option is correct because X-Ray traces a request as it moves through supported AWS service calls, HTTP requests, database calls, and queue calls. The SDK requires only limited application changes, and the workload needs permission to publish trace data.",
        "feedback_zh": "此選項正確，因為 X-Ray 能在請求流經支援的 AWS 服務呼叫、HTTP 請求、資料庫呼叫與佇列呼叫時進行全程追蹤。SDK 只需有限的應用程式變更，並由工作角色提供發布追蹤資料的權限。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "When an inference workflow spans an application container, a model endpoint, a database, and a queue, aggregate metrics alone often show that latency increased but not where the request spent time. AWS X-Ray is designed for distributed tracing: the application SDK can capture supported AWS service calls, HTTP or HTTPS requests, database calls, and queue calls, then send trace segments through the X-Ray daemon or an AWS service integration.\n\nCloudWatch still matters for operational monitoring because it provides metrics, logs, dashboards, and alarms for SageMaker AI endpoints and related jobs. For example, SageMaker AI workloads can publish logs that help debug component-level behavior, as described in CloudWatch Logs for SageMaker AI [https://docs.aws.amazon.com/sagemaker/latest/dg/logging-cloudwatch.html]. The tradeoff is that CloudWatch metrics and logs usually describe a component or event stream, while tracing links the components together for a single request path. CloudTrail and AWS Config are valuable for audit and configuration history, but they are not request-tracing tools and would not isolate whether the latency occurred before, during, or after model inference.",
    "explanation_zh": "當推論工作流程橫跨應用程式容器、模型端點、資料庫與佇列時，單靠彙總指標通常只能得知延遲升高，卻無法定位請求究竟把時間花在哪裡。AWS X-Ray 專為分散式追蹤（distributed tracing）而設計：應用程式 SDK 可擷取受支援的 AWS 服務呼叫、HTTP/HTTPS 請求、資料庫呼叫與佇列呼叫，並透過 X-Ray daemon 或 AWS 服務整合傳送追蹤區段（trace segments）。\n\nCloudWatch 在維運監控上依然重要，因為它為 SageMaker AI 端點與相關作業提供指標、日誌、儀表板與警示（例如 SageMaker AI 可發布日誌協助除錯元件行為，詳見 SageMaker AI 的 CloudWatch Logs [https://docs.aws.amazon.com/sagemaker/latest/dg/logging-cloudwatch.html]）。兩者的差異在於：CloudWatch 指標與日誌通常描述單一元件或事件串流，而分散式追蹤則是將單一請求路徑上的所有元件串聯起來。CloudTrail 與 AWS Config 雖然對稽核與組態歷史很有價值，但都不是請求追蹤工具，無法隔離延遲是發生在模型推論前、中或後。",
    "ai_summary": {
      "key_points": "本題考點為微服務與 ML 推論管線的分散式追蹤（Distributed Tracing）。核心情境為單一請求橫跨 ECS、SageMaker AI 端點、DynamoDB 與 SQS，需要精準定位個別請求在各下游區段的耗時瓶頸，且程式碼改動最少。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Amazon CloudWatch Dashboard 提供各服務的彙總指標與系統健康趨勢，但無法將同一個請求在不同服務間的耗時串聯對齊。"
        },
        {
          "letter": "B",
          "purpose": "AWS CloudTrail 用於安全稽核與記錄帳戶 API 管理／資料操作活動，不提供應用程式層級的請求延遲追蹤分析。"
        },
        {
          "letter": "C",
          "purpose": "AWS Config 用於記錄資源組態變更歷史與合規性評估，與效能延遲分析或請求追蹤無關。"
        },
        {
          "letter": "D",
          "purpose": "AWS X-Ray 專為端對端分散式追蹤設計，只需少量 SDK 檢測並搭配 X-Ray daemon 與 IAM task role 權限，即可視覺化單一請求在每個下游服務的延遲（正確）。"
        }
      ]
    }
  },
  {
    "id": 12,
    "domain": "Domain 2: ML Model and Foundation Model (FM) Development",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A medical device manufacturer's ML team runs Amazon SageMaker AI automatic model tuning for an XGBoost classifier. The team has already configured validation AUC as the objective metric and has defined hyperparameter ranges. Some candidate configurations use many boosting rounds but show poor validation results early in training. Each training job is costly, and the team wants the tuning process to avoid spending full training time on trials that are unlikely to improve the best objective metric.\n\nWhich solution will meet these requirements with the least wasted training time?",
    "question_zh": "一家醫療器材製造商的 ML 團隊正在為 XGBoost 分類器執行 Amazon SageMaker AI 自動模型調校（automatic model tuning）。團隊已經將驗證 AUC（validation AUC）設為目標指標並定義了超參數範圍。部分候選組態使用許多提升回合（boosting rounds），但在訓練初期就呈現不佳的驗證結果。每次訓練作業成本都很高，團隊希望調校流程能避免在不太可能超越最佳目標指標的試驗上耗費完整訓練時間。\n\n哪個解決方案能以最少浪費的訓練時間滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Set early stopping type to Auto and keep validation AUC as the tuning objective.",
        "text_zh": "將提早停止類型（early stopping type）設為 Auto，並維持驗證 AUC 作為調校目標。",
        "is_correct": true,
        "feedback": "This option is correct because SageMaker AI automatic model tuning can use automatic early stopping to stop training jobs that are unlikely to produce a better objective metric. Keeping validation AUC as the objective preserves the team's stated selection criterion while reducing wasted time on weak trials.",
        "feedback_zh": "此選項正確，因為 SageMaker AI 自動模型調校可使用自動提早停止（automatic early stopping）來中止不太可能產生更佳目標指標的訓練作業。維持驗證 AUC 作為目標可保留團隊既定的評選標準，同時減少在表現不佳試驗上浪費的時間。"
      },
      {
        "letter": "B",
        "text": "Reduce the maximum training jobs and compare CloudWatch metrics after completion.",
        "text_zh": "減少最大訓練作業數量，並在完成後比較 CloudWatch 指標。",
        "is_correct": false,
        "feedback": "This option is incorrect because reducing the maximum number of jobs limits the search space but does not identify weak trials during training. Reviewing CloudWatch metrics after completion does not provide an automated way to stop poor training jobs before they finish.",
        "feedback_zh": "此選項不正確，因為減少最大作業數只是縮減搜尋空間，並不會在訓練過程中識別表現不佳的試驗。在完成後檢閱 CloudWatch 指標也無法提供自動化機制來提前中止劣質訓練作業。"
      },
      {
        "letter": "C",
        "text": "Switch the tuning objective to training accuracy and keep early stopping turned off.",
        "text_zh": "將調校目標改為訓練準確率（training accuracy），並維持關閉提早停止功能。",
        "is_correct": false,
        "feedback": "This option is incorrect because training accuracy is not the metric that the team configured to evaluate model quality. Keeping early stopping turned off allows each trial to continue to its normal completion, which does not meet the goal of reducing wasted training time.",
        "feedback_zh": "此選項不正確，因為訓練準確率並非團隊用來評估模型品質的指標。維持關閉提早停止會讓每項試驗一路跑到正常結束，無法達成減少浪費訓練時間的目標。"
      },
      {
        "letter": "D",
        "text": "Increase the maximum parallel training jobs and keep the same hyperparameter ranges.",
        "text_zh": "增加最大平行訓練作業數，並維持相同的超參數範圍。",
        "is_correct": false,
        "feedback": "This option is incorrect because increasing parallelism can make the tuning job finish sooner, but it does not reduce the amount of training performed by poor trials. This approach can also increase simultaneous resource usage without stopping unpromising training jobs early.",
        "feedback_zh": "此選項不正確，因為提高平行度雖然能讓整體調校作業更快結束，但並不會減少表現不佳試驗所耗費的訓練運算量。此做法反而會提高同時資源用量，且無法提早中止沒有潛力的訓練作業。"
      }
    ],
    "correct_answers": [
      "A"
    ],
    "explanation": "Amazon SageMaker AI automatic model tuning searches across configured hyperparameter ranges by launching training jobs and comparing their results against an objective metric. In this scenario, the team has already chosen validation AUC as the objective, so the optimization process should continue to rank candidates by validation performance rather than switching to a training-only metric.\n\nAutomatic early stopping is appropriate when a trial is unlikely to improve the best objective metric and continuing the trial would consume training time without much expected value. The tradeoff is that the tuning job still explores the hyperparameter space, but SageMaker AI can spend less time on configurations that appear unpromising during training.\n\nIncreasing parallelism can reduce wall-clock time, but it does not reduce the total training work for weak candidates. Reducing the maximum number of jobs may reduce cost, but it can cut off the search without using training progress to decide which trials should stop. For more information, see Perform automatic model tuning with SageMaker AI [https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning.html] and How hyperparameter tuning works [https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-how-it-works.html].",
    "explanation_zh": "Amazon SageMaker AI 自動模型調校會藉由啟動多個訓練作業並根據目標指標比較結果，來搜尋已設定的超參數範圍。在本情境中，團隊已經選擇驗證 AUC 作為目標，因此最佳化流程應繼續以驗證效能排名候選模型，而不是改回僅看訓練集的指標。\n\n當某次試驗不太可能超越目前的最佳目標指標，繼續執行只會消耗訓練時間卻難有回報時，啟用自動提早停止（Automatic early stopping）就是最合適的做法。其優勢在於調校作業仍能探索超參數空間，但 SageMaker AI 能在訓練途中主動中止看來沒有潛力的組態，大幅節省運算成本與時間。\n\n提高平行度只能縮短牆鐘時間（wall-clock time），無法減少劣質候選模型的總訓練運算量；減少最大作業數雖然可能壓低總成本，但只是盲目截斷搜尋，並未依據訓練進度來決定中止哪些試驗。更多資訊請參閱使用 SageMaker AI 執行自動模型調校 [https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning.html] 與超參數調校運作原理 [https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-how-it-works.html]。",
    "ai_summary": {
      "key_points": "本題考點為 Amazon SageMaker AI Automatic Model Tuning（超參數調校）的提早停止（Early Stopping）機制。核心需求是在保留既定驗證目標指標（validation AUC）的前提下，自動中止訓練初期表現就不佳的高成本試驗，減少浪費的運算時間。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "將 EarlyStoppingType 設為 Auto 並維持 validation AUC 目標，SageMaker 會自動比對中間驗證指標並提早終止無望超越最佳結果的訓練作業（正確）。"
        },
        {
          "letter": "B",
          "purpose": "縮減最大訓練作業數只會限縮超參數搜尋空間，且事後看 CloudWatch 無法在訓練進行中動態止損。"
        },
        {
          "letter": "C",
          "purpose": "將目標改為 training accuracy 會偏離原本的驗證評估標準（且易導致過度擬合），關閉 early stopping 更無法節省浪費的訓練時間。"
        },
        {
          "letter": "D",
          "purpose": "增加平行作業數（MaxParallelTrainingJobs）僅能縮短總等待時間，但每筆表現不佳的作業仍會跑完全程，總運算成本與浪費時間不減反增。"
        }
      ]
    }
  },
  {
    "id": 13,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A regional food delivery marketplace's ML team is preparing a training dataset for a promotion eligibility model. One value of a categorical facet appears much more often than the other values. Initial checks show that the target label proportions are similar across the facet values. The team wants to decide whether a balancing transformation is needed by using a managed visual preparation workflow with minimal custom code.\n\nWhich action should the ML engineer take?",
    "question_zh": "一家區域型外送平台的 ML 團隊正在為促銷資格模型準備訓練資料集。某個類別特徵面向（categorical facet）的其中一個值出現頻率遠高於其他值。初步檢查顯示，各個面向值的目標標籤比例大致相近。團隊希望使用受管的視覺化資料準備工作流程，並以最少的自訂程式碼來判斷是否需要進行資料平衡轉換。\n\nML 工程師應該採取哪項行動？",
    "options": [
      {
        "letter": "A",
        "text": "Create an Athena query over Feature Store and compare average labels for the facet.",
        "text_zh": "針對 Feature Store 建立 Athena 查詢，並比較該面向的標籤平均值。",
        "is_correct": false,
        "feedback": "Athena can query data that is cataloged or stored for analysis, and SageMaker Feature Store can expose offline data through S3 and the Glue Data Catalog. However, this action focuses on label averages rather than a managed pre-training bias check for representation imbalance, and it assumes a Feature Store workflow that is not required.",
        "feedback_zh": "Athena 可查詢已編目或儲存以供分析的資料，而 SageMaker Feature Store 也能透過 S3 與 Glue Data Catalog 公開離線資料。然而，此操作聚焦於標籤平均值，而非針對樣本代表性不平衡的受管訓練前偏差檢查，且假設了本題並不需要的 Feature Store 工作流程。"
      },
      {
        "letter": "B",
        "text": "Generate a SageMaker Data Wrangler bias report and review DPL for the facet.",
        "text_zh": "產生 SageMaker Data Wrangler 偏差報告（bias report），並檢視該面向的 DPL。",
        "is_correct": false,
        "feedback": "Difference in Proportions of Labels is useful when positive or negative outcome rates differ across facet values. The target label proportions are already similar, so this metric does not directly measure the representation imbalance described in the dataset.",
        "feedback_zh": "標籤比例差異（Difference in Proportions of Labels，DPL）適用於不同面向值之間的正／負結果比例有差異的情境。由於本資料集的目標標籤比例已經相近，此指標並未直接衡量題目所述的樣本代表性不平衡。"
      },
      {
        "letter": "C",
        "text": "Run QuickSight anomaly detection and inspect top contributors for the facet.",
        "text_zh": "執行 QuickSight 異常偵測（anomaly detection），並檢查該面向的主要貢獻者。",
        "is_correct": false,
        "feedback": "QuickSight anomaly detection is intended for finding unusual changes in business metrics and contributors in dashboards. It is not the appropriate managed data preparation workflow for measuring pre-training class representation across facet values.",
        "feedback_zh": "QuickSight 異常偵測是用來在商業儀表板中找出業務指標的異常變化與主要貢獻因素，並不適合當作衡量訓練前各面向值類別代表性的受管資料準備工作流程。"
      },
      {
        "letter": "D",
        "text": "Generate a SageMaker Data Wrangler bias report and review Class Imbalance for the facet.",
        "text_zh": "產生 SageMaker Data Wrangler 偏差報告（bias report），並檢視該面向的類別不平衡（Class Imbalance，CI）。",
        "is_correct": true,
        "feedback": "This action matches the stated issue because Class Imbalance measures whether one facet value is overrepresented or underrepresented compared with another. SageMaker Data Wrangler provides managed data preparation and analysis capabilities, which reduces the need to write custom metric code before choosing a balancing transform.",
        "feedback_zh": "此操作符合題目所述問題，因為 Class Imbalance 專門衡量某個面向值相較於其他值是否出現過度代表或代表不足的情況。SageMaker Data Wrangler 提供受管的資料準備與分析功能，可減少在選擇平衡轉換前撰寫自訂指標程式碼的需求。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "When the problem is that one facet value has many more records than another, the relevant pre-training bias concept is Class Imbalance. This metric focuses on representation in the dataset, not on whether the model target has different positive or negative outcome rates across groups.\n\nDifference in Proportions of Labels answers a different question: whether label outcomes differ between facet values. In this scenario, the label proportions are similar, so DPL would not be the best first check for deciding whether to rebalance the training data.\n\nSageMaker Data Wrangler is designed for visual data preparation and analysis, including generating reports that help inspect data quality and bias before model training. After confirming a representation imbalance, the team can choose an appropriate training-only balancing technique while keeping evaluation data representative of production.\n\nFor more information, see Analyze and visualize data in Amazon SageMaker Data Wrangler [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-analyses.html] and the SageMaker guide to Measure pretraining bias [https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html].",
    "explanation_zh": "當問題是某個面向值（facet value）的資料筆數遠多於其他值時，對應的訓練前偏差概念是類別不平衡（Class Imbalance，CI）。此指標關注的是資料集中的樣本代表性，而非不同群組之間模型目標的正／負結果比例是否有差異。\n\n標籤比例差異（Difference in Proportions of Labels，DPL）回答的是另一個問題：不同面向值之間的標籤結果比例是否不同。在本情境中，各面向值的目標標籤比例已經相近，因此 DPL 並非決定是否要重新平衡訓練資料的最佳首要指標。\n\nAmazon SageMaker Data Wrangler 專為視覺化資料準備與分析而設計，包含在模型訓練前協助檢視資料品質與偏差的報告功能。在確認存在代表性不平衡後，團隊即可選用適當的「僅限訓練集」平衡技術，同時保持評估資料能反映真實生產環境的分布。\n\n更多資訊請參閱在 Amazon SageMaker Data Wrangler 中分析與視覺化資料 [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-analyses.html] 與 SageMaker 衡量訓練前偏差指南 [https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html]。",
    "ai_summary": {
      "key_points": "本題考點為訓練前偏差指標（CI vs. DPL）的區分，以及 Amazon SageMaker Data Wrangler 的視覺化偏差分析能力。關鍵線索：某類別面向的「樣本數量高度不均」，但各值的「目標標籤比例相近」，且需使用最少自訂程式碼的受管視覺化工具。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "使用 Athena 查詢 Feature Store 計算標籤平均值屬於手動 SQL 分析，不僅引入多餘的 Feature Store 架構，且關注的是標籤平均而非樣本數量的代表性不平衡。"
        },
        {
          "letter": "B",
          "purpose": "SageMaker Data Wrangler 的 DPL（Difference in Proportions of Labels）衡量不同群組間正負標籤結果比例的差異，但本題各群組標籤比例相近，無法反映樣本數不均。"
        },
        {
          "letter": "C",
          "purpose": "Amazon QuickSight anomaly detection 用於商業 BI 儀表板的指標異動監控，並非 ML 訓練前偏差檢測與資料平衡準備工具。"
        },
        {
          "letter": "D",
          "purpose": "SageMaker Data Wrangler 的 Bias Report 可無程式碼視覺化計算 Class Imbalance（CI），專門量化不同面向值的樣本數量是否過度或不足代表，精準符合需求（正確）。"
        }
      ]
    }
  },
  {
    "id": 14,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multi-select",
    "select_count": 2,
    "question": "A marine logistics operator's ML team is preparing historical maintenance notes in Amazon S3 for a text classification model. The team must lowercase text, remove boilerplate, tokenize or featurize the notes, and apply a small custom rule to preserve vessel codes before training. The team wants to stay within the SageMaker AI data preparation workflow and avoid building AWS Glue or Amazon EMR jobs.\n\nWhich actions will meet these requirements? (Select TWO)",
    "question_zh": "某海運物流業者的 ML 團隊正在準備存放在 Amazon S3 中的歷史維護紀錄，用於訓練文字分類模型。在訓練前，團隊必須將文字轉為小寫、移除制式樣板文字、對紀錄進行分詞（tokenize）或特徵化（featurize），並套用一項小型自訂規則以保留船舶代碼。團隊希望停留在 SageMaker AI 資料準備工作流程內，並避免建置 AWS Glue 或 Amazon EMR 作業。\n\n哪兩項做法能滿足這些需求？（選擇兩項）",
    "options": [
      {
        "letter": "A",
        "text": "Use Amazon Data Firehose with Lambda transformation to process the historical notes into S3.",
        "text_zh": "使用 Amazon Data Firehose 搭配 Lambda 轉換，將歷史紀錄處理後寫入 S3。",
        "is_correct": false,
        "feedback": "Amazon Data Firehose is designed for managed delivery of streaming data to destinations such as Amazon S3, with optional Lambda transformation. The requirement is to prepare existing historical text data inside a SageMaker AI data preparation workflow, so this service choice does not fit the stated workflow.",
        "feedback_zh": "Amazon Data Firehose 專為將串流資料以託管方式傳遞至 Amazon S3 等目的地而設計，並可選擇搭配 Lambda 進行轉換。本題需求是在 SageMaker AI 資料準備工作流程內處理既有的歷史文字資料，因此這項服務選擇不符合所述工作流程。"
      },
      {
        "letter": "B",
        "text": "Add a SageMaker Data Wrangler custom transform for the vessel-code cleanup rule before export.",
        "text_zh": "在匯出之前，於 SageMaker Data Wrangler 中新增自訂轉換（custom transform）以執行船舶代碼清理規則。",
        "is_correct": true,
        "feedback": "SageMaker Data Wrangler supports custom transforms when built-in transforms do not cover a domain-specific rule. A custom transform is appropriate for preserving specialized vessel codes while keeping the workflow in SageMaker AI.",
        "feedback_zh": "當內建轉換無法涵蓋特定領域的規則時，SageMaker Data Wrangler 支援自訂轉換。使用自訂轉換非常適合用來保留特定的船舶代碼，同時讓整個工作流程維持在 SageMaker AI 內。"
      },
      {
        "letter": "C",
        "text": "Prepare the dataset in Amazon QuickSight and publish the tokenized output as training data.",
        "text_zh": "在 Amazon QuickSight 中準備資料集，並將分詞後的輸出發佈作為訓練資料。",
        "is_correct": false,
        "feedback": "Amazon QuickSight data preparation provides limited ETL for analytics datasets, such as changing field names, calculated fields, SQL queries, and data types. It is not the appropriate tool for ML-oriented text tokenization and feature preparation for SageMaker AI training.",
        "feedback_zh": "Amazon QuickSight 的資料準備功能僅提供有限的分析用資料集 ETL，例如變更欄位名稱、計算欄位、SQL 查詢與資料型別調整。它並不適合用於 SageMaker AI 訓練所需的 ML 導向文字分詞與特徵準備。"
      },
      {
        "letter": "D",
        "text": "Run an AWS Glue crawler on the S3 prefix to infer schema and tokenize notes in the Data Catalog.",
        "text_zh": "在 S3 前綴上執行 AWS Glue Crawler，以推斷結構描述（schema）並在 Data Catalog 中對紀錄進行分詞。",
        "is_correct": false,
        "feedback": "An AWS Glue crawler can discover schema information and populate the AWS Glue Data Catalog. The Data Catalog is a metadata repository, not a place to tokenize text or apply custom feature engineering logic.",
        "feedback_zh": "AWS Glue Crawler 可以探索結構描述資訊並填入 AWS Glue Data Catalog。Data Catalog 是中繼資料儲存庫，而非用來進行文字分詞或套用自訂特徵工程邏輯的地方。"
      },
      {
        "letter": "E",
        "text": "Use SageMaker Data Wrangler text transforms to clean, featurize, and tokenize the maintenance notes.",
        "text_zh": "使用 SageMaker Data Wrangler 的文字轉換功能來清理、特徵化並分詞維護紀錄。",
        "is_correct": true,
        "feedback": "SageMaker Data Wrangler includes transforms that are intended for cleaning, transforming, and featurizing data for ML preparation. For text data, this supports the required normalization and tokenization or featurization without requiring a separate ETL cluster.",
        "feedback_zh": "SageMaker Data Wrangler 內建專為 ML 資料準備設計的清理、轉換與特徵化功能。針對文字資料，它支援所需的正規化以及分詞或特徵化處理，且無需額外建置獨立的 ETL 叢集。"
      }
    ],
    "correct_answers": [
      "B",
      "E"
    ],
    "explanation": "SageMaker Data Wrangler is the best fit when the transformation work is part of ML data preparation and the team wants visual, SageMaker-native preprocessing. It can apply built-in transforms for cleaning and featurizing data, and it can also run custom transforms when domain rules are too specific for standard operations. See Transform data in Data Wrangler [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html].\n\nThe mental model is that Data Wrangler prepares model-ready datasets, while tools such as AWS Glue crawlers and the AWS Glue Data Catalog primarily help discover and organize schemas for query engines and ETL jobs. Amazon Data Firehose is useful for near real-time delivery and simple stream transformations, not for interactively preparing historical training text inside SageMaker AI. QuickSight preparation is aimed at analytics and visualization workflows, so it is not the right place to build tokenized training features.",
    "explanation_zh": "當轉換工作屬於 ML 資料準備的一部分，且團隊希望使用視覺化、SageMaker 原生的前處理工具時，SageMaker Data Wrangler 是最佳選擇。它既可套用內建轉換來清理與特徵化資料，也能在領域規則過於特殊而無法使用標準操作時執行自訂轉換。請參閱 Transform data in Data Wrangler [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html]。\n\n核心觀念在於：Data Wrangler 用於準備可直接供模型訓練的資料集，而 AWS Glue Crawler 與 AWS Glue Data Catalog 等工具主要是協助查詢引擎與 ETL 作業探索及組織結構描述。Amazon Data Firehose 適用於近即時傳遞與簡單的串流轉換，不適合在 SageMaker AI 內互動式地準備歷史訓練文字。QuickSight 的資料準備則以商業分析與視覺化工作流程為目標，因此不是建立分詞訓練特徵的合適工具。",
    "ai_summary": {
      "key_points": "本題核心考點是選擇合適的 SageMaker 原生文字前處理與特徵工程工具。情境關鍵在於需對 S3 歷史文字資料進行標準文字清理/分詞與自訂規則處理，同時限制必須停留在 SageMaker AI 工作流程內、避免建置 AWS Glue 或 EMR 作業。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Amazon Data Firehose 搭配 Lambda 用於即時串流資料的擷取、簡易轉換與傳遞至 S3 等目的地；不適合處理既有的歷史批次文字資料或整合進 SageMaker 準備流程。"
        },
        {
          "letter": "B",
          "purpose": "SageMaker Data Wrangler 的自訂轉換（Custom Transform）允許以 Python/PySpark 撰寫內建功能未涵蓋的領域邏輯；完全符合保留特定船舶代碼並留在 SageMaker 流程的需求。"
        },
        {
          "letter": "C",
          "purpose": "Amazon QuickSight 是 BI 視覺化與分析工具，其資料準備僅提供基本欄位與型別調整；不具備 ML 文字分詞與特徵化能力，因此不適用。"
        },
        {
          "letter": "D",
          "purpose": "AWS Glue Crawler 用於掃描資料並推斷 schema 以建立 Glue Data Catalog 中繼資料；它不能執行文字分詞或特徵工程，且團隊也希望避免 Glue 工作流程。"
        },
        {
          "letter": "E",
          "purpose": "SageMaker Data Wrangler 的內建文字轉換（Text Transforms）專為 ML 文字正規化、分詞與特徵化設計；能免去獨立 ETL 叢集並直接滿足清理與特徵化需求。"
        }
      ]
    }
  },
  {
    "id": 15,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A university astronomy observatory's ML team receives nightly telescope observation metadata as nested JSON files in Amazon S3. A downstream training system expects flat CSV files in Amazon S3 and cannot read nested JSON, Parquet, or ORC. The team wants a managed batch process that can run on a schedule and avoid managing cluster infrastructure.\n\nWhich solution will meet these requirements with the LEAST operational overhead?",
    "question_zh": "某大學天文台的 ML 團隊每晚都會在 Amazon S3 中收到巢狀 JSON 格式的望遠鏡觀測中繼資料。下游的訓練系統預期接收位於 Amazon S3 中的扁平 CSV 檔案，且無法讀取巢狀 JSON、Parquet 或 ORC。團隊希望採用可排程執行的託管批次流程，並避免管理叢集基礎設施。\n\n哪種解決方案能以最少的維運負擔滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Configure Amazon Data Firehose to buffer the JSON records, convert the delivery output to Parquet, and write the files to Amazon S3.",
        "text_zh": "設定 Amazon Data Firehose 來緩衝 JSON 紀錄、將傳遞輸出轉換為 Parquet，並將檔案寫入 Amazon S3。",
        "is_correct": false,
        "feedback": "Amazon Data Firehose is useful for managed streaming delivery and can convert JSON to columnar formats for Amazon S3 delivery. However, this workload is a scheduled batch transformation, and Parquet is explicitly not accepted by the downstream system.",
        "feedback_zh": "Amazon Data Firehose 適用於託管串流傳遞，且能將 JSON 轉換為欄式格式寫入 Amazon S3。然而，此工作負載是排程批次轉換，且下游系統明確不接受 Parquet 格式。"
      },
      {
        "letter": "B",
        "text": "Run a scheduled AWS Glue ETL job that reads the JSON files from Amazon S3, flattens the records, and writes CSV files to Amazon S3.",
        "text_zh": "執行排程的 AWS Glue ETL 作業，從 Amazon S3 讀取 JSON 檔案、將紀錄扁平化，並將 CSV 檔案寫入 Amazon S3。",
        "is_correct": true,
        "feedback": "This option uses AWS Glue for a managed batch ETL workflow that can read JSON from Amazon S3 and write transformed output back to Amazon S3. Writing CSV matches the downstream training system's stated access pattern and format requirement.",
        "feedback_zh": "此選項使用 AWS Glue 進行託管批次 ETL 工作流程，可從 Amazon S3 讀取 JSON 並將轉換後的輸出寫回 Amazon S3。輸出 CSV 符合下游訓練系統所述的存取模式與格式需求。"
      },
      {
        "letter": "C",
        "text": "Store the JSON files in Amazon EMR HDFS, run Spark SQL over the nested fields, and keep the transformed data on the cluster.",
        "text_zh": "將 JSON 檔案存放在 Amazon EMR HDFS 中，對巢狀欄位執行 Spark SQL，並將轉換後的資料保留在叢集上。",
        "is_correct": false,
        "feedback": "Amazon EMR can run Spark workloads that transform nested data. However, storing the result in HDFS ties the output to the cluster lifecycle and does not satisfy the requirement to write flat CSV files to Amazon S3 with minimal operations.",
        "feedback_zh": "Amazon EMR 可以執行 Spark 工作負載來轉換巢狀資料。然而，將結果儲存在 HDFS 會使輸出綁定於叢集生命週期，無法滿足以最少維運將扁平 CSV 寫入 Amazon S3 的需求。"
      },
      {
        "letter": "D",
        "text": "Run an AWS Glue crawler that catalogs the JSON files in Amazon S3, creates table definitions, and exposes the data for Amazon Athena queries.",
        "text_zh": "執行 AWS Glue Crawler 對 Amazon S3 中的 JSON 檔案進行編目、建立資料表定義，並開放給 Amazon Athena 查詢。",
        "is_correct": false,
        "feedback": "An AWS Glue crawler can discover schema information and populate the AWS Glue Data Catalog. However, a crawler does not flatten the records or write the required CSV files for the downstream training system.",
        "feedback_zh": "AWS Glue Crawler 可以探索結構描述資訊並填入 AWS Glue Data Catalog。但 Crawler 不會將紀錄扁平化，也不會為下游訓練系統產出所需的 CSV 檔案。"
      }
    ],
    "correct_answers": [
      "B"
    ],
    "explanation": "AWS Glue ETL is a good fit when source data in Amazon S3 must be transformed into a different file format for a batch ML preparation workflow. In this scenario, the important access pattern is not analytical column pruning or long-term query optimization. The downstream training system can consume only flat CSV files, so the preparation job should flatten the nested JSON and write CSV output.\n\nColumnar formats such as Parquet and ORC are often better for Athena-style analytics because queries can scan fewer bytes when only a subset of columns is needed. That benefit does not help when the consuming system cannot read those formats. Choosing a format should follow the consumer's read pattern and compatibility requirements, not a general rule that columnar formats are always best.\n\nAn AWS Glue crawler is useful for schema discovery and populating the Glue Data Catalog, but cataloging is not the same as writing a transformed dataset. Amazon Data Firehose is better aligned to continuous delivery of streaming records, while Amazon EMR can perform the transformation but introduces cluster management and HDFS lifecycle concerns. For AWS Glue format capabilities, see AWS Glue for Spark data format support [https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-format.html]. For the columnar analytics tradeoff, see Use columnar storage formats in Athena [https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html].",
    "explanation_zh": "當批次 ML 準備工作流程需要將 Amazon S3 中的來源資料轉換為另一種檔案格式時，AWS Glue ETL 是非常合適的選擇。在此情境中，關鍵的存取模式並非分析用的欄位裁剪（column pruning）或長期查詢最佳化；下游訓練系統只能讀取扁平 CSV 檔案，因此準備作業必須將巢狀 JSON 扁平化並輸出 CSV。\n\nParquet 與 ORC 等欄式格式通常較適合 Athena 類型的分析查詢，因為只需讀取部分欄位時可掃描較少位元組。但當消費端系統根本無法讀取這些格式時，該優勢就毫無意義。選擇檔案格式應依據消費端的讀取模式與相容性需求，而非一味認為欄式格式永遠最好。\n\nAWS Glue Crawler 適合用於結構描述探索與填入 Glue Data Catalog，但編目並不等於寫出轉換後的資料集。Amazon Data Firehose 較適合連續傳遞串流紀錄，而 Amazon EMR 雖然能執行轉換，但會引入叢集管理與 HDFS 生命週期的負擔。關於 AWS Glue 格式支援能力，請參閱 AWS Glue for Spark data format support [https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-format.html]；關於欄式分析的取捨，請參閱 Use columnar storage formats in Athena [https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是無伺服器（serverless）批次資料格式轉換與目標格式相容性。情境要求將 S3 的巢狀 JSON 定期批次轉為扁平 CSV 並存回 S3，且不可管理叢集、不可輸出 Parquet/ORC。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Amazon Data Firehose 用於近即時串流資料緩衝與格式轉換（如轉為 Parquet/ORC）；既不適合排程批次作業，且輸出的 Parquet 不被下游系統支援。"
        },
        {
          "letter": "B",
          "purpose": "AWS Glue ETL 是全託管無伺服器批次 ETL 服務，支援排程、讀取 S3 JSON、扁平化巢狀結構並寫出 CSV 至 S3；完全符合低維運與格式需求。"
        },
        {
          "letter": "C",
          "purpose": "Amazon EMR 是託管 Hadoop/Spark 叢集服務；將資料存於 HDFS 不僅增加叢集維運負擔，也沒有將 CSV 輸出至 Amazon S3。"
        },
        {
          "letter": "D",
          "purpose": "AWS Glue Crawler 僅用於自動推斷 schema 並更新 Glue Data Catalog 供 Athena 等工具查詢；不會執行實際的資料扁平化與 CSV 檔案轉換。"
        }
      ]
    }
  },
  {
    "id": 16,
    "domain": "Domain 2: ML Model and Foundation Model (FM) Development",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A pharmaceutical safety team is preparing a new prompt version for an Amazon Bedrock application that drafts responses to medication inquiries. Before promotion, pharmacists must review a representative evaluation set for accuracy, completeness, tone, and safe handling of sensitive information. In production, the application must also apply policy controls to every prompt and generated response, because user behavior and retrieved context can change over time.\n\nWhich solution will meet these requirements?",
    "question_zh": "某製藥安全團隊正在為一個 Amazon Bedrock 應用程式準備新的提示詞（prompt）版本，該應用程式負責草擬用藥諮詢的回覆。在正式上線前，藥師必須針對具代表性的評估資料集，審查回覆的準確性、完整性、語氣以及對敏感資訊的安全處理。在正式環境中，由於使用者行為與檢索到的上下文可能隨時間改變，應用程式還必須對每一次提示與生成的回覆套用政策控制。\n\n哪種解決方案能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Run a Bedrock human model evaluation with the safety reviewers, and attach Bedrock Guardrails to the application requests and responses.",
        "text_zh": "由安全審查人員執行 Bedrock 人工模型評估（human model evaluation），並將 Bedrock Guardrails 套用於應用程式的請求與回覆。",
        "is_correct": true,
        "feedback": "This solution separates pre-release evaluation from runtime enforcement. Human evaluation lets pharmacists judge workload-specific quality dimensions, while guardrails apply policy controls during each live interaction.",
        "feedback_zh": "此解決方案將上線前評估與執行時期防護分開處理。人工評估讓藥師能判斷特定工作負載的品質維度，而 Guardrails 則在每次即時互動時套用政策控制。"
      },
      {
        "letter": "B",
        "text": "Compare candidate responses by using ROUGE and BERTScore, and promote the prompt when both scores improve against references.",
        "text_zh": "使用 ROUGE 與 BERTScore 比較候選回覆，當兩項分數相較於參考答案皆提升時即推升該提示詞版本。",
        "is_correct": false,
        "feedback": "ROUGE and BERTScore can provide useful automated signals for text generation quality, but they are incomplete for high-risk, judgment-heavy reviews. Improved scores do not ensure that pharmacists agree the responses are safe, complete, and appropriate.",
        "feedback_zh": "ROUGE 與 BERTScore 可為文字生成品質提供有用的自動化指標訊號，但在高風險、高度仰賴專業判斷的審查情境下並不完整。分數提升無法保證藥師認同回覆是安全、完整且妥當的。"
      },
      {
        "letter": "C",
        "text": "Deploy Bedrock Guardrails for the application flow, and skip pre-release expert review when the guardrail policies pass tests.",
        "text_zh": "為應用程式流程部署 Bedrock Guardrails，並在 Guardrail 政策測試通過後跳過上線前的專家審查。",
        "is_correct": false,
        "feedback": "Guardrails are runtime safeguards, not a substitute for evaluation of model and prompt behavior against a representative dataset. Passing guardrail tests does not prove that responses are complete, clinically accurate, or useful for the intended task.",
        "feedback_zh": "Guardrails 是執行時期的防護機制，不能取代針對代表性資料集進行的模型與提示詞行為評估。通過 Guardrail 測試並不能證明回覆具備完整性、臨床準確性或符合預期用途。"
      },
      {
        "letter": "D",
        "text": "Run a Bedrock automatic model evaluation with toxicity metrics, and let reviewers inspect only the CloudWatch invocation metrics.",
        "text_zh": "執行包含毒性（toxicity）指標的 Bedrock 自動化模型評估，並讓審查人員僅檢視 CloudWatch 呼叫指標。",
        "is_correct": false,
        "feedback": "Automatic metrics can help measure selected quality or safety attributes, but they do not replace expert review for nuanced clinical correctness and tone. CloudWatch invocation metrics describe operational behavior, not whether generated medical responses are accurate or appropriate.",
        "feedback_zh": "自動化指標有助於衡量特定的品質或安全屬性，但無法取代專家對細膩臨床正確性與語氣的審查。CloudWatch 呼叫指標描述的是維運行為，而非醫療回覆是否準確或合適。"
      }
    ],
    "correct_answers": [
      "A"
    ],
    "explanation": "For generative AI systems, evaluation and runtime safeguards solve different problems. Human evaluation measures whether a candidate prompt or model behaves acceptably on an evaluation dataset, especially when correctness, completeness, tone, or safety require subject matter judgment. Bedrock Guardrails apply policy controls in the application flow for live prompts and responses, which helps manage changing user inputs, retrieved context, and model behavior after deployment.\n\nAmazon Bedrock supports model evaluations that can use automated metrics, LLM-as-a-judge, or human workers, as described in the Amazon Bedrock evaluations overview [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html]. For a workload that requires pharmacists to review generated answers, a human evaluation job with an appropriate work team is the integrated approach, and the setup process is covered in Create a model evaluation job that uses human workers [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-jobs-management-create-human.html]. Automated metrics such as ROUGE or BERTScore are useful supporting signals, but they should not be treated as exact-output gates for nuanced text generation quality. Similarly, guardrails should not be used as the only release criterion, because runtime policy enforcement does not measure whether the prompt version produces high-quality answers across the evaluation dataset.",
    "explanation_zh": "在生成式 AI 系統中，評估（evaluation）與執行時期防護（runtime safeguards）解決的是不同的問題。人工評估用來衡量候選提示詞或模型在評估資料集上的表現是否可接受，特別是在正確性、完整性、語氣或安全性需要領域專家判斷時。Bedrock Guardrails 則在應用程式流程中對即時的提示詞與回覆套用政策控制，協助應對部署後不斷變化的使用者輸入、檢索上下文與模型行為。\n\nAmazon Bedrock 支援使用自動化指標、LLM-as-a-judge 或人工審查員來執行模型評估，詳見 Amazon Bedrock evaluations overview [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html]。對於需要藥師審查生成回覆的工作負載，建立搭配專屬工作團隊的人工評估作業是原生整合的做法，設定流程可參閱 Create a model evaluation job that uses human workers [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-jobs-management-create-human.html]。ROUGE 或 BERTScore 等自動化指標是實用的輔助訊號，但不應作為細膩文字生成品質的唯一上線門檻。同樣地，Guardrails 也不應作為唯一發布標準，因為執行時期的政策強制執行無法衡量提示詞版本在整體評估資料集上的回答品質。",
    "ai_summary": {
      "key_points": "本題核心考點是區分生成式 AI 的「上線前評估（Evaluation）」與「執行時期安全防護（Guardrails）」。情境同時要求藥師在上線前進行專業人工審查，以及在正式環境中對即時輸入輸出持續執行安全政策控制。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Bedrock Human Model Evaluation 支援領域專家（藥師）評估細膩品質與安全性，Bedrock Guardrails 則負責執行時期即時過濾與政策控管；兩者結合完整滿足上線前與正式環境需求。"
        },
        {
          "letter": "B",
          "purpose": "ROUGE 與 BERTScore 是自動化文字相似度指標，用於衡量與參考文本的重合或語意相近度；無法取代藥師對臨床準確性與安全性的專業審查，也缺少執行時期防護。"
        },
        {
          "letter": "C",
          "purpose": "Bedrock Guardrails 用於執行時期即時阻擋違規內容與敏感資訊；不能取代上線前的領域專家品質與準確性評估。"
        },
        {
          "letter": "D",
          "purpose": "自動化毒性評估與 CloudWatch 指標僅能提供基本安全分數與系統維運數據（延遲、呼叫次數）；無法評估臨床準確度與語氣，也缺乏執行時期政策控管。"
        }
      ]
    }
  },
  {
    "id": 17,
    "domain": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "type": "multi-select",
    "select_count": 2,
    "question": "A city transit authority's ML operations team has a trained PyTorch ridership anomaly model packaged with an inference container. The model will support an internal dashboard that sends synchronous prediction requests only during occasional planning reviews. Traffic is idle most of the week and bursty during reviews. The dashboard can tolerate cold starts. The team wants deployment automation and wants to avoid provisioning endpoint instances.\n\nWhich TWO deployment approaches would each meet these requirements?",
    "question_zh": "某市大眾運輸局的 ML 維運團隊擁有一個已訓練完成的 PyTorch 運量異常偵測模型，並已封裝於推論容器中。該模型將支援一個內部儀表板，僅在偶爾的規劃審查會議期間發送同步（synchronous）預測請求。流量在一週內大部分時間處於閒置狀態，並在審查期間呈現突發性流量。該儀表板可容忍冷啟動（cold starts）。團隊希望實現部署自動化，並避免預先佈建端點執行個體（endpoint instances）。\n\n哪兩種部署方法各自都能滿足這些需求？（選擇兩項）",
    "options": [
      {
        "letter": "A",
        "text": "Deploy a pre-trained SageMaker JumpStart model to a managed endpoint instead of deploying the packaged model.",
        "text_zh": "將預先訓練的 SageMaker JumpStart 模型部署至託管端點，以取代部署已封裝的自訂模型。",
        "is_correct": false,
        "feedback": "This option is incorrect because SageMaker JumpStart is primarily used to deploy pre-trained models to preconfigured endpoints. It is not the appropriate deployment mechanism for hosting this team's already packaged custom model while also avoiding endpoint instance provisioning.",
        "feedback_zh": "此選項不正確，因為 SageMaker JumpStart 主要用於將預先訓練好的模型部署到預先設定的端點。它不適合用來託管團隊已經封裝完成的自訂模型，也無法避免端點執行個體的佈建。"
      },
      {
        "letter": "B",
        "text": "Create the SageMaker model, serverless endpoint configuration, and endpoint by using Boto3 or AWS CLI.",
        "text_zh": "使用 Boto3 或 AWS CLI 建立 SageMaker 模型、無伺服器端點設定（serverless endpoint configuration）與端點。",
        "is_correct": true,
        "feedback": "This option is correct because Boto3 and the AWS CLI can automate the SageMaker hosting workflow. Using a serverless endpoint configuration avoids selecting and maintaining endpoint instances for the sporadic synchronous workload.",
        "feedback_zh": "此選項正確，因為 Boto3 與 AWS CLI 可以自動化 SageMaker 託管工作流程。使用無伺服器端點設定可避免為偶發的同步工作負載選擇與維護端點執行個體。"
      },
      {
        "letter": "C",
        "text": "Deploy the model to a SageMaker Serverless Inference endpoint by using the SageMaker Python SDK.",
        "text_zh": "使用 SageMaker Python SDK 將模型部署至 SageMaker Serverless Inference 端點。",
        "is_correct": true,
        "feedback": "This option is correct because SageMaker Serverless Inference is a good fit for workloads with idle periods and uneven traffic that can tolerate cold starts. The SageMaker Python SDK provides a programmatic deployment path, including deployment settings from code.",
        "feedback_zh": "此選項正確，因為 SageMaker Serverless Inference 非常適合具有閒置時段、流量不均且能容忍冷啟動的工作負載。SageMaker Python SDK 提供程式化的部署路徑，可在程式碼中設定部署組態。"
      },
      {
        "letter": "D",
        "text": "Deploy the model to a SageMaker real-time endpoint by using the SageMaker Python SDK with endpoint auto scaling.",
        "text_zh": "使用 SageMaker Python SDK 將模型部署至具備端點自動擴展（auto scaling）功能的 SageMaker 即時端點（real-time endpoint）。",
        "is_correct": false,
        "feedback": "This option is incorrect because real-time endpoints are designed for low-latency interactive workloads that use provisioned endpoint capacity. Auto scaling can adjust capacity based on traffic, but it does not match the requirement to avoid provisioning endpoint instances for an idle-heavy workload.",
        "feedback_zh": "此選項不正確，因為即時端點是為需要預先佈建端點容量的低延遲互動式工作負載所設計。自動擴展雖能依據流量調整容量，但不符合在高度閒置工作負載下避免佈建端點執行個體的需求。"
      },
      {
        "letter": "E",
        "text": "Deploy the model to a SageMaker Asynchronous Inference endpoint by using Boto3 and have the dashboard retrieve results from Amazon S3.",
        "text_zh": "使用 Boto3 將模型部署至 SageMaker Asynchronous Inference 端點，並讓儀表板從 Amazon S3 擷取結果。",
        "is_correct": false,
        "feedback": "This option is incorrect because asynchronous inference queues requests and returns results asynchronously, commonly through Amazon S3. The dashboard sends synchronous prediction requests, so changing the interaction pattern to retrieve results later does not meet the requirement.",
        "feedback_zh": "此選項不正確，因為非同步推論會將請求排入佇列並以非同步方式回傳結果（通常透過 Amazon S3）。該儀表板發送的是同步預測請求，改為事後擷取結果的模式不符合需求。"
      }
    ],
    "correct_answers": [
      "B",
      "C"
    ],
    "explanation": "SageMaker Serverless Inference is designed for inference workloads that have intermittent or unpredictable traffic and can tolerate cold starts. It removes the need to choose and manage endpoint instances, which makes it a strong match when an application is idle for long periods but still needs synchronous invocations when users are active.\n\nProgrammatic deployment can be done through the SageMaker Python SDK or through service APIs exposed by Boto3 and the AWS CLI. The general SageMaker deployment choices are summarized in Deploy models for inference [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html], and the serverless endpoint creation path is described in Create a serverless endpoint [https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints-create.html].\n\nReal-time endpoints remain useful when consistently low latency and provisioned capacity are required, and endpoint auto scaling helps adjust that provisioned capacity as traffic changes. Asynchronous inference is better when requests can be queued and processed later, especially for longer-running jobs, but it changes the application contract from synchronous responses to asynchronous result retrieval. JumpStart simplifies deployment of pre-trained models, but it is not the right fit for this custom packaged model and the stated hosting pattern.",
    "explanation_zh": "SageMaker Serverless Inference 專為流量間歇性或不可預測，且可容忍冷啟動的推論工作負載所設計。它免除了選擇與管理端點執行個體的需求，非常適合長時間閒置但在使用者活躍時仍需同步呼叫的應用程式。\n\n程式化自動化部署可透過 SageMaker Python SDK，或透過 Boto3 與 AWS CLI 呼叫服務 API 來完成。SageMaker 的整體部署選項彙整於 Deploy models for inference [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html]，而無伺服器端點的建立方式則說明於 Create a serverless endpoint [https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints-create.html]。\n\n當需要穩定低延遲與預先佈建容量時，即時端點（Real-time endpoints）仍是合適的選擇，並可搭配自動擴展隨流量調整容量。非同步推論（Asynchronous inference）則適用於可排隊延後處理的請求（特別是執行時間較長的作業），但它會改變應用程式的互動模式，從同步回應變成非同步結果擷取。JumpStart 簡化了預訓練模型的部署，但不適用於本題已封裝的自訂模型與指定的託管模式。",
    "ai_summary": {
      "key_points": "本題核心考點是根據流量特性選擇正確的 SageMaker 推論端點類型與自動化部署工具。關鍵條件為：自訂 PyTorch 模型、同步請求、長時間閒置且突發流量、可容忍冷啟動、需自動化部署且不預先佈建執行個體，因此鎖定 SageMaker Serverless Inference 搭配程式化工具。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "SageMaker JumpStart 用於快速部署現成的預訓練基礎模型或演算法；不適用於託管團隊已訓練並封裝的自訂模型，也未解決免佈建執行個體的需求。"
        },
        {
          "letter": "B",
          "purpose": "Boto3 與 AWS CLI 提供低階 API 自動化建立 SageMaker Model、Serverless Endpoint Configuration 與 Endpoint；能完整滿足無伺服器推論與部署自動化需求。"
        },
        {
          "letter": "C",
          "purpose": "SageMaker Python SDK 是高階程式化部署工具，支援直接部署至 SageMaker Serverless Inference；非常適合閒置為主、可容忍冷啟動的同步推論。"
        },
        {
          "letter": "D",
          "purpose": "SageMaker Real-Time Endpoint 搭配 Auto Scaling 適用於持續低延遲與穩定流量；但仍需預先佈建並維持至少一台執行個體，不符合避免佈建執行個體的要求。"
        },
        {
          "letter": "E",
          "purpose": "SageMaker Asynchronous Inference 適用於大型 payload 與長處理時間的非同步排隊推論（結果存回 S3）；不符合儀表板發送同步請求的互動契約。"
        }
      ]
    }
  },
  {
    "id": 18,
    "domain": "Domain 2: ML Model and Foundation Model (FM) Development",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A global hotel chain's guest experience team stores customer chat messages in an Amazon S3 data lake. The messages are plain text and can be written in English or Spanish. Before the messages are analyzed by downstream reporting jobs, the team must identify the language of each message and flag messages that contain personally identifiable information (PII). The team wants to use a managed AWS AI service with the least custom ML development.\n\nWhich solution will meet these requirements?",
    "question_zh": "某全球連鎖飯店的賓客體驗團隊將客戶聊天訊息存放在 Amazon S3 資料湖中。這些訊息為純文字，可能以英文或西班牙文撰寫。在下游報表作業分析這些訊息之前，團隊必須識別每則訊息的語言，並標記包含個人識別資訊（PII）的訊息。團隊希望使用託管的 AWS AI 服務，並盡量減少自訂 ML 開發。\n\n哪種解決方案能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Use Amazon Comprehend to detect the dominant language and identify PII entities in each message.",
        "text_zh": "使用 Amazon Comprehend 偵測每則訊息的主要語言並識別 PII 實體。",
        "is_correct": true,
        "feedback": "Amazon Comprehend is a managed natural language processing service for analyzing text. It can detect insights such as dominant language and PII entities, which matches the requirements for English and Spanish plain-text messages.",
        "feedback_zh": "Amazon Comprehend 是一項用於分析文字的託管自然語言處理（NLP）服務。它可以偵測主要語言（dominant language）與 PII 實體等洞察，完全符合英文與西班牙文純文字訊息的需求。"
      },
      {
        "letter": "B",
        "text": "Use Amazon Textract to analyze each message and extract form fields for downstream redaction.",
        "text_zh": "使用 Amazon Textract 分析每則訊息並擷取表單欄位以供下游遮罩處理。",
        "is_correct": false,
        "feedback": "Amazon Textract is designed to extract text and structured data from documents such as forms and tables. The input in this scenario is already plain text, and the required tasks are language identification and PII detection rather than document extraction.",
        "feedback_zh": "Amazon Textract 專為從文件（例如表單與表格）中擷取文字與結構化資料而設計。本情境的輸入已經是純文字，且所需任務是語言識別與 PII 偵測，而非文件文字擷取。"
      },
      {
        "letter": "C",
        "text": "Use Amazon Transcribe to process each message and create a transcript with speaker labels.",
        "text_zh": "使用 Amazon Transcribe 處理每則訊息並建立包含說話者標籤的逐字稿。",
        "is_correct": false,
        "feedback": "Amazon Transcribe converts spoken audio into text and supports transcription-related features. The messages are already stored as text, so creating transcripts from audio does not address the language and PII analysis requirements.",
        "feedback_zh": "Amazon Transcribe 用於將語音音訊轉換為文字並支援轉錄相關功能。由於訊息已經儲存為文字，從音訊建立逐字稿無法解決語言與 PII 分析需求。"
      },
      {
        "letter": "D",
        "text": "Use Amazon Rekognition to inspect each message and detect moderation labels before routing.",
        "text_zh": "使用 Amazon Rekognition 檢查每則訊息並在路由前偵測內容審核標籤（moderation labels）。",
        "is_correct": false,
        "feedback": "Amazon Rekognition analyzes images and videos for visual content such as objects, faces, text in images, and unsafe content. The scenario requires analysis of plain-text chat messages, so an image and video analysis service is not appropriate.",
        "feedback_zh": "Amazon Rekognition 用於分析影像與影片中的視覺內容，例如物件、人臉、圖片中的文字與不當內容。本情境需要分析純文字聊天訊息，因此影像與影片分析服務並不適用。"
      }
    ],
    "correct_answers": [
      "A"
    ],
    "explanation": "Amazon Comprehend is the best fit when the source data is text and the task is to extract natural language insights. For this workflow, the important distinction is that the team does not need to train a custom NLP model or first convert another media type into text. Comprehend provides managed text analysis capabilities such as dominant language detection and PII entity detection for supported text inputs, which downstream jobs can use for filtering, reporting, or additional governance steps.\n\nThe other managed AI services solve different input and task problems. Amazon Textract extracts text and structure from scanned documents, forms, and tables, but it is not the right starting point for plain-text chat messages. Amazon Rekognition is for image and video analysis, and Amazon Transcribe is for speech-to-text conversion. For more information, see the Amazon Comprehend documentation on Insights [https://docs.aws.amazon.com/comprehend/latest/dg/concepts-insights.html], the Amazon Textract overview [https://docs.aws.amazon.com/textract/latest/dg/what-is.html], the Amazon Rekognition overview [https://docs.aws.amazon.com/rekognition/latest/dg/what-is.html], and the Amazon Transcribe overview [https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html].",
    "explanation_zh": "當來源資料為文字且任務是擷取自然語言洞察時，Amazon Comprehend 是最佳選擇。在此工作流程中，關鍵在於團隊不需要自行訓練自訂 NLP 模型，也不需要先將其他媒體格式轉換為文字。Comprehend 針對支援的文字輸入提供託管文字分析能力，包含主要語言偵測（dominant language detection）與 PII 實體偵測，下游作業可直接利用這些結果進行篩選、報表分析或進一步的治理步驟。\n\n其他託管 AI 服務解決的是不同輸入類型與任務問題：Amazon Textract 用於從掃描文件、表單與表格中擷取文字與結構，不適合用於純文字聊天訊息；Amazon Rekognition 適用於影像與影片分析；Amazon Transcribe 則用於語音轉文字。詳細資訊請參閱 Amazon Comprehend Insights [https://docs.aws.amazon.com/comprehend/latest/dg/concepts-insights.html]、Amazon Textract overview [https://docs.aws.amazon.com/textract/latest/dg/what-is.html]、Amazon Rekognition overview [https://docs.aws.amazon.com/rekognition/latest/dg/what-is.html] 及 Amazon Transcribe overview [https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是辨識各類 AWS 託管 AI 服務的適用資料模態與任務。情境輸入為英/西文純文字，需求為語言偵測與 PII 識別，且要求最少自訂 ML 開發，直接對應 Amazon Comprehend。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Amazon Comprehend 是全託管 NLP 服務，內建主要語言偵測、PII 實體偵測、情緒與關鍵字分析；無需訓練即可直接處理純文字訊息，完全符合需求。"
        },
        {
          "letter": "B",
          "purpose": "Amazon Textract 用於從掃描文件、PDF、表單與表格中執行 OCR 並擷取結構化資料；不適用於已經是純文字的聊天訊息語意或 PII 分析。"
        },
        {
          "letter": "C",
          "purpose": "Amazon Transcribe 是語音轉文字（ASR）服務，用於將音訊轉為逐字稿並標記說話者；本題來源已是純文字，不適用。"
        },
        {
          "letter": "D",
          "purpose": "Amazon Rekognition 是電腦視覺服務，用於分析圖片與影片中的物件、人臉與不當內容；無法用來分析純文字聊天訊息。"
        }
      ]
    }
  },
  {
    "id": 19,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "An e-discovery software team's ML engineers are preparing legal contract excerpts to train a model that extracts the parties, effective dates, governing-law jurisdictions, and payment amounts from each document. The training labels must identify the exact words or phrases that contain each value, not only the document's overall category.\n\nWhich annotation approach should the team use?",
    "question_zh": "某電子證據探索（e-discovery）軟體團隊的 ML 工程師正在準備法律合約節錄，以訓練一個模型來從每份文件中擷取立約方、生效日期、準據法管轄地以及付款金額。訓練標籤必須標明包含每個數值的確切字詞或片語，而不只是整份文件的類別。\n\n團隊應該採用哪種標註（annotation）方法？",
    "options": [
      {
        "letter": "A",
        "text": "Draw bounding boxes around rendered document regions that contain clauses.",
        "text_zh": "在算繪後的文件頁面上，於包含條款的區域周圍繪製邊界框（bounding boxes）。",
        "is_correct": false,
        "feedback": "Bounding boxes are appropriate when the model needs visual locations in an image or rendered page. The requirement is to identify exact text spans and entity types, not to localize larger visual regions.",
        "feedback_zh": "邊界框適用於模型需要辨識影像或算繪頁面中視覺位置的情境。本題需求是識別確切的文字片段（text spans）與實體類型，而非定位較大的視覺區域。"
      },
      {
        "letter": "B",
        "text": "Assign one primary document category based on the contract's business purpose.",
        "text_zh": "根據合約的商業用途，為整份文件指派一個主要文件類別。",
        "is_correct": false,
        "feedback": "This approach describes text classification, which labels a whole document or passage. It would not identify the exact words or phrases that contain the extracted values.",
        "feedback_zh": "此方法屬於文字分類（text classification），會對整份文件或段落貼上標籤，但無法指出包含擷取數值的確切字詞或片語。"
      },
      {
        "letter": "C",
        "text": "Assign all applicable topic labels to the document without marking spans.",
        "text_zh": "為文件指派所有適用的主題標籤，但不標記文字片段。",
        "is_correct": false,
        "feedback": "This approach describes multi-label classification, where several labels can apply to the same item. It can indicate topics present in a document, but it does not teach a model where entities appear in the text.",
        "feedback_zh": "此方法屬於多標籤分類（multi-label classification），同一個項目可套用多個標籤。它能指出文件中出現的主題，但無法教導模型實體在文字中的確切位置。"
      },
      {
        "letter": "D",
        "text": "Tag each relevant text span with the entity type that the span represents.",
        "text_zh": "將每個相關的文字片段（text span）標記為該片段所代表的實體類型。",
        "is_correct": true,
        "feedback": "This is the correct approach because the model needs to learn which words or phrases correspond to specific entity types. Named entity recognition annotations identify spans in text and label them as entities such as organizations, dates, locations, or amounts.",
        "feedback_zh": "這是正確的方法，因為模型需要學習哪些字詞或片語對應到特定的實體類型。命名實體辨識（Named Entity Recognition, NER）標註會在文字中標記片段，並將其標示為組織、日期、地點或金額等實體。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "For this labeling task, the important distinction is the unit being labeled. Document classification labels the entire document, multi-label classification assigns multiple document-level tags, and object detection labels visual regions. The requirement is different: each relevant phrase in the contract must be tagged with what that phrase represents.\n\nNamed entity recognition is the annotation pattern that fits this need. Annotators mark spans of text and assign entity classes, so a model can learn that a particular phrase is a party name, date, jurisdiction, or payment amount. This kind of training data is useful when the goal is structured extraction from unstructured text rather than routing, categorization, or visual detection.\n\nHuman labeling workflows should also include clear instructions and quality checks so annotators mark spans consistently. Amazon SageMaker Ground Truth documentation describes human-in-the-loop labeling concepts, input and output data, and annotation consolidation in labeling workflows: Overview of SageMaker Ground Truth human-in-the-loop labeling [https://docs.aws.amazon.com/sagemaker/latest/dg/sms.html] and Annotation consolidation [https://docs.aws.amazon.com/sagemaker/latest/dg/sms-annotation-consolidation.html].",
    "explanation_zh": "在此標註任務中，關鍵區別在於「被標註的單位」。文件分類標註的是整份文件，多標籤分類為整份文件指派多個文件層級的標籤，而物件偵測則是標註視覺區域。本題的需求不同：合約中的每個相關片語都必須標上該片語所代表的意義。\n\n命名實體辨識（Named Entity Recognition, NER）正是符合此需求的標註模式。標註員在文字中劃出片段（spans）並指派實體類別，讓模型能學會特定片語代表立約方名稱、日期、管轄地或付款金額。當目標是從非結構化文字中進行結構化資訊擷取，而非文件路由、分類或視覺偵測時，這類訓練資料最為有用。\n\n人工標註工作流程也應包含清楚的標註指南與品質檢查，確保標註員能一致地標記文字片段。Amazon SageMaker Ground Truth 文件說明了人機協作（human-in-the-loop）標註概念、輸入與輸出資料，以及標註整合（annotation consolidation）：Overview of SageMaker Ground Truth human-in-the-loop labeling [https://docs.aws.amazon.com/sagemaker/latest/dg/sms.html] 與 Annotation consolidation [https://docs.aws.amazon.com/sagemaker/latest/dg/sms-annotation-consolidation.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是根據 NLP 任務目標選擇正確的資料標註類型。情境要求從合約文字中抽取出具體字詞/片語（立約方、日期、管轄地、金額），屬於命名實體辨識（NER）而非文件層級分類或視覺定位。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "邊界框（Bounding boxes）用於電腦視覺的物件偵測任務，標記圖片中的空間位置；不適用於純文字精確片語的實體擷取。"
        },
        {
          "letter": "B",
          "purpose": "單標籤文字分類（Single-label text classification）為整份文件指定一個類別；無法標示文件內具體欄位字詞的位置與類型。"
        },
        {
          "letter": "C",
          "purpose": "多標籤文字分類（Multi-label classification）允許為整份文件套用多個主題標籤；同樣缺少文字片段（span）層級的位置標註。"
        },
        {
          "letter": "D",
          "purpose": "命名實體辨識（NER）標註透過標記特定文字片段並賦予實體類型，讓模型學會抽取出結構化資訊；完全符合本題抽取合約欄位的要求。"
        }
      ]
    }
  },
  {
    "id": 20,
    "domain": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A precision agriculture startup's ML team trains crop disease classifiers in Amazon SageMaker AI. Each training run logs parameters, loss metrics, and model artifacts in MLflow. A recent audit found that the team could not consistently prove which artifact and evaluation metrics were approved before each production deployment. The team wants to keep experiment tracking and add a repeatable approval gate for future releases.\n\nWhich solution will meet these requirements?",
    "question_zh": "某精準農業新創公司的 ML 團隊在 Amazon SageMaker AI 中訓練作物病害分類器。每次訓練執行都會在 MLflow 中記錄參數、損失指標與模型構件（artifacts）。近期的稽核發現，團隊無法一致地證明每次正式環境部署前究竟核准了哪個構件與評估指標。團隊希望保留實驗追蹤功能，並為未來的發布新增可重複執行的核准關卡（approval gate）。\n\n哪種解決方案能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Register the selected MLflow model in SageMaker Model Registry, attach evaluation metadata, and let CI/CD deploy only approved versions.",
        "text_zh": "將選定的 MLflow 模型註冊至 SageMaker Model Registry、附加評估中繼資料，並讓 CI/CD 僅部署已核准的版本。",
        "is_correct": true,
        "feedback": "This solution keeps MLflow for experiment tracking while using SageMaker Model Registry to manage deployable model versions. Model Registry supports model metadata, approval status, and CI/CD promotion patterns that help establish an auditable release process.",
        "feedback_zh": "此解決方案保留了 MLflow 進行實驗追蹤，同時使用 SageMaker Model Registry 來管理可部署的模型版本。Model Registry 支援模型中繼資料、核准狀態與 CI/CD 推升模式，有助於建立可稽核的發布流程。"
      },
      {
        "letter": "B",
        "text": "Package the selected MLflow artifact with the endpoint container image, tag the image with the run ID, and deploy the newest image tag.",
        "text_zh": "將選定的 MLflow 構件封裝進端點容器映像檔中、以執行 ID 標記映像檔，並部署最新的映像檔標籤。",
        "is_correct": false,
        "feedback": "Container image tags can help identify serving code, but they are not a governed model-version catalog with approval status. This approach also mixes model artifact versioning with image release management, which makes audits harder when models and containers change independently.",
        "feedback_zh": "容器映像檔標籤有助於識別推論程式碼，但並非具備核准狀態的受控模型版本目錄。此做法還會將模型構件版本控制與映像檔發布管理混在一起，當模型與容器各自獨立變更時會讓稽核變得更困難。"
      },
      {
        "letter": "C",
        "text": "Create a new SageMaker endpoint for each MLflow run, compare runtime metrics in CloudWatch, and route all traffic to the best endpoint.",
        "text_zh": "為每次 MLflow 執行建立一個新的 SageMaker 端點，在 CloudWatch 中比較執行時期指標，並將所有流量導向表現最佳的端點。",
        "is_correct": false,
        "feedback": "Separate endpoints can help test deployed candidates, but endpoints are not the right system of record for model lineage or release approval. Runtime metrics in CloudWatch do not prove which predeployment evaluation results were reviewed and approved.",
        "feedback_zh": "獨立端點有助於測試已部署的候選模型，但端點不是記錄模型譜系（lineage）或發布核准的正確系統。CloudWatch 中的執行時期指標無法證明部署前曾審查並核准了哪些評估結果。"
      },
      {
        "letter": "D",
        "text": "Copy the selected MLflow artifact to a timestamped Amazon S3 prefix, record metrics in a spreadsheet, and deploy the newest S3 object.",
        "text_zh": "將選定的 MLflow 構件複製到帶有時間戳記的 Amazon S3 前綴、在試算表中記錄指標，並部署最新的 S3 物件。",
        "is_correct": false,
        "feedback": "Amazon S3 can store model artifacts, but timestamped prefixes and spreadsheets do not provide a managed approval workflow or reliable model release history. This is a manual tracking pattern that is prone to drift between the artifact, metrics, and deployed endpoint.",
        "feedback_zh": "Amazon S3 可以儲存模型構件，但時間戳記前綴與試算表無法提供託管的核准工作流程或可靠的模型發布歷史。這是容易出錯的手動追蹤模式，容易導致構件、指標與實際部署端點之間產生落差。"
      }
    ],
    "correct_answers": [
      "A"
    ],
    "explanation": "SageMaker Model Registry provides a managed place to catalog model versions, associate metadata such as evaluation results, track approval status, and connect approved versions to deployment automation. MLflow on SageMaker AI is useful for tracking experiments, parameters, metrics, and artifacts, but the release process still needs a governed registry when the question asks for repeatable production promotion and audits.\n\nThe practical pattern is to keep MLflow as the experiment-tracking system, then register the selected model version in Model Registry with the relevant metrics and metadata. A CI/CD workflow can then use the model version's approval status as a promotion gate, so deployment depends on an explicit release decision rather than on whichever file, endpoint, or image tag appears newest. For more information, see Overview of SageMaker Model Registry capabilities [https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html] and Register MLflow models with SageMaker Model Registry [https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow-track-experiments-model-registration.html].",
    "explanation_zh": "SageMaker Model Registry 提供託管的模型版本目錄，可關聯評估結果等中繼資料、追蹤核准狀態（approval status），並將已核准的版本銜接至部署自動化流程。SageMaker AI 上的 MLflow 非常適合追蹤實驗、參數、指標與構件，但當題目要求可重複的正式環境推升與稽核能力時，發布流程仍需要受控的模型註冊表。\n\n實務上的標準模式是保留 MLflow 作為實驗追蹤系統，接著將選定的模型版本連同相關指標與中繼資料註冊到 Model Registry。CI/CD 工作流程隨後即可將模型版本的核准狀態作為推升關卡，使部署取決於明確的發布決策，而不是看哪個檔案、端點或映像檔標籤最新。詳細資訊請參閱 Overview of SageMaker Model Registry capabilities [https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html] 與 Register MLflow models with SageMaker Model Registry [https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow-track-experiments-model-registration.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是 MLOps 中「實驗追蹤（MLflow）」與「模型治理/發布核准（SageMaker Model Registry）」的職責分工。情境要求保留 MLflow 實驗追蹤，同時為 CI/CD 建立可稽核、可重複的模型核准關卡。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "SageMaker Model Registry 專門負責模型版本目錄、附加評估指標、管理核准狀態（Approved/Pending）並觸發 CI/CD 部署；與 MLflow 搭配可完美建立可稽核的發布流程。"
        },
        {
          "letter": "B",
          "purpose": "將模型打包進 Docker 映像檔並用 tag 管理，會耦合模型與推論程式碼版本，且缺乏內建的評估指標紀錄與發布核准狀態，不利稽核。"
        },
        {
          "letter": "C",
          "purpose": "為每次訓練建端點並用 CloudWatch 比較，不僅成本高昂，且 CloudWatch 屬於執行時期監控，無法作為部署前評估審查與核准的稽核依據。"
        },
        {
          "letter": "D",
          "purpose": "用 S3 時間戳記搭配人工試算表追蹤缺乏自動化治理與核准工作流程，極易發生人工疏失與版本不一致，無法滿足稽核需求。"
        }
      ]
    }
  },
  {
    "id": 21,
    "domain": "Domain 2: ML Model and Foundation Model (FM) Development",
    "type": "multi-select",
    "select_count": 2,
    "question": "An online education provider's AI platform team is choosing a foundation model for a tutoring assistant. The assistant will answer course questions from prompts that include retrieved lesson context. The team has a representative prompt dataset and wants to choose the model that provides the best quality for the expected operating cost before releasing the assistant.\n\nWhich TWO actions should the team take?",
    "question_zh": "某線上教育業者的 AI 平台團隊正在為家教助理選擇基礎模型（FM）。該助理將依據包含檢索課程上下文的提示詞來回答課程問題。團隊擁有一組具代表性的提示詞資料集，希望在發布助理之前，選出在預期營運成本下能提供最佳品質的模型。\n\n團隊應該採取哪兩項行動？（選擇兩項）",
    "options": [
      {
        "letter": "A",
        "text": "Run Amazon Bedrock Model Evaluations to compare the candidate FMs on the team’s prompt dataset.",
        "text_zh": "執行 Amazon Bedrock Model Evaluations，在團隊的提示詞資料集上比較各候選 FM。",
        "is_correct": true,
        "feedback": "Amazon Bedrock Model Evaluations can assess foundation model behavior against a prompt dataset by using automated metrics, human evaluation, or LLM-as-a-judge methods. This action helps the team compare models on workload-specific quality dimensions instead of relying only on generic results.",
        "feedback_zh": "Amazon Bedrock Model Evaluations 可使用自動化指標、人工評估或 LLM-as-a-judge 方法，針對提示詞資料集評估基礎模型的表現。這項做法能幫助團隊依特定工作負載的品質維度比較模型，而不是僅仰賴通用結果。"
      },
      {
        "letter": "B",
        "text": "Apply Amazon Bedrock Guardrails to each FM, then use blocked responses as the only quality metric.",
        "text_zh": "對每個 FM 套用 Amazon Bedrock Guardrails，並將被阻擋的回覆數量作為唯一的品質指標。",
        "is_correct": false,
        "feedback": "Amazon Bedrock Guardrails are runtime safeguards that enforce policies such as safety controls and denied topics. Guardrails do not replace model evaluation across correctness, relevance, helpfulness, or other quality dimensions.",
        "feedback_zh": "Amazon Bedrock Guardrails 是執行時期防護機制，用來強制執行安全控制與禁止主題等政策。Guardrails 無法取代對正確性、相關性、實用性或其他品質維度的模型評估。"
      },
      {
        "letter": "C",
        "text": "Use token counting with expected context and response limits to estimate inference cost for each FM.",
        "text_zh": "搭配預期的上下文與回覆長度上限進行 Token 計算（token counting），以估算每個 FM 的推論成本。",
        "is_correct": true,
        "feedback": "Foundation model inference cost is driven largely by input and output tokens, and retrieved context can materially increase token usage. Estimating token usage lets the team compare quality scores against expected cost and make a price-performance decision.",
        "feedback_zh": "基礎模型的推論成本主要由輸入與輸出 Token 數量決定，而檢索到的上下文會顯著增加 Token 用量。估算 Token 用量可讓團隊將品質分數與預期成本進行對照，做出性價比（price-performance）決策。"
      },
      {
        "letter": "D",
        "text": "Choose the FM with the highest public benchmark score, then measure cost after production release.",
        "text_zh": "選擇公開基準測試（public benchmark）分數最高的 FM，並在正式環境發布後再衡量成本。",
        "is_correct": false,
        "feedback": "Public benchmarks can be useful for initial screening, but they might not reflect the team’s prompt format, retrieval context, or tutoring quality requirements. Deferring cost analysis until after release does not meet the need to choose based on expected operating cost before deployment.",
        "feedback_zh": "公開基準測試適合用於初步篩選，但未必能反映團隊的提示詞格式、檢索上下文或家教品質需求。將成本分析延後到發布後，也不符合在部署前依預期營運成本做選擇的需求。"
      },
      {
        "letter": "E",
        "text": "Compare each generated answer with a reference by exact string match, then promote the cheapest FM.",
        "text_zh": "透過完全字串比對（exact string match）將每個生成答案與參考答案比較，然後推升最便宜的 FM。",
        "is_correct": false,
        "feedback": "Exact string matching is brittle for generative AI because acceptable answers can use different wording while preserving the same meaning. Choosing only the cheapest model ignores whether the model satisfies the workload’s quality requirements.",
        "feedback_zh": "完全字串比對在生成式 AI 中非常脆弱，因為可接受的答案常會使用不同措辭來表達相同含義。僅選擇最便宜的模型則忽略了模型是否滿足工作負載的品質要求。"
      }
    ],
    "correct_answers": [
      "A",
      "C"
    ],
    "explanation": "For a GenAI application, model selection should be based on workload-specific evaluation and cost analysis together. Amazon Bedrock Model Evaluations can compare candidate foundation models against the team’s own prompts by using programmatic evaluation, human evaluation, or LLM-as-a-judge approaches, as described in Amazon Bedrock model evaluation [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html].\n\nCost is not separate from evaluation for foundation models. Prompts, conversation history, retrieved context, and response length all contribute tokens, so token estimates help the team understand whether a higher-scoring model is worth its higher operating cost. The goal is a price-performance decision, not simply choosing the largest model or the cheapest model.\n\nGuardrails are important runtime controls, but they enforce policy during application flow rather than measuring overall model capability. Public leaderboards and exact string comparisons are also incomplete: leaderboards might not match the tutoring workload, and exact string checks are too rigid for valid paraphrases. Bedrock evaluation metrics such as correctness, completeness, helpfulness, and relevance are examples of quality dimensions that can be considered, as shown in Model evaluation metrics for Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-metrics.html].",
    "explanation_zh": "針對生成式 AI 應用程式，模型選擇應同時基於「特定工作負載的評估」與「成本分析」。Amazon Bedrock Model Evaluations 可以使用程式化評估、人工評估或 LLM-as-a-judge 方法，針對團隊自己的提示詞資料集比較候選基礎模型，詳見 Amazon Bedrock model evaluation [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html]。\n\n對基礎模型而言，成本與評估密不可分。提示詞、對話歷史、檢索上下文與回覆長度都會消耗 Token，因此估算 Token 用量有助於團隊判斷高分模型是否值得其較高的營運成本。目標是做出最佳性價比決策，而非單純挑選最大或最便宜的模型。\n\nGuardrails 是重要的執行時期控制機制，但它們是在應用程式流程中強制執行政策，而非衡量整體模型能力。公開排行榜與完全字串比對同樣不完整：排行榜未必符合家教工作負載，而完全字串比對對合法的同義改寫過於僵化。Bedrock 評估指標（如正確性、完整性、實用性與相關性）正是可考量的品質維度範例，請參閱 Model evaluation metrics for Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-metrics.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是基礎模型（FM）選型時的「品質評估」與「性價比（成本）分析」。情境要求在發布前使用自有代表性提示詞資料集與檢索上下文，選出兼顧品質與預期營運成本的最佳模型。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Amazon Bedrock Model Evaluations 允許在自有資料集上透過自動指標、人工或 LLM-as-a-judge 比較候選 FM；直接滿足針對特定工作負載評估品質的需求。"
        },
        {
          "letter": "B",
          "purpose": "Amazon Bedrock Guardrails 用於執行時期安全政策過濾（如敏感詞、禁止主題）；無法衡量回答的正確性與教學品質，不能當作模型選型評估工具。"
        },
        {
          "letter": "C",
          "purpose": "Token 計算（含檢索上下文與輸出上限）用來精準預估各 FM 的推論費用；搭配品質評估結果即可在發布前做出最佳性價比決策。"
        },
        {
          "letter": "D",
          "purpose": "公開基準測試僅供初步參考，不代表特定 RAG 教學情境的實際表現；且上線後才算成本違背了發布前評估預期成本的條件。"
        },
        {
          "letter": "E",
          "purpose": "完全字串比對對開放式生成答案過於嚴苛（同義不同字會誤判錯誤），且盲目選最便宜的模型無法保證回答品質。"
        }
      ]
    }
  },
  {
    "id": 22,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "An insurance underwriting analytics team standardizes claim risk features in Amazon SageMaker Feature Store. The team produces transformed feature records every hour and needs analysts to query historical feature values with Amazon Athena. The team wants to avoid maintaining a separate Hive metastore or running crawlers for these feature records. The team does not need low-latency feature lookups for real-time inference.\n\nWhich approach should the team use?",
    "question_zh": "某保險核保分析團隊在 Amazon SageMaker Feature Store 中標準化理賠風險特徵。該團隊每小時產生一次轉換後的特徵紀錄，並需要分析師使用 Amazon Athena 查詢歷史特徵值。團隊希望避免為這些特徵紀錄維護獨立的 Hive metastore 或執行 Crawler，且不需要用於即時推論的低延遲特徵查詢。\n\n團隊應該採用哪種方法？",
    "options": [
      {
        "letter": "A",
        "text": "Create the feature group with only an online store, ingest the transformed records, and query the feature records by using Athena through a JDBC connection.",
        "text_zh": "建立僅包含線上儲存區（online store）的特徵群組，匯入轉換後的紀錄，並透過 JDBC 連線使用 Athena 查詢特徵紀錄。",
        "is_correct": false,
        "feedback": "An online store is intended for low-latency record retrieval by applications, not historical analytical querying with Athena. This approach also omits the S3-backed offline store that supports batch access patterns.",
        "feedback_zh": "線上儲存區專為應用程式的低延遲紀錄檢索而設計，不適合搭配 Athena 進行歷史分析查詢。此做法也遺漏了支援批次存取模式的 S3 離線儲存區。"
      },
      {
        "letter": "B",
        "text": "Stream the transformed records to Amazon Data Firehose, deliver them to Amazon S3, and query the delivered objects with Athena after creating an external table.",
        "text_zh": "將轉換後的紀錄串流至 Amazon Data Firehose、傳遞至 Amazon S3，並在建立外部資料表後使用 Athena 查詢傳遞的物件。",
        "is_correct": false,
        "feedback": "Amazon Data Firehose is useful for managed delivery to destinations such as Amazon S3, but this approach does not ingest the features into a Feature Store feature group. It also requires separate table setup for Athena rather than using the Feature Store offline store integration.",
        "feedback_zh": "Amazon Data Firehose 適合將資料託管傳遞至 Amazon S3 等目的地，但此做法並未將特徵匯入 Feature Store 特徵群組。此外，它還需要為 Athena 額外設定資料表，而非利用 Feature Store 離線儲存區的原生整合。"
      },
      {
        "letter": "C",
        "text": "Create the feature group with an offline store in Amazon S3, ingest the transformed records, and query the automatically created AWS Glue Data Catalog table with Athena.",
        "text_zh": "建立在 Amazon S3 中具有離線儲存區（offline store）的特徵群組，匯入轉換後的紀錄，並使用 Athena 查詢自動建立的 AWS Glue Data Catalog 資料表。",
        "is_correct": true,
        "feedback": "This approach matches a batch analytics workload that needs historical feature values rather than real-time feature retrieval. SageMaker Feature Store can use an offline store in Amazon S3, and the offline store is designed for access by tools such as Athena through catalog metadata.",
        "feedback_zh": "此方法符合需要歷史特徵值而非即時特徵檢索的批次分析工作負載。SageMaker Feature Store 可在 Amazon S3 中使用離線儲存區，且該離線儲存區專為透過中繼資料目錄供 Athena 等工具存取而設計。"
      },
      {
        "letter": "D",
        "text": "Store the transformed records directly in Amazon S3, run an AWS Glue crawler on the bucket, and query the crawler-created table with Athena instead.",
        "text_zh": "將轉換後的紀錄直接儲存在 Amazon S3 中、對該儲存貯體執行 AWS Glue Crawler，並改用 Athena 查詢 Crawler 建立的資料表。",
        "is_correct": false,
        "feedback": "This approach can make S3 data queryable in Athena, but it bypasses SageMaker Feature Store. The requirement is to standardize features in Feature Store and avoid maintaining separate catalog discovery for the feature records.",
        "feedback_zh": "此方法雖能讓 S3 資料可供 Athena 查詢，但繞過了 SageMaker Feature Store。本題要求在 Feature Store 中標準化特徵，並避免為特徵紀錄維護獨立的目錄探索（Crawler）流程。"
      }
    ],
    "correct_answers": [
      "C"
    ],
    "explanation": "SageMaker Feature Store supports different access patterns for feature data. The online store is for low-latency access to current feature values, while the offline store stores historical feature records in Amazon S3 for training, batch analysis, and queries from tools such as Athena.\n\nFor an hourly batch feature workflow that does not need real-time inference lookups, the offline store is the better fit. It preserves historical feature values and integrates with the AWS Glue Data Catalog so analytics tools can discover and query the feature data without a separately managed crawler workflow. This is the practical tradeoff: the team gives up the fast application lookup pattern of the online store because the stated requirement is historical analytics, not serving-time retrieval.\n\nStoring data directly in S3 or using Amazon Data Firehose can support data lake ingestion, but those choices do not meet the requirement to ingest into SageMaker Feature Store. Creating only an online store also misses the Athena-oriented batch access pattern. For more information, see the SageMaker documentation for Amazon SageMaker Feature Store [https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html] and ingesting data into Feature Store [https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-ingest-data.html].",
    "explanation_zh": "SageMaker Feature Store 支援不同的特徵資料存取模式：線上儲存區（online store）用於低延遲存取最新的特徵值；離線儲存區（offline store）則將歷史特徵紀錄儲存在 Amazon S3 中，供模型訓練、批次分析以及 Athena 等工具查詢。\n\n針對每小時一次的批次特徵工作流程且不需要即時推論查詢的情況，離線儲存區是更合適的選擇。它會保留歷史特徵值，並自動與 AWS Glue Data Catalog 整合，讓分析工具無需額外管理 Crawler 流程即可探索並查詢特徵資料。這正是實務上的取捨：因為需求是歷史分析而非推論時期檢索，團隊可以省去線上儲存區的快速查詢功能。\n\n將資料直接存入 S3 或透過 Amazon Data Firehose 雖能支援資料湖匯入，但不符合將特徵匯入 SageMaker Feature Store 的要求；只建立線上儲存區則無法滿足 Athena 的批次歷史查詢模式。詳細資訊請參閱 Amazon SageMaker Feature Store [https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html] 與 ingesting data into Feature Store [https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-ingest-data.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是 Amazon SageMaker Feature Store 的 Online Store 與 Offline Store 差異，以及 Offline Store 自動整合 AWS Glue Data Catalog 的特性。情境需要儲存於 Feature Store、保留歷史特徵供 Athena 查詢、無需即時低延遲，且避免自行維護 metastore 或 Glue Crawler。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Feature Store Online Store 僅保存最新特徵值並提供毫秒級低延遲查詢（給即時推論使用）；不保存完整歷史紀錄，也不適合用 Athena 做批次歷史分析。"
        },
        {
          "letter": "B",
          "purpose": "Amazon Data Firehose 用於串流資料寫入 S3；繞過了 SageMaker Feature Store 的標準化要求，且需要自行建立外部資料表供 Athena 查詢。"
        },
        {
          "letter": "C",
          "purpose": "Feature Store Offline Store 將歷史特徵以 Parquet 格式存於 S3，並自動建立與更新 AWS Glue Data Catalog 資料表；完美支援 Athena 直接查詢且無需 Crawler。"
        },
        {
          "letter": "D",
          "purpose": "直接存 S3 並執行 AWS Glue Crawler 雖可讓 Athena 查詢，但完全未使用 SageMaker Feature Store，且違反了避免執行 Crawler 的限制。"
        }
      ]
    }
  },
  {
    "id": 23,
    "domain": "Domain 2: ML Model and Foundation Model (FM) Development",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "An aerospace maintenance vendor's AI team is building a retrieval-augmented generation assistant on Amazon Bedrock. The assistant answers technician questions by using approved service manuals as external context. Technicians must be able to verify which manual excerpts influenced each generated answer before they act on the response. The team does not need visibility into model weights or token probabilities.\n\nWhich action should the AI engineer take to help explain each generated answer?",
    "question_zh": "某航太維修供應商的 AI 團隊正在 Amazon Bedrock 上建置一個檢索增強生成（RAG）助理。該助理使用經核准的維修手冊作為外部上下文來回答技師的問題。技師在依據回覆採取行動之前，必須能夠驗證是哪些手冊節錄影響了每次生成的答案。團隊不需要檢視模型權重或 Token 機率。\n\nAI 工程師應該採取哪項行動來協助解釋每個生成的答案？",
    "options": [
      {
        "letter": "A",
        "text": "Run Amazon Bedrock Model Evaluations with BERTScore to compare responses with technician-written answers.",
        "text_zh": "使用 BERTScore 執行 Amazon Bedrock Model Evaluations，將回覆與技師撰寫的答案進行比較。",
        "is_correct": false,
        "feedback": "BERTScore is useful for evaluating semantic similarity between generated text and reference text. However, this approach evaluates model quality across prompts and does not show which manual excerpts supported a specific runtime answer.",
        "feedback_zh": "BERTScore 適用於評估生成文字與參考文字之間的語意相似度。然而，此方法是跨提示詞評估整體模型品質，無法顯示在執行時期究竟是哪些手冊節錄支撐了特定答案。"
      },
      {
        "letter": "B",
        "text": "Use Amazon Bedrock Knowledge Bases to retrieve manual passages and include source citations in the response.",
        "text_zh": "使用 Amazon Bedrock Knowledge Bases 檢索手冊段落，並在回覆中包含來源引用（source citations）。",
        "is_correct": true,
        "feedback": "This option is correct because a knowledge base can retrieve relevant source chunks for a prompt and use those chunks as context for generation. Returning the sources with the answer helps technicians understand which documents influenced the generated output.",
        "feedback_zh": "此選項正確，因為 Knowledge Base 可以針對提示詞檢索相關的來源區塊（chunks），並將這些區塊作為生成時的上下文。將來源隨同答案一起回傳，能幫助技師瞭解是哪些文件影響了生成輸出。"
      },
      {
        "letter": "C",
        "text": "Compute ROUGE-L scores for each answer to compare sequence overlap with technician-written references.",
        "text_zh": "為每個答案計算 ROUGE-L 分數，以比較與技師撰寫參考答案之間的序列重疊度。",
        "is_correct": false,
        "feedback": "ROUGE-L measures overlap based on the longest common subsequence between generated and reference text. This metric can help evaluate summarization quality, but it does not provide source attribution for an individual generated answer.",
        "feedback_zh": "ROUGE-L 衡量生成文字與參考文字之間的最長共同子序列重疊度。這項指標有助於評估摘要品質，但無法為單一生成答案提供來源歸屬（source attribution）。"
      },
      {
        "letter": "D",
        "text": "Apply Amazon Bedrock Guardrails for each request to filter unsafe topics and sensitive information.",
        "text_zh": "對每個請求套用 Amazon Bedrock Guardrails，以過濾不安全主題與敏感資訊。",
        "is_correct": false,
        "feedback": "Guardrails help enforce runtime safety policies such as content filtering, denied topics, and sensitive-information controls. Guardrails do not explain which retrieved documents or passages influenced a generated answer.",
        "feedback_zh": "Guardrails 用於強制執行執行時期的安全政策，例如內容過濾、禁止主題與敏感資訊控制。Guardrails 並不能解釋是哪些檢索到的文件或段落影響了生成的答案。"
      }
    ],
    "correct_answers": [
      "B"
    ],
    "explanation": "For a retrieval-augmented generation application, the most useful explanation for many users is often source attribution: showing the retrieved passages that were provided to the foundation model as context. Amazon Bedrock Knowledge Bases can retrieve relevant chunks from configured data sources and use them during generation, so returning citations or source references gives technicians a practical way to verify the answer against approved manuals. See Amazon Bedrock Knowledge Bases retrieval and RetrieveAndGenerate [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html].\n\nEvaluation metrics such as BERTScore and ROUGE-L are useful in development and CI/CD because they compare generated responses against reference outputs. They help measure quality, but they do not explain the evidence behind a single live response. Amazon Bedrock model evaluation can also use judge-based approaches to score generated responses, as described in Amazon Bedrock model evaluation with an LLM-as-a-judge [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html].\n\nGuardrails address a different requirement: enforcing responsible AI policies at runtime. They can filter or block content, but they are not a replacement for citations when users need to verify the retrieved facts that influenced an answer.",
    "explanation_zh": "對於檢索增強生成（RAG）應用程式而言，對使用者最有價值的可解釋性（explanation）往往是來源歸屬（source attribution）：顯示提供給基礎模型作為上下文的檢索段落。Amazon Bedrock Knowledge Bases 可以從設定好的資料來源中檢索相關區塊並在生成時使用，因此回傳引用（citations）或來源參考能讓技師以務實的方式，對照核准手冊來驗證答案。請參閱 Amazon Bedrock Knowledge Bases retrieval and RetrieveAndGenerate [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html]。\n\nBERTScore 與 ROUGE-L 等評估指標在開發與 CI/CD 階段很有用，因為它們會將生成回覆與參考輸出進行比對，協助衡量品質，但無法解釋單一即時回覆背後的依據。Amazon Bedrock 模型評估也支援使用評審模型（judge-based）為生成回覆評分，詳見 Amazon Bedrock model evaluation with an LLM-as-a-judge [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html]。\n\nGuardrails 解決的則是另一種需求：在執行時期強制執行負責任 AI 政策。它可以過濾或阻擋內容，但當使用者需要驗證影響答案的檢索事實時，無法取代來源引用。",
    "ai_summary": {
      "key_points": "本題核心考點是 RAG 系統中的「來源歸屬與可解釋性（Citations / Source Attribution）」。情境要求讓技師能驗證每次即時回答所依據的維修手冊段落，且不需要深入模型內部權重或機率。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "BERTScore 搭配 Bedrock Model Evaluations 用於開發階段評估語意相似度；無法在執行時期標示單次回答引用了哪段手冊。"
        },
        {
          "letter": "B",
          "purpose": "Amazon Bedrock Knowledge Bases（透過 RetrieveAndGenerate API）會自動檢索相關文件區塊並於回覆中附帶來源引用（citations）；直接滿足技師查核依據的需求。"
        },
        {
          "letter": "C",
          "purpose": "ROUGE-L 是評估摘要或文字生成與參考答案重疊度的離線指標；無法提供即時回覆的文件來源歸屬。"
        },
        {
          "letter": "D",
          "purpose": "Amazon Bedrock Guardrails 負責執行時期的安全過濾與合規控管（如敏感資訊遮罩）；不提供檢索來源的引用與解釋功能。"
        }
      ]
    }
  },
  {
    "id": 24,
    "domain": "Domain 4: Operating, Monitoring, and Securing ML and AI Solutions",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "An electric utility's customer operations team uses an Amazon Bedrock generative AI assistant to summarize outage reports and draft customer notifications. Most requests involve short, standardized outage updates, but some requests require detailed reasoning about unusual restoration plans. The team currently sends every request to its highest-capability FM. Latency must remain suitable for an interactive application, and the team wants to reduce inference spend without changing the user workflow.\n\nWhich solution will meet these requirements MOST cost-effectively?",
    "question_zh": "某電力公司的客戶營運團隊使用 Amazon Bedrock 生成式 AI 助理來摘要停電報告並草擬客戶通知。大多數請求都是簡短、標準化的停電更新，但部分請求需要針對異常復電計畫進行細緻推理。團隊目前將所有請求都傳送至能力最強的 FM。延遲必須維持在適合互動式應用程式的水準，且團隊希望在不改變使用者工作流程的情況下降低推論支出。\n\n哪種解決方案能以最具成本效益的方式滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Move Amazon Bedrock invocations to batch processing and return generated notifications after each scheduled batch job finishes.",
        "text_zh": "將 Amazon Bedrock 呼叫移至批次處理（batch processing），並在每次排程批次作業完成後回傳生成的通知。",
        "is_correct": false,
        "feedback": "Batch processing can reduce cost for non-interactive workloads that can wait for asynchronous completion. This assistant must remain suitable for interactive use, so scheduled batch completion does not meet the latency requirement.",
        "feedback_zh": "批次處理能為可等待非同步完成的非互動式工作負載節省成本。但此助理必須維持適合互動使用的回應速度，因此排程批次完成不符合延遲需求。"
      },
      {
        "letter": "B",
        "text": "Use Amazon Bedrock intelligent prompt routing to send routine prompts to a lower-cost FM and complex prompts to a stronger FM.",
        "text_zh": "使用 Amazon Bedrock 智慧提示路由（intelligent prompt routing），將例行提示傳送至較低成本的 FM，並將複雜提示傳送至較強的 FM。",
        "is_correct": true,
        "feedback": "This option is correct because it matches model capability to request complexity instead of using the most expensive model for every request. The assistant can preserve quality for difficult cases while reducing spend on routine prompts that do not need the strongest FM.",
        "feedback_zh": "此選項正確，因為它能依據請求複雜度匹配合適的模型能力，而不是對每個請求都使用最昂貴的模型。助理既能為困難案例維持高品質，又能針對不需要最強 FM 的例行提示降低支出。"
      },
      {
        "letter": "C",
        "text": "Purchase Amazon Bedrock Provisioned Throughput for the strongest FM and continue sending every assistant request to that FM.",
        "text_zh": "為最強的 FM 購買 Amazon Bedrock Provisioned Throughput，並繼續將所有助理請求傳送至該 FM。",
        "is_correct": false,
        "feedback": "Provisioned Throughput can be appropriate for steady, high-volume workloads that need consistent performance. However, continuing to use the strongest FM for every request does not reduce unnecessary model usage for routine prompts.",
        "feedback_zh": "Provisioned Throughput 適用於需要穩定效能的高流量常態工作負載。然而，繼續將所有請求都交給最強的 FM，並無法減少例行提示所造成的不必要高階模型消耗。"
      },
      {
        "letter": "D",
        "text": "Enable Amazon Bedrock prompt caching for all assistant requests and continue using the strongest FM for every request.",
        "text_zh": "為所有助理請求啟用 Amazon Bedrock 提示快取（prompt caching），並繼續對每個請求使用最強的 FM。",
        "is_correct": false,
        "feedback": "Prompt caching can help when requests reuse the same prompt prefix and the selected model and API support caching. However, continuing to use the strongest FM for all routine and complex requests misses the larger cost optimization opportunity in this scenario.",
        "feedback_zh": "當請求重複使用相同的提示前綴，且所選模型與 API 支援快取時，提示快取能帶來幫助。但繼續對所有例行與複雜請求都使用最強的 FM，錯失了本情境中最大的成本最佳化機會。"
      }
    ],
    "correct_answers": [
      "B"
    ],
    "explanation": "For FM applications, a practical cost-control pattern is to avoid treating every prompt as if it needs the most capable model. Intelligent prompt routing, also called tiered model usage, sends simpler requests to a lower-cost model and reserves a stronger model for prompts that require more reasoning or higher quality. This works well when the workload has a mix of routine and difficult requests, because the application can reduce average token cost without forcing users into a different workflow.\n\nProvisioned Throughput changes the capacity and performance economics for a selected model, but it does not by itself reduce waste if every request still goes to the largest model. Batch processing is useful when latency is not important, but an interactive assistant usually needs near-real-time responses. Prompt caching can be a useful complementary optimization for repeated prompt prefixes, but it is not a substitute for choosing an appropriately sized model for each request.\n\nAmazon Bedrock provides intelligent prompt routing for optimizing quality and cost among models, as described in Amazon Bedrock intelligent prompt routing [https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html]. For broader cost and capacity tradeoffs, see Amazon Bedrock capacity and performance options [https://docs.aws.amazon.com/bedrock/latest/userguide/capacity-limits-cost-optimization.html].",
    "explanation_zh": "在 FM 應用程式中，一個非常實用的成本控制模式是避免將每個提示都視為需要能力最強的模型。智慧提示路由（Intelligent prompt routing，又稱分層模型使用 tiered model usage）會將較簡單的請求導向較低成本的模型，並將較強的模型保留給需要更深入推理或更高品質的提示。當工作負載混合了例行性與高難度請求時，此做法特別有效，因為應用程式能在不強迫使用者改變工作流程的情況下降低平均 Token 成本。\n\nProvisioned Throughput 改變的是單一選定模型的容量與效能計費模式，但如果所有請求仍送往最大的模型，本身並不會消除浪費。批次處理適用於不在意延遲的情境，但互動式助理通常需要近即時回應。提示快取對於重複的提示前綴是很好的互補最佳化手段，但無法取代為不同請求選擇合適規模的模型。\n\nAmazon Bedrock 提供智慧提示路由以在多個模型間最佳化品質與成本，詳見 Amazon Bedrock intelligent prompt routing [https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html]。如需瞭解更廣泛的成本與容量取捨，請參閱 Amazon Bedrock capacity and performance options [https://docs.aws.amazon.com/bedrock/latest/userguide/capacity-limits-cost-optimization.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是 Amazon Bedrock 的生成式 AI 成本最佳化策略。情境具有「大量簡單例行請求＋少量複雜推理請求」、「需維持互動式低延遲」與「不改變使用者流程」三大特徵，最佳解法為智慧提示路由（Intelligent Prompt Routing）。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Amazon Bedrock Batch Inference 適用於非即時、大量離線推論以換取折扣；但無法滿足互動式應用程式的低延遲要求。"
        },
        {
          "letter": "B",
          "purpose": "Amazon Bedrock Intelligent Prompt Routing 會自動依提示複雜度將請求動態分流至同系列中較便宜或較強的 FM；兼顧即時低延遲、高品質與最高成本效益。"
        },
        {
          "letter": "C",
          "purpose": "Provisioned Throughput 用於為穩定高吞吐工作負載保留專屬算力與效能保障；但所有簡單請求仍用最貴模型並不能從根本減少算力浪費。"
        },
        {
          "letter": "D",
          "purpose": "Prompt Caching 用於快取重複出現的長提示前綴以節省輸入 Token 費用與延遲；雖可輔助省錢，但無法解決簡單請求過度使用高階模型的根本問題。"
        }
      ]
    }
  },
  {
    "id": 25,
    "domain": "Domain 2: ML Model and Foundation Model (FM) Development",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A robotics manufacturer’s ML team is training a deep neural network in Amazon SageMaker AI to classify sensor sequences. The training loss and validation loss remain nearly flat after many steps. The team suspects that gradients or weights might be unstable, but the training instances show normal CPU, GPU, memory, and disk utilization. Which action should the team take to investigate the convergence issue?",
    "question_zh": "某機器人製造商的 ML 團隊正在 Amazon SageMaker AI 中訓練一個深度神經網路，以分類感測器序列資料。經過許多訓練步驟後，訓練損失（training loss）與驗證損失（validation loss）仍幾乎呈現持平狀態。團隊懷疑梯度（gradients）或權重（weights）可能不穩定，但訓練執行個體顯示 CPU、GPU、記憶體與磁碟使用率皆正常。團隊應該採取哪項行動來調查此收斂問題？",
    "options": [
      {
        "letter": "A",
        "text": "Use Amazon CloudWatch to graph CPU, GPU, memory, and disk utilization and configure alarms for the training job.",
        "text_zh": "使用 Amazon CloudWatch 繪製 CPU、GPU、記憶體與磁碟使用率圖表，並為訓練作業設定警示（alarms）。",
        "is_correct": false,
        "feedback": "CloudWatch is appropriate for infrastructure and system monitoring during training. The scenario already states that those resource metrics appear normal, and CloudWatch does not provide the model-internal gradient and weight visualizations needed for this investigation.",
        "feedback_zh": "CloudWatch 適合在訓練期間監控基礎設施與系統指標。然而情境已明確指出這些資源指標皆正常，且 CloudWatch 無法提供本次調查所需的模型內部梯度與權重視覺化資訊。"
      },
      {
        "letter": "B",
        "text": "Use SageMaker Debugger built-in rules as the go-forward tool to detect convergence failures in new training jobs.",
        "text_zh": "將 SageMaker Debugger 內建規則作為未來首選工具，用來偵測新訓練作業中的收斂失敗問題。",
        "is_correct": false,
        "feedback": "SageMaker Debugger historically provided rules for training issues, but it is now in maintenance mode and should not be the go-forward choice for new debugging workflows. Current workflows should use tools such as TensorBoard for model internals, MLflow for experiment tracking, and CloudWatch for infrastructure metrics.",
        "feedback_zh": "SageMaker Debugger 過去曾提供偵測訓練問題的規則，但目前已進入維護模式（maintenance mode），不應作為新除錯工作流程的首選工具。現行工作流程應使用 TensorBoard 檢視模型內部狀態、MLflow 追蹤實驗，以及 CloudWatch 監控基礎設施指標。"
      },
      {
        "letter": "C",
        "text": "Use TensorBoard on SageMaker AI to inspect loss curves, gradient distributions, and weight histograms during training.",
        "text_zh": "使用 SageMaker AI 上的 TensorBoard，在訓練期間檢視損失曲線、梯度分佈與權重直方圖。",
        "is_correct": true,
        "feedback": "This option is correct because TensorBoard is designed to visualize model-training internals, including scalar loss curves and distributions for gradients and weights. These views help the team investigate whether the model is failing to learn because of issues such as unstable gradients or ineffective weight updates.",
        "feedback_zh": "此選項正確，因為 TensorBoard 專為視覺化模型訓練內部狀態而設計，包括純量損失曲線以及梯度與權重的分佈。這些檢視能協助團隊調查模型是否因梯度不穩定或權重更新無效等問題而無法學習。"
      },
      {
        "letter": "D",
        "text": "Use SageMaker AI with MLflow to compare run parameters, artifacts, lineage, and scalar loss metrics across experiments.",
        "text_zh": "在 SageMaker AI 中搭配使用 MLflow，以跨實驗比較執行參數、構件、譜系與純量損失指標。",
        "is_correct": false,
        "feedback": "MLflow is useful for experiment tracking, reproducibility, and comparing scalar metrics across runs. However, MLflow alone is not the best fit when the team specifically needs to inspect gradient distributions and weight histograms inside the training process.",
        "feedback_zh": "MLflow 適用於實驗追蹤、可重現性以及跨次執行比較純量指標。然而，當團隊明確需要深入檢視訓練過程中的梯度分佈與權重直方圖時，單靠 MLflow 並非最佳選擇。"
      }
    ],
    "correct_answers": [
      "C"
    ],
    "explanation": "When a model is not converging, the first step is to separate infrastructure symptoms from model-training symptoms. Normal CPU, GPU, memory, and disk utilization reduces the likelihood that the flat loss curves are caused by a resource bottleneck, so the team should inspect the training dynamics inside the model.\n\nTensorBoard on SageMaker AI is the best fit for visualizing scalars, gradients, weights, and related training behavior. Loss curves show whether learning is progressing, while gradient distributions and weight histograms can reveal deeper issues such as vanishing gradients, exploding gradients, or ineffective updates. For more information, see SageMaker AI with TensorBoard [https://docs.aws.amazon.com/sagemaker/latest/dg/tensorboard-on-sagemaker.html] and SageMaker AI overview of debugging model performance and convergence issues [https://docs.aws.amazon.com/sagemaker/latest/dg/train-debug-and-improve-model-performance.html].\n\nMLflow, CloudWatch, and TensorBoard are complementary rather than interchangeable. MLflow helps compare experiments, parameters, metrics, and artifacts across runs, while CloudWatch focuses on infrastructure metrics and alarms. SageMaker Debugger is a less appropriate go-forward choice for new workflows because current exam guidance treats its historical responsibilities as covered by MLflow, TensorBoard, and CloudWatch.",
    "explanation_zh": "當模型無法收斂時，第一步是將基礎設施症狀與模型訓練本身症狀區分開來。正常的 CPU、GPU、記憶體與磁碟使用率降低了損失曲線持平是由資源瓶頸所引起的可能性，因此團隊應該深入檢視模型內部的訓練動態。\n\nSageMaker AI 上的 TensorBoard 是視覺化純量指標、梯度、權重及相關訓練行為的最佳工具。損失曲線能顯示學習是否有進展，而梯度分佈與權重直方圖則能揭露更深層的問題，例如梯度消失（vanishing gradients）、梯度爆炸（exploding gradients）或無效的權重更新。詳細資訊請參閱 SageMaker AI with TensorBoard [https://docs.aws.amazon.com/sagemaker/latest/dg/tensorboard-on-sagemaker.html] 與 SageMaker AI overview of debugging model performance and convergence issues [https://docs.aws.amazon.com/sagemaker/latest/dg/train-debug-and-improve-model-performance.html]。\n\nMLflow、CloudWatch 與 TensorBoard 是互補而非互相取代的工具：MLflow 協助跨執行比較實驗、參數、指標與構件；CloudWatch 專注於基礎設施指標與警示；而 SageMaker Debugger 已不再是新工作流程的推薦首選，現行考試指引將其過往職責劃分由 MLflow、TensorBoard 與 CloudWatch 分擔。",
    "ai_summary": {
      "key_points": "本題核心考點是區分訓練期間的三種監控/除錯工具（TensorBoard、MLflow、CloudWatch），並留意 SageMaker Debugger 已進入維護模式。情境中硬體資源正常但 loss 停滯，懷疑梯度與權重異常，因此需使用 TensorBoard 深入檢視模型內部張量分佈。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Amazon CloudWatch 用於監控系統與硬體層級指標（CPU/GPU/記憶體/磁碟）及設定警示；本題硬體使用率已正常，且無法觀察梯度與權重。"
        },
        {
          "letter": "B",
          "purpose": "SageMaker Debugger 曾用於規則式訓練除錯，但現已處於維護模式，不再是 AWS 推薦的新工作流程首選工具。"
        },
        {
          "letter": "C",
          "purpose": "SageMaker AI 上的 TensorBoard 專門用於視覺化模型訓練內部動態，包含損失曲線、梯度分佈與權重直方圖；精準解決排查梯度不穩定與不收斂的需求。"
        },
        {
          "letter": "D",
          "purpose": "MLflow 專長於跨多次實驗追蹤超參數、純量指標、構件與譜系；不適合用來深度視覺化單次訓練中的梯度與權重直方圖。"
        }
      ]
    }
  },
  {
    "id": 26,
    "domain": "Domain 4: Operating, Monitoring, and Securing ML and AI Solutions",
    "type": "multi-select",
    "select_count": 2,
    "question": "A public radio network's ML platform team runs Amazon SageMaker AI endpoints for audio classification and uses Amazon Bedrock models for transcript summarization. The workloads have predictable recurring usage, but recent experiments caused several requests for larger service capacity. Finance wants the team to find savings opportunities for recurring ML usage and keep capacity growth aligned with approved operational limits. Which actions should the ML engineer take? (Select TWO)",
    "question_zh": "某公共廣播電台網路的 ML 平台團隊執行 Amazon SageMaker AI 端點以進行音訊分類，並使用 Amazon Bedrock 模型進行逐字稿摘要。這些工作負載具有可預測的週期性用量，但近期的實驗引發了多次調高服務容量的請求。財務部門希望團隊為週期性 ML 用量尋找節省成本的機會，並確保容量成長符合經核准的營運上限。ML 工程師應該採取哪兩項行動？（選擇兩項）",
    "options": [
      {
        "letter": "A",
        "text": "Use Amazon CloudWatch dashboards to group endpoint CPU metrics and purchase commitments based only on utilization graphs.",
        "text_zh": "使用 Amazon CloudWatch 儀表板將端點 CPU 指標分組，並僅依據使用率圖表購買承諾方案。",
        "is_correct": false,
        "feedback": "CloudWatch is useful for monitoring operational metrics such as latency, errors, invocations, and resource utilization. CPU graphs alone do not provide the cost and usage analysis needed to evaluate savings commitments.",
        "feedback_zh": "CloudWatch 適合監控延遲、錯誤、呼叫次數與資源使用率等營運指標。單憑 CPU 圖表並無法提供評估節省承諾方案所需的成本與用量分析。"
      },
      {
        "letter": "B",
        "text": "Use AWS Service Quotas to review applied quotas and request SageMaker AI or Bedrock quota changes only when justified.",
        "text_zh": "使用 AWS Service Quotas 檢視已套用的配額，並僅在有充分理由時才申請 SageMaker AI 或 Bedrock 的配額變更。",
        "is_correct": true,
        "feedback": "Service Quotas helps teams view applied quota values, understand capacity limits, and manage quota increase requests. This supports operational guardrails for growth, although it is not a substitute for a budget that measures dollar spend.",
        "feedback_zh": "Service Quotas 能協助團隊檢視已套用的配額數值、瞭解容量上限並管理配額調升申請。這支援了容量成長的營運防護機制，儘管它不能取代衡量金額支出的預算（Budget）。"
      },
      {
        "letter": "C",
        "text": "Use AWS CloudTrail Insights to detect unusual API write activity and calculate discounts for recurring inference traffic.",
        "text_zh": "使用 AWS CloudTrail Insights 偵測異常的 API 寫入活動，並為週期性推論流量計算折扣。",
        "is_correct": false,
        "feedback": "CloudTrail Insights is useful for detecting unusual account activity patterns in management events. It does not calculate cost savings opportunities or provide Savings Plans recommendations for ML workloads.",
        "feedback_zh": "CloudTrail Insights 適用於偵測管理事件中的異常帳戶活動模式。它無法計算成本節省機會，也不會為 ML 工作負載提供 Savings Plans 建議。"
      },
      {
        "letter": "D",
        "text": "Use AWS Cost Explorer to analyze usage trends and review Savings Plans recommendations for recurring SageMaker AI usage.",
        "text_zh": "使用 AWS Cost Explorer 分析用量趨勢，並檢視週期性 SageMaker AI 用量的 Savings Plans 建議。",
        "is_correct": true,
        "feedback": "Cost Explorer is appropriate for analyzing cost and usage patterns over time and forecasting spend. For predictable recurring usage, Savings Plans recommendations can help evaluate whether a commitment could reduce compute costs.",
        "feedback_zh": "Cost Explorer 適合分析長期成本與用量模式並預測支出。針對可預測的週期性用量，Savings Plans 建議能協助評估購買承諾是否能降低運算成本。"
      },
      {
        "letter": "E",
        "text": "Use AWS Config rules to enforce monthly spend limits and automatically approve larger SageMaker AI endpoint quotas.",
        "text_zh": "使用 AWS Config 規則強制執行每月支出上限，並自動核准較大的 SageMaker AI 端點配額。",
        "is_correct": false,
        "feedback": "AWS Config records resource configurations and evaluates resources against compliance rules. It does not enforce monthly cost limits or automatically approve service quota changes for SageMaker AI endpoints.",
        "feedback_zh": "AWS Config 用於記錄資源組態並依據合規規則評估資源。它無法強制執行每月成本上限，也不會自動核准 SageMaker AI 端點的服務配額變更。"
      }
    ],
    "correct_answers": [
      "B",
      "D"
    ],
    "explanation": "Cost optimization for ML operations starts with measuring actual usage and spend before changing infrastructure. AWS Cost Explorer helps teams analyze trends, filter and group costs, forecast future usage, and evaluate savings opportunities such as Savings Plans for predictable recurring usage. This fits a workload with steady SageMaker AI endpoint usage better than making commitment decisions from operational metrics alone.\n\nService Quotas is the right tool for capacity governance. Quotas do not directly cap dollars, but they help control how much service capacity can be consumed before someone requests an increase. For SageMaker AI and Amazon Bedrock, reviewing applied quotas and approving increases only when utilization and business need justify them helps prevent uncontrolled growth while still allowing normal operations.\n\nCloudWatch, CloudTrail, and AWS Config remain important operational and governance services, but they solve different problems. CloudWatch monitors workload health, CloudTrail records API activity, and AWS Config tracks configuration and compliance state. None of those services replaces Cost Explorer for cost trend analysis or Service Quotas for service capacity controls. For more information, see AWS Cost Explorer [https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html], AWS Service Quotas [https://docs.aws.amazon.com/servicequotas/latest/userguide/intro.html], Amazon Bedrock quotas [https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html], and Amazon SageMaker AI quotas [https://docs.aws.amazon.com/sagemaker/latest/dg/regions-quotas.html].",
    "explanation_zh": "ML 維運的成本最佳化始於在調整基礎設施前先量測實際用量與支出。AWS Cost Explorer 協助團隊分析趨勢、篩選與分組成本、預測未來用量，並針對可預測的週期性用量評估 Savings Plans 等節省機會。這比僅憑營運指標來決定購買承諾更適合穩定的 SageMaker AI 端點工作負載。\n\nAWS Service Quotas 則是容量治理的正確工具。配額雖然不會直接限制花費金額，但能控制在有人申請調升之前最多可消耗多少服務容量。針對 SageMaker AI 與 Amazon Bedrock，檢視已套用的配額並僅在使用率與業務需求皆合理時才核准調升，有助於防止容量失控成長，同時維持正常營運。\n\nCloudWatch、CloudTrail 與 AWS Config 雖然也是重要的維運與治理服務，但解決的是不同問題：CloudWatch 監控工作負載健康度，CloudTrail 記錄 API 活動，AWS Config 追蹤資源組態與合規狀態。這些服務皆無法取代 Cost Explorer 的成本趨勢分析或 Service Quotas 的服務容量控管。詳細資訊請參閱 AWS Cost Explorer [https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html]、AWS Service Quotas [https://docs.aws.amazon.com/servicequotas/latest/userguide/intro.html]、Amazon Bedrock quotas [https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html] 及 Amazon SageMaker AI quotas [https://docs.aws.amazon.com/sagemaker/latest/dg/regions-quotas.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是 ML 維運中的「成本最佳化（FinOps）」與「服務容量治理」。情境有兩大需求：為可預測的週期性 SageMaker 用量尋找省錢方案（AWS Cost Explorer + Savings Plans 建議），以及控管服務容量成長不超出核准上限（AWS Service Quotas）。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Amazon CloudWatch 用於監控端點效能與資源使用率（CPU、延遲、錯誤數）；缺乏計費與折扣模型，不能單靠 CPU 圖表決定購買承諾方案。"
        },
        {
          "letter": "B",
          "purpose": "AWS Service Quotas 用於集中檢視與管理各服務（SageMaker、Bedrock）的容量上限與配額調升申請；能有效控制容量成長符合核准的營運限額。"
        },
        {
          "letter": "C",
          "purpose": "AWS CloudTrail Insights 用於偵測異常的帳戶 API 管理活動（資安與稽核）；與成本折扣計算或 Savings Plans 無關。"
        },
        {
          "letter": "D",
          "purpose": "AWS Cost Explorer 用於分析歷史支出與用量趨勢，並提供 SageMaker Savings Plans 購買建議；完全符合為週期性 ML 用量尋找節省機會的需求。"
        },
        {
          "letter": "E",
          "purpose": "AWS Config 用於記錄資源組態變更與檢查合規性；不能用來設定每月花費預算上限（那是 AWS Budgets 的功能），也不會自動核准服務配額。"
        }
      ]
    }
  },
  {
    "id": 27,
    "domain": "Domain 4: Operating, Monitoring, and Securing ML and AI Solutions",
    "type": "multi-select",
    "select_count": 2,
    "question": "A pharmaceutical research lab's AI platform team runs a production summarization service as Amazon ECS tasks on EC2 instances. The service calls Amazon Bedrock by using a long-term Bedrock API key that is embedded in the task definition environment variables. The same ECS cluster hosts several unrelated backend services. A security scan reports the exposed bearer token, and the service starts receiving access denied errors after the IAM permissions of the IAM user associated with the long-term Bedrock API key are reduced.\n\nWhich TWO actions should the team take to remediate the issue while maintaining least privilege?",
    "question_zh": "某製藥研究實驗室的 AI 平台團隊以 Amazon ECS 任務的方式，在 EC2 執行個體上執行一個正式環境的摘要服務。該服務透過嵌入於任務定義環境變數中的長期 Amazon Bedrock API 金鑰來呼叫 Amazon Bedrock。同一個 ECS 叢集還託管了多個不相關的後端服務。安全性掃描報告指出該 Bearer Token 已外洩，且在與該長期 Bedrock API 金鑰關聯的 IAM 使用者權限遭縮減後，服務開始收到存取遭拒（Access Denied）錯誤。\n\n團隊應該採取哪兩項行動來修復此問題，同時維持最小權限原則（Least Privilege）？",
    "options": [
      {
        "letter": "A",
        "text": "Remove the embedded API key and protect any remaining application secrets with AWS Secrets Manager.",
        "text_zh": "移除嵌入的 API 金鑰，並使用 AWS Secrets Manager 保護任何剩餘的應用程式機密資訊。",
        "is_correct": true,
        "feedback": "This option is correct because bearer tokens and other credentials should not be hard-coded in source code, container images, or task definitions. AWS Secrets Manager is appropriate for protecting application secrets that still need to be retrieved at runtime.",
        "feedback_zh": "此選項正確，因為 Bearer Token 與其他憑證不應硬編碼在原始碼、容器映像檔或任務定義中。AWS Secrets Manager 適合用來保護仍需在執行時期擷取的應用程式機密資訊。"
      },
      {
        "letter": "B",
        "text": "Generate a long-term Amazon Bedrock API key from an administrator IAM user and redeploy the task.",
        "text_zh": "從管理員 IAM 使用者產生新的長期 Amazon Bedrock API 金鑰並重新部署任務。",
        "is_correct": false,
        "feedback": "This option is incorrect because a long-term API key is intended for exploration or development rather than production workloads. Creating the key from an administrator IAM user also broadens the blast radius if the bearer token is exposed again.",
        "feedback_zh": "此選項錯誤，因為長期 API 金鑰是供探索或開發用途，而非用於正式環境工作負載。從管理員 IAM 使用者建立金鑰也會在 Bearer Token 再次外洩時擴大影響範圍（Blast Radius）。"
      },
      {
        "letter": "C",
        "text": "Enable CloudTrail Insights for Amazon Bedrock management events and continue using the existing key.",
        "text_zh": "為 Amazon Bedrock 管理事件啟用 CloudTrail Insights，並繼續使用現有的金鑰。",
        "is_correct": false,
        "feedback": "This option is incorrect because CloudTrail and CloudTrail Insights help with auditing and anomaly detection, not with replacing unsafe credentials. Continuing to use the exposed key leaves the production service dependent on a bearer token and does not address least privilege.",
        "feedback_zh": "此選項錯誤，因為 CloudTrail 與 CloudTrail Insights 有助於稽核與異常偵測，無法取代不安全的憑證。繼續使用已外洩的金鑰會讓正式服務依然依賴 Bearer Token，且無法解決最小權限問題。"
      },
      {
        "letter": "D",
        "text": "Replace the Amazon Bedrock API key with an ECS task role that grants only required Bedrock actions.",
        "text_zh": "以僅授予必要 Bedrock 動作的 ECS Task Role 取代 Amazon Bedrock API 金鑰。",
        "is_correct": true,
        "feedback": "This option is correct because production AWS workloads should use IAM roles and temporary credentials instead of Bedrock API keys. An ECS task role scopes permissions to the specific task, which better supports least privilege than credentials shared across the cluster.",
        "feedback_zh": "此選項正確，因為 AWS 上的正式環境工作負載應使用 IAM 角色與臨時憑證，而非 Bedrock API 金鑰。ECS Task Role 可將權限限定於特定任務，相較於跨叢集共用的憑證，更能落實最小權限原則。"
      },
      {
        "letter": "E",
        "text": "Attach Amazon Bedrock invoke permissions to the ECS container instance profile for the shared cluster.",
        "text_zh": "將 Amazon Bedrock 叫用權限附加至共用叢集的 ECS 容器執行個體設定檔（Container Instance Profile）。",
        "is_correct": false,
        "feedback": "This option is incorrect because the EC2 instance profile is used by the ECS agent and applies at the container instance level. Granting application permissions there can expose permissions to multiple services on the shared cluster and does not provide per-task least privilege.",
        "feedback_zh": "此選項錯誤，因為 EC2 執行個體設定檔是由 ECS 代理程式使用並套用於容器執行個體層級。在此授予應用程式權限可能會將權限暴露給共用叢集上的多個服務，無法提供任務層級的最小權限。"
      }
    ],
    "correct_answers": [
      "A",
      "D"
    ],
    "explanation": "For a production application running on AWS, the safer pattern is to rely on IAM roles with temporary credentials rather than embedding an Amazon Bedrock API key. Bedrock API keys are bearer-token-style credentials, so anyone who obtains the key can use it within the permissions associated with that key. Replacing the key with an ECS task role gives the application only the Bedrock permissions it needs, and removing the embedded key addresses the immediate secret exposure.\n\nThe distinction between an ECS task role and an EC2 instance profile matters in shared clusters. The instance profile supports the ECS agent and host-level interactions, while the task role is the application identity for a specific task. Putting Bedrock permissions on the instance profile would make the permission boundary coarser and could grant access to unrelated workloads on the same cluster.\n\nCloudTrail remains useful during the investigation because it can show Bedrock API activity and the identities making requests, but auditing does not substitute for credential remediation. The team should use CloudTrail to verify what happened and to monitor future use, while changing the application to use a least-privilege runtime identity. For related AWS guidance, see Amazon Bedrock IAM troubleshooting [https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_troubleshoot.html] and Logging Amazon Bedrock API calls with AWS CloudTrail [https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html].",
    "explanation_zh": "對於在 AWS 上執行的正式環境應用程式，更安全的做法是依賴具備臨時憑證的 IAM 角色，而非嵌入 Amazon Bedrock API 金鑰。Bedrock API 金鑰屬於 Bearer Token 形式的憑證，任何取得該金鑰的人都能在該金鑰關聯的權限範圍內使用它。以 ECS Task Role 取代金鑰可讓應用程式僅擁有必要的 Bedrock 權限，而移除嵌入的金鑰則能解決立即性的機密外洩問題。\n\n在共用叢集中，區分 ECS Task Role 與 EC2 Instance Profile 至關重要。Instance Profile 支援 ECS 代理程式與主機層級的互動，而 Task Role 則是特定任務的應用程式身分。將 Bedrock 權限放在 Instance Profile 上會使權限邊界過於寬鬆，並可能將存取權授予同一叢集上不相關的工作負載。\n\nCloudTrail 在事件調查期間仍然很有用，因為它可以顯示 Bedrock API 活動以及發出請求的身分，但稽核不能取代憑證修復。團隊應使用 CloudTrail 來驗證發生了什麼事並監控未來的使用情況，同時將應用程式改為使用符合最小權限的執行時期身分。相關 AWS 指引請參閱 Amazon Bedrock IAM 疑難排解 [https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_troubleshoot.html] 以及使用 AWS CloudTrail 記錄 Amazon Bedrock API 呼叫 [https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html]。",
    "ai_summary": {
      "key_points": "本題核心考點為 AWS 正式環境中 Amazon Bedrock 的安全認證最佳實務與 ECS 權限邊界隔離。關鍵情境是共用 ECS 叢集（EC2 啟動類型）發生嵌入長期 API 金鑰外洩與權限過大/縮減問題，必須在維持最小權限（Least Privilege）下修復憑證管理。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "AWS Secrets Manager 用於安全儲存、輪替與在執行時期擷取應用程式機密。移除硬編碼金鑰並改以 Secrets Manager 管理剩餘機密，直接消除外洩風險，符合題意。"
        },
        {
          "letter": "B",
          "purpose": "長期 Amazon Bedrock API 金鑰適合開發或測試快速驗證，不建議用於正式環境；以管理員 IAM 使用者產生更違反最小權限原則，不適合本題。"
        },
        {
          "letter": "C",
          "purpose": "CloudTrail Insights 用於偵測 AWS 帳戶中異常的管理寫入 API 活動，屬於稽核與監控工具，無法修復已外洩的憑證或落實最小權限，不適合本題。"
        },
        {
          "letter": "D",
          "purpose": "ECS Task Role 為個別 ECS 任務提供 IAM 臨時憑證與細粒度權限隔離。用它取代 API 金鑰可確保只有該摘要任務能存取所需 Bedrock API，完全符合題意。"
        },
        {
          "letter": "E",
          "purpose": "ECS Container Instance Profile 是給 EC2 主機上的 ECS 代理程式使用的角色。將應用權限綁在此處會讓同叢集其他不相關服務共享權限，違反最小權限，不適合本題。"
        }
      ]
    }
  },
  {
    "id": 28,
    "domain": "Domain 2: ML Model and Foundation Model (FM) Development",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A municipal permitting office's AI engineering team uses Amazon Bedrock to produce plain-language summaries of zoning decisions. The team has an evaluation dataset that contains representative prompts and expert-written reference summaries. Different phrasings are acceptable if they preserve the same meaning. The team wants to baseline the approved release and automatically detect semantic quality regressions during prompt or model updates.\n\nWhich solution will meet these requirements?",
    "question_zh": "某市政府核發許可辦公室的 AI 工程團隊使用 Amazon Bedrock 為分區決議（Zoning Decisions）產生淺顯易懂的摘要。團隊擁有一份包含代表性提示（Prompt）與專家撰寫之參考摘要的評估資料集。只要保留相同語意，不同的措辭皆可接受。團隊希望為已核准的版本建立基準（Baseline），並在提示或模型更新期間自動偵測語意品質迴歸（Regression）。\n\n哪個解決方案能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Create a new SageMaker Model Monitor schedule that compares Bedrock prompts with baseline constraints.",
        "text_zh": "建立新的 SageMaker Model Monitor 排程，將 Bedrock 提示與基準約束條件進行比較。",
        "is_correct": false,
        "feedback": "SageMaker Model Monitor is not the recommended new monitoring approach in this exam context. It also does not directly evaluate semantic similarity for an Amazon Bedrock text generation application.",
        "feedback_zh": "在此考試情境下，SageMaker Model Monitor 並非建議的新監控方式，且它也無法直接評估 Amazon Bedrock 文字生成應用程式的語意相似度。"
      },
      {
        "letter": "B",
        "text": "Run ROUGE-2 scoring in the pipeline and require high bigram overlap with each saved answer.",
        "text_zh": "在管線中執行 ROUGE-2 評分，並要求與每個已儲存答案具有高二元語法（Bigram）重疊度。",
        "is_correct": false,
        "feedback": "ROUGE-2 measures overlap of two-word sequences between generated and reference text. It can be useful for some summarization checks, but it is still sensitive to paraphrasing and synonyms when semantic equivalence is the main concern.",
        "feedback_zh": "ROUGE-2 衡量生成文字與參考文字之間連續兩個詞組的重疊度。雖然對部分摘要檢查有幫助，但在以語意等價為主要考量時，仍對改寫與同義詞相當敏感。"
      },
      {
        "letter": "C",
        "text": "Run CI tests that compare each generated answer to the saved answer by exact string matching.",
        "text_zh": "執行 CI 測試，透過精確字串比對（Exact String Matching）將每個生成的答案與已儲存的答案進行比較。",
        "is_correct": false,
        "feedback": "Exact string matching is too brittle for generated summaries because valid answers can use different words and sentence structures. This approach would reject acceptable paraphrases and would not provide a useful semantic performance baseline.",
        "feedback_zh": "精確字串比對對生成式摘要而言過於脆弱，因為正確答案可能使用不同的字詞與句構。此方法會拒絕可接受的改寫，且無法提供有效的語意效能基準。"
      },
      {
        "letter": "D",
        "text": "Run Amazon Bedrock Model Evaluations with BERTScore thresholds against the reference-answer dataset.",
        "text_zh": "使用 Amazon Bedrock Model Evaluations 搭配 BERTScore 閾值，針對參考答案資料集進行評估。",
        "is_correct": true,
        "feedback": "BERTScore compares generated text with reference text by using contextual embeddings, so it is better suited for detecting semantic differences than exact wording differences. Amazon Bedrock Model Evaluations can run a repeatable evaluation dataset and provide scores that can be compared against release thresholds.",
        "feedback_zh": "BERTScore 透過上下文嵌入向量（Contextual Embeddings）比較生成文字與參考文字，因此比精確用字差異更適合偵測語意差異。Amazon Bedrock Model Evaluations 可重複執行評估資料集，並提供可與發佈閾值比較的分數。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "For a generative AI application, a useful performance baseline is often a set of prompts, reference responses, and measured quality scores rather than a fixed expected output string. BERTScore is appropriate when wording can vary because it uses contextual embeddings to compare semantic similarity between the generated response and the reference response.\n\nAmazon Bedrock Model Evaluations supports evaluating foundation model behavior against prompt datasets by using automated, human, or LLM-as-a-judge methods, depending on the test objective. The team can treat the approved release's scores as a baseline and block or investigate future prompt or model updates when scores fall below thresholds. See Amazon Bedrock model evaluation [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html].\n\nExact string matching is an anti-pattern for most GenAI regression testing because the same correct answer can be phrased many ways. ROUGE-style n-gram overlap can be helpful for some text tasks, but it is less reliable when the requirement is preserving meaning rather than preserving word order. SageMaker Model Monitor is also not the right choice for new Bedrock semantic-quality monitoring in this scenario.",
    "explanation_zh": "對於生成式 AI 應用程式，實用的效能基準通常是一組提示、參考回應與量化的品質分數，而非固定的預期輸出字串。當措辭允許變化時，BERTScore 非常適合，因為它使用上下文嵌入向量來比較生成回應與參考回應之間的語意相似度。\n\nAmazon Bedrock Model Evaluations 支援依據測試目標，使用自動化、人工或 LLM-as-a-judge 方法，針對提示資料集評估基礎模型（FM）的行為。團隊可將已核准版本的分數視為基準，並在未來提示或模型更新的分數低於閾值時封鎖或進行調查。請參閱 Amazon Bedrock 模型評估 [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html]。\n\n精確字串比對對大多數 GenAI 迴歸測試而言是一種反模式，因為相同的正確答案可以用多種方式表達。ROUGE 類型的 n-gram 重疊度對某些文字任務有幫助，但在需求是保留意義而非保留詞序時較不可靠。在此情境中，SageMaker Model Monitor 也不是新建 Bedrock 語意品質監控的正確選擇。",
    "ai_summary": {
      "key_points": "本題核心考點為生成式 AI（GenAI）的語意品質基準建立與自動化迴歸測試。關鍵需求是針對 Amazon Bedrock 摘要任務，在允許不同措辭（同義改寫）的前提下，比對參考摘要以自動偵測語意品質退化。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "SageMaker Model Monitor 主要用於監控 SageMaker 端點的結構化資料漂移與模型品質，並非針對 Amazon Bedrock 進行語意相似度評估的適合工具，不符合題意。"
        },
        {
          "letter": "B",
          "purpose": "ROUGE-2 屬於基於字詞 n-gram 重疊度的摘要評估指標，對同義詞與句型改寫敏感，無法準確衡量「措辭不同但語意相同」的需求，不適合本題。"
        },
        {
          "letter": "C",
          "purpose": "精確字串比對（Exact String Matching）用於確定性輸出測試，在非確定性的 GenAI 摘要場景中會誤判合理的改寫，屬於反模式，不適合本題。"
        },
        {
          "letter": "D",
          "purpose": "Amazon Bedrock Model Evaluations 提供可重複的模型基準測試工作流程，搭配使用上下文嵌入向量的 BERTScore 可有效衡量語意相似度並設定閾值，完全符合題意。"
        }
      ]
    }
  },
  {
    "id": 29,
    "domain": "Domain 4: Operating, Monitoring, and Securing ML and AI Solutions",
    "type": "multi-select",
    "select_count": 2,
    "question": "A maritime shipping analytics team runs two Apache Spark workloads on Amazon EMR for ML feature generation. A nightly manifest-normalization workflow launches a transient cluster, writes durable outputs to Amazon S3, and can rerun failed work without missing service-level objectives. A separate analyst cluster stays online during business hours for repeated feature-history queries and has a steady baseline of EC2 usage. The team wants to reduce infrastructure costs by selecting purchasing options without rewriting Spark applications.\n\nWhich TWO actions should the team take?",
    "question_zh": "某海運航運分析團隊在 Amazon EMR 上執行兩個用於 ML 特徵生成的 Apache Spark 工作負載。夜間的艙單標準化工作流程會啟動一個暫時性（Transient）叢集，將持久輸出寫入 Amazon S3，且即使重新執行失敗的工作也不會違反服務水準目標（SLO）。另一個分析師叢集則在營業時間內持續保持上線，供重複的特徵歷史查詢使用，並具有穩定的 EC2 使用基準。團隊希望在不重寫 Spark 應用程式的情況下，透過選擇適當的購買選項來降低基礎架構成本。\n\n團隊應該採取哪兩項行動？",
    "options": [
      {
        "letter": "A",
        "text": "Use On-Demand Instances for transient EMR clusters and only enable auto-termination.",
        "text_zh": "針對暫時性 EMR 叢集使用 On-Demand Instances，且僅啟用自動終止（Auto-termination）。",
        "is_correct": false,
        "feedback": "This option is incorrect because auto-termination helps avoid idle cluster charges after work completes, but it does not reduce the running instance rate. For interruptible transient capacity, Spot task nodes provide a more cost-focused purchasing choice.",
        "feedback_zh": "此選項錯誤，因為自動終止雖有助於避免工作完成後的閒置叢集費用，但不會降低執行中的執行個體費率。對於可中斷的暫時性容量，Spot Task Nodes 是更具成本效益的購買選擇。"
      },
      {
        "letter": "B",
        "text": "Use Reserved Instances for the stable EC2 capacity behind long-running EMR clusters.",
        "text_zh": "針對長期執行 EMR 叢集背後的穩定 EC2 容量使用 Reserved Instances。",
        "is_correct": true,
        "feedback": "This option is correct because the analyst cluster has a predictable baseline of EC2 usage. Reserved Instances are appropriate for long-running clusters where the team expects to keep capacity in use consistently.",
        "feedback_zh": "此選項正確，因為分析師叢集具有可預測的 EC2 使用基準。Reserved Instances 適合團隊預期會持續穩定使用容量的長期執行叢集。"
      },
      {
        "letter": "C",
        "text": "Use Spot Instance task nodes for transient EMR Spark jobs that can rerun failed work.",
        "text_zh": "針對可重新執行失敗工作的暫時性 EMR Spark 作業使用 Spot Instance 任務節點（Task Nodes）。",
        "is_correct": true,
        "feedback": "This option is correct because EMR task nodes can use Spot Instances for temporary capacity. The nightly workflow is transient and can rerun failed work, so interruption risk is acceptable for the cost savings.",
        "feedback_zh": "此選項正確，因為 EMR 任務節點可使用 Spot Instances 作為臨時容量。夜間工作流程屬於暫時性且可重新執行失敗工作，因此為換取成本節省而承擔中斷風險是可以接受的。"
      },
      {
        "letter": "D",
        "text": "Purchase Bedrock Provisioned Throughput for the Spark jobs submitted to EMR.",
        "text_zh": "為提交至 EMR 的 Spark 作業購買 Amazon Bedrock Provisioned Throughput。",
        "is_correct": false,
        "feedback": "This option is incorrect because Bedrock Provisioned Throughput applies to foundation model inference capacity. It does not purchase or discount the EC2 compute that Amazon EMR uses to run Spark workloads.",
        "feedback_zh": "此選項錯誤，因為 Bedrock Provisioned Throughput 適用於基礎模型推論容量，並不購買或折扣 Amazon EMR 用於執行 Spark 工作負載的 EC2 運算資源。"
      },
      {
        "letter": "E",
        "text": "Use Spot Instances for all nodes in the long-running analyst EMR cluster.",
        "text_zh": "在長期執行的分析師 EMR 叢集中，對所有節點皆使用 Spot Instances。",
        "is_correct": false,
        "feedback": "This option is incorrect because Spot capacity is best suited to temporary or interruptible capacity. Using Spot for all nodes in a cluster that must remain available during business hours creates avoidable interruption risk.",
        "feedback_zh": "此選項錯誤，因為 Spot 容量最適合臨時或可中斷的容量。在營業時間內必須保持可用的叢集上全面使用 Spot，會造成可避免的中斷風險。"
      }
    ],
    "correct_answers": [
      "B",
      "C"
    ],
    "explanation": "For ML operations, selecting a purchasing option starts with separating steady baseline usage from interruptible burst capacity. Amazon EMR clusters run on EC2 instances, so a transient Spark workflow that can rerun failed work is a good fit for Spot task nodes, while a long-running cluster with predictable usage is a better fit for a commitment-based purchase such as Reserved Instances. This follows the same cost-optimization mental model AWS describes for ML services: use spare-capacity options for interruptible work, and use commitment purchases when utilization is predictable, as shown in SageMaker AI Managed Spot Training [https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html] and AWS Savings Plans types [https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html].\n\nAuto-termination is still useful for transient EMR clusters, but it only avoids paying for idle time; it does not change the instance purchase rate while the cluster is running. Amazon Bedrock Provisioned Throughput is a purchasing model for foundation model inference capacity, not for Apache Spark jobs on Amazon EMR. Choosing Spot for all capacity in a long-running analyst cluster increases interruption exposure for a workload that needs availability, so it is a poor match for the stated usage pattern.",
    "explanation_zh": "在 ML 維運中，選擇購買選項應先將穩定的基準使用量與可中斷的突發容量分開。Amazon EMR 叢集執行於 EC2 執行個體上，因此可重新執行失敗工作的暫時性 Spark 工作流程非常適合使用 Spot Task Nodes，而使用量可預測的長期執行叢集則更適合採用承諾型購買方案，例如 Reserved Instances。這遵循了 AWS 針對 ML 服務所描述的相同成本最佳化思維：對可中斷工作使用閒置容量選項，並在利用率可預測時使用承諾型購買方案，詳見 SageMaker AI Managed Spot Training [https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html] 與 AWS Savings Plans 類型 [https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html]。\n\n自動終止對暫時性 EMR 叢集仍然很有幫助，但它只能避免支付閒置時間的費用，並不會改變叢集執行期間的執行個體購買費率。Amazon Bedrock Provisioned Throughput 是基礎模型推論容量的購買模式，而非用於 Amazon EMR 上的 Apache Spark 作業。在長期執行的分析師叢集中將所有容量都選用 Spot，會增加需要高可用性工作負載的中斷暴露風險，因此與所述的使用模式不符。",
    "ai_summary": {
      "key_points": "本題核心考點為 Amazon EMR 的 EC2 購買選項與成本最佳化策略。關鍵在於區分兩種工作負載特性：可容忍中斷重跑的「暫時性夜間批次作業」與需要穩定上線的「營業時間長期分析師叢集」，且不可改寫 Spark 程式碼。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "EMR 自動終止（Auto-termination）用於在叢集閒置時自動關閉以省費，但搭配 On-Demand Instances 並無法降低執行期間的單價，省費效果不如 Spot，不適合本題。"
        },
        {
          "letter": "B",
          "purpose": "Reserved Instances（RI）透過長期用量承諾為穩定的 EC2 基準容量提供顯著折扣，非常適合營業時間持續穩定運行的分析師 EMR 叢集，符合題意。"
        },
        {
          "letter": "C",
          "purpose": "EMR Spot Task Nodes（不儲存 HDFS 資料）適合無狀態、可容忍中斷與重試的運算任務。夜間暫時性 Spark 作業可重跑且不影響 SLO，使用 Spot 任務節點最省成本，符合題意。"
        },
        {
          "letter": "D",
          "purpose": "Amazon Bedrock Provisioned Throughput 是用於保留基礎模型推論吞吐量的計費模式，與 EMR/EC2 上的 Spark 運算完全無關，不適合本題。"
        },
        {
          "letter": "E",
          "purpose": "將 Spot Instances 套用於長期叢集的所有節點（含 Primary 與 Core 節點）會導致叢集在營業時間中斷或資料遺失，無法滿足可用性需求，不適合本題。"
        }
      ]
    }
  },
  {
    "id": 30,
    "domain": "Domain 4: Operating, Monitoring, and Securing ML and AI Solutions",
    "type": "multi-select",
    "select_count": 2,
    "question": "A legal aid nonprofit's AI engineering team operates a GenAI assistant on Amazon Bedrock that drafts client intake summaries. The service can generate different acceptable phrasings for the same intake details. After prompt changes, reviewers need objective evidence that the summaries remain accurate, safe, and unbiased. In production, the team also wants to detect drift as client questions and retrieved context change, and to alarm when trends move outside agreed thresholds.\n\nWhich TWO actions should the team take?",
    "question_zh": "某法律扶助非營利組織的 AI 工程團隊在 Amazon Bedrock 上營運一個生成式 AI 助理，用於草擬客戶初診摘要。針對相同的初診細節，服務可能產生不同的可接受措辭。在提示（Prompt）變更後，審查人員需要客觀證據來確認摘要仍保持準確、安全且無偏見。在正式環境中，團隊也希望隨著客戶問題與擷取內容（Retrieved Context）的變化來偵測漂移（Drift），並在趨勢超出約定閾值時發出警示。\n\n團隊應該採取哪兩項行動？",
    "options": [
      {
        "letter": "A",
        "text": "Use CloudTrail Insights events for unusual write API activity and configure those account-level anomaly events as the primary drift alarms for the GenAI application.",
        "text_zh": "針對異常的寫入 API 活動使用 CloudTrail Insights 事件，並將這些帳戶層級的異常事件設定為 GenAI 應用程式的主要漂移警示。",
        "is_correct": false,
        "feedback": "CloudTrail Insights detects unusual patterns in management write events in an AWS account. It does not compare prompts, retrieved context, model outputs, or label-based quality measurements against production baselines.",
        "feedback_zh": "CloudTrail Insights 偵測的是 AWS 帳戶中管理寫入事件的異常模式，它不會將提示、擷取內容、模型輸出或基於標籤的品質指標與正式環境基準進行比較。"
      },
      {
        "letter": "B",
        "text": "Replace model evaluations with Amazon Bedrock Guardrails and treat every blocked or redacted response as an accuracy and bias score.",
        "text_zh": "以 Amazon Bedrock Guardrails 取代模型評估，並將每一次遭封鎖或遮蔽的回應視為準確度與偏見分數。",
        "is_correct": false,
        "feedback": "Amazon Bedrock Guardrails enforce runtime safety policies on prompts and responses. Blocked or redacted response counts can be useful operational signals, but they do not replace evaluation metrics for accuracy, relevance, safety, or bias.",
        "feedback_zh": "Amazon Bedrock Guardrails 是在執行時期對提示與回應強制執行安全政策。遭封鎖或遮蔽的回應次數可以是實用的維運訊號，但不能取代針對準確度、相關性、安全性或偏見的評估指標。"
      },
      {
        "letter": "C",
        "text": "Run Amazon Bedrock Model Evaluations on a held-out prompt dataset with quality and safety criteria that allow semantically equivalent wording.",
        "text_zh": "在保留的提示資料集（Held-out Prompt Dataset）上執行 Amazon Bedrock Model Evaluations，並採用允許語意等價措辭的品質與安全標準。",
        "is_correct": true,
        "feedback": "Amazon Bedrock Model Evaluations can assess model behavior against prompt datasets using automated metrics, human review, or LLM judges. Because GenAI output can vary, scoring semantic quality and safety against criteria is more appropriate than requiring identical wording.",
        "feedback_zh": "Amazon Bedrock Model Evaluations 可使用自動化指標、人工審查或 LLM 裁判，針對提示資料集評估模型行為。由於 GenAI 輸出具變異性，依標準對語意品質與安全性評分比要求完全相同措辭更合適。"
      },
      {
        "letter": "D",
        "text": "Use CloudWatch generative AI observability and a drift pipeline to track invocation, latency, token, error, input, and output trends.",
        "text_zh": "使用 CloudWatch 生成式 AI 可觀測性（Generative AI Observability）與漂移管線，以追蹤叫用次數、延遲、Token 數、錯誤、輸入與輸出趨勢。",
        "is_correct": true,
        "feedback": "CloudWatch generative AI observability provides operational visibility for model invocations and related runtime signals. A drift pipeline adds workload-specific comparisons of production inputs, retrieved context, and outputs against a baseline, and CloudWatch alarms can notify operators when metrics move outside thresholds.",
        "feedback_zh": "CloudWatch 生成式 AI 可觀測性提供模型叫用與相關執行時期訊號的維運可視性。漂移管線則補強工作負載專屬的比較功能，將正式環境的輸入、擷取內容與輸出與基準比對，並透過 CloudWatch 警示在指標超出閾值時通知維運人員。"
      },
      {
        "letter": "E",
        "text": "Create exact-match unit tests for generated summaries and reject each prompt version when punctuation, synonyms, or sentence order changes.",
        "text_zh": "為生成的摘要建立精確比對單元測試，只要標點符號、同義詞或句子順序改變，就拒絕該提示版本。",
        "is_correct": false,
        "feedback": "This is an anti-pattern for GenAI regression testing because model responses can vary even when the output is acceptable. Exact matching can reject good paraphrases and does not measure safety, bias, or semantic correctness.",
        "feedback_zh": "這是 GenAI 迴歸測試的反模式，因為即使輸出完全可接受，模型回應仍可能有所變化。精確比對會拒絕良好的改寫，且無法衡量安全性、偏見或語意正確性。"
      }
    ],
    "correct_answers": [
      "C",
      "D"
    ],
    "explanation": "For production GenAI monitoring, separate evaluation from runtime observability. Amazon Bedrock Model Evaluations give a repeatable way to score prompts or model versions against a prompt dataset by using automated evaluation, human review, or LLM-based judging. This approach fits nondeterministic text generation because the test should judge whether the response satisfies quality and safety criteria, not whether it matches one exact string. See Amazon Bedrock evaluations [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html].\n\nCloudWatch generative AI observability is the operational layer for production signals such as invocations, latency, token usage, errors, and traces. A drift detection pipeline complements those metrics by comparing production inputs, retrieved context, and output distributions with a baseline, then publishing workload-specific metrics that can drive dashboards and alarms. Guardrails are still valuable for runtime policy enforcement, but they are not a substitute for evaluation, and CloudTrail Insights focuses on API activity rather than model behavior. For more information, see CloudWatch generative AI observability [https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/GenAI-observability.html].",
    "explanation_zh": "在正式環境的 GenAI 監控中，應將「模型評估」與「執行時期可觀測性」分開考量。Amazon Bedrock Model Evaluations 提供可重複的方法，能使用自動評估、人工審查或基於 LLM 的評分方式，針對提示資料集對提示或模型版本進行評分。此方法非常適合非確定性的文字生成，因為測試應判斷回應是否滿足品質與安全標準，而非是否與單一精確字串完全一致。請參閱 Amazon Bedrock 評估 [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html]。\n\nCloudWatch 生成式 AI 可觀測性是正式環境訊號的維運層，涵蓋叫用次數、延遲、Token 使用量、錯誤與追蹤（Traces）。漂移偵測管線則透過將正式環境的輸入、擷取內容與輸出分佈和基準進行比較，並發佈工作負載專屬指標來驅動儀表板與警示，藉此補足這些指標。Guardrails 在執行時期政策強制執行上依然很有價值，但它無法取代評估；而 CloudTrail Insights 聚焦於 API 活動，而非模型行為。更多資訊請參閱 CloudWatch 生成式 AI 可觀測性 [https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/GenAI-observability.html]。",
    "ai_summary": {
      "key_points": "本題核心考點為正式環境 GenAI 應用的雙層治理：變更前的「語意品質與安全評估」及上線後的「執行時期可觀測性與漂移偵測」。關鍵需求包含允許語意等價措辭、驗證準確/安全/無偏見，以及監控輸入與擷取內容漂移並觸發警示。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "CloudTrail Insights 用於偵測 AWS 帳戶管理面 API 寫入的異常活動，無法監控 GenAI 的提示、擷取內容或輸出品質漂移，不適合本題。"
        },
        {
          "letter": "B",
          "purpose": "Amazon Bedrock Guardrails 用於在推論執行時期即時攔截或遮蔽違規內容，屬於安全防護機制而非離線/發佈前的準確度與偏見評估工具，無法取代模型評估。"
        },
        {
          "letter": "C",
          "purpose": "Amazon Bedrock Model Evaluations 支援自動化指標、人工審查與 LLM-as-a-judge，能在允許語意等價措辭下客觀驗證提示變更後的準確、安全與無偏見表現，符合題意。"
        },
        {
          "letter": "D",
          "purpose": "CloudWatch Generative AI Observability 追蹤叫用、延遲、Token 與錯誤等維運指標，結合漂移管線比對輸入/擷取內容/輸出基準並觸發 CloudWatch Alarms，完全符合正式環境漂移監控需求。"
        },
        {
          "letter": "E",
          "purpose": "精確字串比對單元測試無法適應 GenAI 的非確定性輸出，會誤殺合理的同義改寫，且無法衡量安全與偏見，不適合本題。"
        }
      ]
    }
  },
  {
    "id": 31,
    "domain": "Domain 4: Operating, Monitoring, and Securing ML and AI Solutions",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A regional video moderation platform runs a neural network on an Amazon SageMaker AI real-time endpoint. The endpoint uses GPU instances to classify uploaded clips as part of an interactive review workflow. Recent load tests show that the endpoint meets the latency target, but GPU utilization remains low and cost per inference is higher than the team's budget. The model is used only for inference, and the team wants to choose an instance family to evaluate first for better price performance.\n\nWhich action should the ML engineer take?",
    "question_zh": "某區域性影片審查平台在 Amazon SageMaker AI 即時端點（Real-time Endpoint）上執行一個神經網路模型。該端點使用 GPU 執行個體，在互動式審查工作流程中對上傳的片段進行分類。近期的負載測試顯示，該端點符合延遲目標，但 GPU 使用率持續偏低，且單次推論成本高於團隊預算。此模型僅用於推論，團隊希望優先評估一個能提供更佳性價比的執行個體系列。\n\nML 工程師應該採取哪項行動？",
    "options": [
      {
        "letter": "A",
        "text": "Move the endpoint to memory optimized CPU instances before changing production traffic.",
        "text_zh": "在變更正式環境流量之前，將端點移至記憶體最佳化（Memory Optimized）CPU 執行個體。",
        "is_correct": false,
        "feedback": "Memory optimized CPU instances are useful when memory capacity or memory bandwidth is the limiting factor. The scenario describes low accelerator utilization and high cost per inference, not memory pressure, so this choice is not the best starting point.",
        "feedback_zh": "記憶體最佳化 CPU 執行個體適用於記憶體容量或記憶體頻寬為瓶頸的情境。本題描述的是加速器使用率低且單次推論成本高，而非記憶體壓力，因此這不是最佳起點。"
      },
      {
        "letter": "B",
        "text": "Evaluate AWS Inferentia based instances for the endpoint before changing production traffic.",
        "text_zh": "在變更正式環境流量之前，針對該端點評估基於 AWS Inferentia 的執行個體。",
        "is_correct": true,
        "feedback": "AWS Inferentia is designed to deliver ML inference at high performance and low cost. Because the workload is inference only and the current GPU instances are underutilized, evaluating an inference-optimized instance family is the best first action.",
        "feedback_zh": "AWS Inferentia 專為高效能、低成本的 ML 推論而設計。由於此工作負載僅執行推論且目前的 GPU 執行個體未充分利用，優先評估推論最佳化執行個體系列是最佳的第一步。"
      },
      {
        "letter": "C",
        "text": "Move the endpoint to larger general purpose CPU instances before changing production traffic.",
        "text_zh": "在變更正式環境流量之前，將端點移至更大型的一般用途（General Purpose）CPU 執行個體。",
        "is_correct": false,
        "feedback": "Larger general purpose CPU instances could reduce accelerator spending, but they do not directly address high-throughput neural network inference. This approach might also miss the latency target if the model benefits from accelerated inference hardware.",
        "feedback_zh": "更大型的一般用途 CPU 執行個體或許能減少加速器支出，但無法直接針對高吞吐量神經網路推論進行最佳化。如果模型仰賴加速推論硬體，此方法還可能導致無法達成延遲目標。"
      },
      {
        "letter": "D",
        "text": "Evaluate AWS Trainium based instances for the endpoint before changing production traffic.",
        "text_zh": "在變更正式環境流量之前，針對該端點評估基於 AWS Trainium 的執行個體。",
        "is_correct": false,
        "feedback": "AWS Trainium is designed for deep learning training workloads, especially very large models. The endpoint in this scenario does not train models, so choosing a training-optimized family is not the best fit for inference cost optimization.",
        "feedback_zh": "AWS Trainium 專為深度學習訓練工作負載（特別是超大型模型）設計。本情境中的端點並不訓練模型，因此選擇訓練最佳化系列並非推論成本最佳化的最佳選擇。"
      }
    ],
    "correct_answers": [
      "B"
    ],
    "explanation": "For SageMaker AI real-time inference, instance family selection should match the dominant workload and the measured bottleneck. AWS Inferentia is built for inference at high throughput and lower cost, while AWS Trainium is built for training deep learning models. When an endpoint serves only predictions and GPU capacity is underutilized, an inference-optimized accelerator family is a sensible family to benchmark before shifting production traffic.\n\nThe important operating principle is to avoid changing capacity based only on labels such as CPU, GPU, or accelerator. Measure latency, throughput, utilization, and cost per inference, then choose the smallest configuration that satisfies the workload. SageMaker AI guidance covers inference deployment choices and instance optimization in Deploy models for inference [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html] and Optimize inference costs [https://docs.aws.amazon.com/sagemaker/latest/dg/inference-cost-optimization.html].\n\nThe other choices do not fit the stated inference profile as well. Trainium aligns with training, not a production inference endpoint. General purpose and memory optimized CPU families can be valid for some models, but they are weaker first choices when the goal is better price performance for an accelerated neural network inference workload. The EC2 instance family naming model is summarized in Amazon EC2 instance type names [https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-type-names.html].",
    "explanation_zh": "對於 SageMaker AI 即時推論，選擇執行個體系列應符合主要工作負載特性與實際量測的瓶頸。AWS Inferentia 是專為高吞吐量與低成本的推論所打造，而 AWS Trainium 則是為訓練深度學習模型所打造。當端點僅提供預測服務且 GPU 容量未充分利用時，在切換正式環境流量前，先針對推論最佳化加速器系列進行基準測試是合理的做法。\n\n重要的維運原則是不要僅憑 CPU、GPU 或加速器等標籤來變更容量，而應量測延遲、吞吐量、使用率與單次推論成本，再選擇能滿足工作負載需求的最小配置。SageMaker AI 在部署模型進行推論 [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html] 與最佳化推論成本 [https://docs.aws.amazon.com/sagemaker/latest/dg/inference-cost-optimization.html] 中詳細說明了推論部署選擇與執行個體最佳化。\n\n其他選項較不符合所述的推論特性。Trainium 對應的是訓練而非正式環境推論端點；一般用途與記憶體最佳化 CPU 系列對某些模型可能可行，但當目標是為加速型神經網路推論工作負載追求更佳性價比時，它們並非理想的首選。EC2 執行個體系列命名模型彙整於 Amazon EC2 執行個體類型名稱 [https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-type-names.html]。",
    "ai_summary": {
      "key_points": "本題核心考點為 SageMaker AI 即時推論端點的硬體選型與性價比最佳化。關鍵情境是神經網路模型僅用於推論、延遲達標但 GPU 使用率低且推論成本過高，需選擇最合適優先評估的執行個體家族。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "記憶體最佳化 CPU 執行個體（如 R 系列）適用於記憶體容量或頻寬受限的工作負載，無法解決神經網路加速器使用率低與推論成本高的問題，不適合本題。"
        },
        {
          "letter": "B",
          "purpose": "AWS Inferentia（Inf1/Inf2 系列）是 AWS 專為高吞吐、低成本深度學習推論設計的專用加速器，最適合取代未充分利用的高價 GPU 進行推論性價比評估，符合題意。"
        },
        {
          "letter": "C",
          "purpose": "大型一般用途 CPU 執行個體（如 M 系列）缺乏針對神經網路推論的專用硬體加速，可能導致延遲無法達標且性價比不佳，不適合本題。"
        },
        {
          "letter": "D",
          "purpose": "AWS Trainium（Trn1 系列）是 AWS 專為大規模深度學習「訓練」打造的加速器，而非用於純推論端點的成本最佳化，不適合本題。"
        }
      ]
    }
  },
  {
    "id": 32,
    "domain": "Domain 2: ML Model and Foundation Model (FM) Development",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "An online grocery marketplace's ML platform team is validating a new product-ranking model on an Amazon SageMaker AI real-time endpoint. A shadow test sends a sample of live requests to the candidate model while shopper-facing results still come from the current model. The release criteria require the candidate to stay within the team's latency and error-rate bounds. After the test starts, production variant metrics remain healthy, but the shadow variant shows higher latency and more model errors than the production variant.\n\nWhat should the ML engineer do next?",
    "question_zh": "某線上生鮮市集的 ML 平台團隊正在 Amazon SageMaker AI 即時端點上驗證新的商品排序模型。影子測試（Shadow Test）會將部分即時請求樣本傳送至候選模型，而面向消費者的結果仍由現行模型提供。發佈標準要求候選模型必須符合團隊的延遲與錯誤率上限。測試開始後，正式變體（Production Variant）的指標維持健康，但影子變體（Shadow Variant）的延遲高於正式變體，且出現更多模型錯誤。\n\nML 工程師接下來應該怎麼做？",
    "options": [
      {
        "letter": "A",
        "text": "Keep the current production variant and investigate the shadow variant before promotion.",
        "text_zh": "保留目前的正式變體，並在升級（Promotion）之前先調查影子變體的問題。",
        "is_correct": true,
        "feedback": "A shadow test is designed to reveal candidate model issues without returning candidate responses to users. Higher latency and more model errors on the shadow variant mean the candidate has not met the release criteria, so the current production variant should remain active while the candidate is investigated.",
        "feedback_zh": "影子測試的設計目的就是在不將候選回應回傳給使用者的情況下，揭露候選模型的問題。影子變體出現較高延遲與更多模型錯誤代表候選模型未達發佈標準，因此應維持現行正式變體運作並調查候選模型。"
      },
      {
        "letter": "B",
        "text": "Promote the shadow variant because shopper-facing responses remained unchanged during the test.",
        "text_zh": "因為測試期間面向消費者的回應未受影響，所以直接將影子變體升級至正式環境。",
        "is_correct": false,
        "feedback": "Stable shopper-facing responses are expected because the production variant still returns the response during a shadow test. That observation does not prove that the candidate model is ready, because the shadow metrics show latency and error problems.",
        "feedback_zh": "面向消費者的回應穩定是預期現象，因為影子測試期間仍由正式變體回傳結果。這並不能證明候選模型已準備就緒，因為影子指標已顯示延遲與錯誤問題。"
      },
      {
        "letter": "C",
        "text": "Move both models to a multi-model endpoint and rerun the same production traffic.",
        "text_zh": "將兩個模型都移至多模型端點（Multi-model Endpoint），並重新執行相同的正式環境流量。",
        "is_correct": false,
        "feedback": "A multi-model endpoint can improve hosting efficiency for multiple models, but it is not the mechanism for deciding that a failing candidate is ready for promotion. Changing the hosting pattern does not resolve the observed latency and model errors from the shadow validation.",
        "feedback_zh": "多模型端點可提升多模型的託管效率，但它並非判斷失敗候選模型是否可升級的機制。改變託管模式無法解決影子驗證中已觀察到的延遲與模型錯誤。"
      },
      {
        "letter": "D",
        "text": "Increase the shadow traffic sample to 100% and continue returning production responses.",
        "text_zh": "將影子流量抽樣比例提高至 100%，並繼續回傳正式變體的回應。",
        "is_correct": false,
        "feedback": "Increasing the copied traffic can provide more observations, but it does not address the candidate's existing latency and error-rate issues. If the candidate already violates the release criteria, sending more replicated requests can add cost and load without making the model safer to promote.",
        "feedback_zh": "增加複製流量雖可獲得更多觀察資料，但無法解決候選模型現有的延遲與錯誤率問題。當候選模型已經違反發佈標準時，傳送更多複製請求只會增加成本與負載，無助於安全升級。"
      }
    ],
    "correct_answers": [
      "A"
    ],
    "explanation": "In a SageMaker AI shadow test, production traffic is copied to a shadow variant so the team can observe how a candidate model behaves on real requests. The important design point is that only the production variant response is returned to the caller, so a clean user experience during the test does not mean the candidate is healthy.\n\nThe engineer should compare operational signals such as invocations, latency, model errors, infrastructure utilization, and any captured input or output records against the acceptance criteria for the workload. If the shadow variant has worse latency or error behavior than the production variant, the safe decision is to keep the production variant in service and investigate before promotion. Shadow testing trades off extra inference cost for lower release risk, because it exposes the candidate to realistic traffic without letting candidate responses affect users. For more detail, see the SageMaker AI documentation on model validation with production and shadow variants [https://docs.aws.amazon.com/sagemaker/latest/dg/model-validation.html] and monitoring shadow test dashboards [https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests-view-monitor-edit-dashboard.html].",
    "explanation_zh": "在 SageMaker AI 影子測試中，正式環境流量會被複製一份送到影子變體，讓團隊能觀察候選模型在真實請求下的表現。關鍵設計重點在於只有正式變體的回應會回傳給呼叫端，因此測試期間使用者體驗正常並不代表候選模型本身健康。\n\n工程師應將叫用次數、延遲、模型錯誤、基礎架構使用率以及擷取的輸入/輸出紀錄等維運訊號，與工作負載的驗收標準進行比對。如果影子變體的延遲或錯誤表現比正式變體差，安全的決策是讓正式變體繼續提供服務，並在升級前進行調查。影子測試是以額外的推論成本來換取更低的發佈風險，因為它讓候選模型承受真實流量，同時避免候選回應影響使用者。更多細節請參閱 SageMaker AI 文件：使用正式與影子變體進行模型驗證 [https://docs.aws.amazon.com/sagemaker/latest/dg/model-validation.html] 以及監控影子測試儀表板 [https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests-view-monitor-edit-dashboard.html]。",
    "ai_summary": {
      "key_points": "本題核心考點為 Amazon SageMaker AI 影子測試（Shadow Testing）的運作機制與發佈決策邏輯。關鍵在於理解影子測試不會把候選模型結果回傳給使用者，因此決策必須依據影子變體本身的延遲與錯誤率指標是否達標。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "在影子變體未達延遲與錯誤率發佈標準時，維持現有正式變體服務並調查候選模型問題，正是影子測試降低上線風險的標準處理流程，符合題意。"
        },
        {
          "letter": "B",
          "purpose": "影子測試期間消費者看到的是正式變體的結果，使用者體驗無異常不代表候選模型正常；忽略影子指標直接升級會將故障帶入正式環境，不適合本題。"
        },
        {
          "letter": "C",
          "purpose": "Multi-model Endpoint（MME）用於在共用容器上動態載入大量模型以節省託管成本，與解決單一候選模型的延遲或錯誤問題無關，不適合本題。"
        },
        {
          "letter": "D",
          "purpose": "將影子流量拉高至 100% 在候選模型已明顯違反發佈標準時只會徒增運算成本與負載，無法修復模型本身的延遲與錯誤，不適合本題。"
        }
      ]
    }
  },
  {
    "id": 33,
    "domain": "Domain 2: ML Model and Foundation Model (FM) Development",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A healthcare payer's member-services AI team is choosing an Amazon Bedrock foundation model for a GenAI application that summarizes appeal documents and drafts short explanations for reviewers. The team has a representative prompt dataset with SME-written expected answers. The selected model must meet minimum correctness, relevance, and safety thresholds while keeping inference cost reasonable. The team wants a repeatable selection process before promotion.\n\nWhich approach will best meet these requirements?",
    "question_zh": "某醫療保險支付機構的會員服務 AI 團隊正在為一個生成式 AI 應用程式挑選 Amazon Bedrock 基礎模型（FM），該應用程式用於摘要申訴文件並為審查人員草擬簡短說明。團隊擁有一份包含領域專家（SME）撰寫之預期答案的代表性提示資料集。所選模型必須滿足最低的正確性、相關性與安全性閾值，同時維持合理的推論成本。團隊希望在升級部署前建立一套可重複的選型流程。\n\n哪種方法最能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Choose the largest available FM in the required AWS Region. Validate the choice after release by monitoring CloudWatch invocation counts, latency, and application errors.",
        "text_zh": "選擇所需 AWS 區域中規模最大的可用 FM。發佈後透過監控 CloudWatch 叫用次數、延遲與應用程式錯誤來驗證此選擇。",
        "is_correct": false,
        "feedback": "Choosing the largest model is an anti-pattern when a smaller model can meet the task requirements at lower cost. CloudWatch operational metrics are useful in production, but invocation counts, latency, and errors do not prove correctness, relevance, or safety before promotion.",
        "feedback_zh": "當較小的模型就能以更低成本滿足任務需求時，盲目選擇最大模型是一種反模式。CloudWatch 維運指標在正式環境中很有用，但叫用次數、延遲與錯誤無法在升級前證明正確性、相關性或安全性。"
      },
      {
        "letter": "B",
        "text": "Test each candidate FM by requiring exact string matches to the SME answers. Choose the highest pass rate, and reject paraphrased answers with different wording.",
        "text_zh": "測試每個候選 FM，要求輸出必須與 SME 答案進行精確字串比對。選擇通過率最高的模型，並拒絕措辭不同的改寫答案。",
        "is_correct": false,
        "feedback": "Exact string matching is too brittle for generative AI outputs because valid answers can use different wording while preserving the same meaning. A better quality gate evaluates dimensions such as correctness, relevance, and safety against thresholds instead of requiring identical text.",
        "feedback_zh": "精確字串比對對生成式 AI 輸出而言過於脆弱，因為有效答案可能使用不同措辭但保留相同意義。更好的品質把關方式是依據閾值評估正確性、相關性與安全性等維度，而非要求字句完全相同。"
      },
      {
        "letter": "C",
        "text": "Choose the FM with the lowest token price in Amazon Bedrock. Review several ad hoc prompts manually, and promote the model if the sample responses seem usable.",
        "text_zh": "選擇 Amazon Bedrock 中 Token 單價最低的 FM。手動檢視幾個臨時提示，如果樣本回應看起來可用就進行升級。",
        "is_correct": false,
        "feedback": "Token price alone does not show whether the model can meet the required quality and safety thresholds. A small ad hoc review is not a repeatable evaluation process and might miss failures that appear in the representative prompt dataset.",
        "feedback_zh": "單憑 Token 價格無法證明模型是否能達到所需的品質與安全閾值。小規模的臨時手動審查並非可重複的評估流程，且可能遺漏在代表性提示資料集中會出現的失敗案例。"
      },
      {
        "letter": "D",
        "text": "Evaluate each candidate FM in Amazon Bedrock on the prompt dataset. Compare quality and safety scores with token usage, and choose the lowest-cost FM that meets the thresholds.",
        "text_zh": "在 Amazon Bedrock 中使用該提示資料集評估每個候選 FM。比較品質與安全分數以及 Token 使用量，選擇符合閾值且成本最低的 FM。",
        "is_correct": true,
        "feedback": "This approach is correct because it uses a representative evaluation dataset to measure whether each candidate model meets the application's quality and safety requirements. Comparing those scores with token usage supports a practical price-to-performance decision instead of assuming the largest or cheapest model is best.",
        "feedback_zh": "此方法正確，因為它使用具代表性的評估資料集來衡量每個候選模型是否滿足應用程式的品質與安全需求。將這些分數與 Token 使用量並陳比較，能支援務實的性價比決策，而非假設最大或最便宜的模型就是最好的。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "For FM selection, the useful mental model is price-to-performance, not simply model size or list price. Amazon Bedrock model evaluation workflows can test candidate models against prompts that reflect the real workload and can use automatic metrics, human evaluation, or LLM-as-a-judge methods to assess model behavior. See Amazon Bedrock model evaluation [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html] and Model evaluation metrics [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-metrics.html].\n\nThe selected model should be the least expensive model that still satisfies the required thresholds for the task, such as correctness, relevance, and safety. Token usage matters because FM inference cost is affected by input tokens, output tokens, prompt length, retrieved context, and response length. The AWS model selection guidance also treats capabilities, cost, throughput, API compatibility, and Region as model selection criteria, as described in Supported foundation models in Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/models.html].\n\nMonitoring after release is still important, but operational metrics do not replace evaluation of model quality before promotion. Exact output-string checks are also a poor fit for GenAI regression testing because semantically correct paraphrases can fail even when they are acceptable to users. A repeatable evaluation set with thresholds gives the team a controlled way to compare models and block promotion when quality meaningfully regresses.",
    "explanation_zh": "在選擇基礎模型（FM）時，有效的思維模式是「性價比（Price-to-Performance）」，而不只是模型規模或表定價格。Amazon Bedrock 模型評估工作流程可針對反映真實工作負載的提示來測試候選模型，並可使用自動指標、人工評估或 LLM-as-a-judge 方法來評量模型行為。請參閱 Amazon Bedrock 模型評估 [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html] 與模型評估指標 [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-metrics.html]。\n\n最終選定的模型應是能滿足任務所需閾值（例如正確性、相關性與安全性）的最具成本效益模型。Token 使用量之所以重要，是因為 FM 推論成本取決於輸入 Token、輸出 Token、提示長度、擷取內容與回應長度。AWS 的模型選型指引也將能力、成本、吞吐量、API 相容性與區域列為選型標準，詳見 Amazon Bedrock 支援的基礎模型 [https://docs.aws.amazon.com/bedrock/latest/userguide/models.html]。\n\n發佈後的監控仍然重要，但維運指標無法取代升級前的模型品質評估。精確輸出字串檢查也不適合 GenAI 迴歸測試，因為語意正確的改寫即使使用者可接受，仍可能判定失敗。一套具備閾值的可重複評估資料集能讓團隊以受控方式比較模型，並在品質顯著退化時阻止升級。",
    "ai_summary": {
      "key_points": "本題核心考點為 Amazon Bedrock 基礎模型（FM）的系統化選型與性價比（Price-to-Performance）權衡。關鍵需求是利用具 SME 參考答案的提示資料集建立可重複的評估流程，在確保正確性、相關性與安全性達標的前提下控制推論成本。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "直接選最大模型容易造成不必要的成本浪費，而 CloudWatch 叫用/延遲/錯誤指標屬於上線後的系統維運監控，無法在發佈前驗證內容品質與安全性，不適合本題。"
        },
        {
          "letter": "B",
          "purpose": "精確字串比對無法包容生成式 AI 合理的語意等價改寫，會造成大量誤判，不適合用來評估摘要與說明草擬任務。"
        },
        {
          "letter": "C",
          "purpose": "僅依最低 Token 單價挑選並做臨時手動抽檢，既無法確保品質與安全達標，也缺乏客觀可重複的評估流程，不適合本題。"
        },
        {
          "letter": "D",
          "purpose": "透過 Amazon Bedrock 模型評估在代表性提示資料集上量化各候選模型的品質、安全分數與 Token 消耗，選出達標且總成本最低的模型，完全符合性價比與可重複選型原則。"
        }
      ]
    }
  },
  {
    "id": 34,
    "domain": "Domain 4: Operating, Monitoring, and Securing ML and AI Solutions",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A university admissions office's AI engineering team is building an Amazon Bedrock application that drafts scholarship eligibility explanations from documents staged in Amazon S3 before retrieval indexing. The source bucket can contain student identifiers and other sensitive data. The team must find sensitive data in the source documents before ingestion and must enforce responsible AI policies during each production request. The team wants to minimize custom processing code.\n\nWhich solution will meet these requirements?",
    "question_zh": "某大學招生辦公室的 AI 工程團隊正在建置一個 Amazon Bedrock 應用程式，從暫存於 Amazon S3 的文件（在建立檢索索引前）草擬獎學金資格說明。來源儲存貯體可能包含學生識別資訊與其他敏感資料。團隊必須在擷取匯入（Ingestion）前找出來源文件中的敏感資料，並必須在每次正式環境請求期間強制執行負責任的 AI 政策。團隊希望盡量減少自訂處理程式碼。\n\n哪個解決方案能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Run Amazon Macie on the S3 staging bucket. Configure Amazon Bedrock Guardrails in the production inference flow.",
        "text_zh": "在 S3 暫存儲存貯體上執行 Amazon Macie，並在正式環境推論流程中設定 Amazon Bedrock Guardrails。",
        "is_correct": true,
        "feedback": "Amazon Macie is designed to discover sensitive data in Amazon S3, so it addresses inspection of source documents before they are indexed for retrieval. Amazon Bedrock Guardrails apply safeguards during production inference, so the application can enforce policy controls on prompts and responses.",
        "feedback_zh": "Amazon Macie 專為探索 Amazon S3 中的敏感資料而設計，因此能解決文件在建立檢索索引前的檢查需求。Amazon Bedrock Guardrails 則在正式環境推論期間套用安全防護，讓應用程式能對提示與回應強制執行政策控管。"
      },
      {
        "letter": "B",
        "text": "Run Amazon Bedrock Model Evaluations on the S3 staging bucket. Store flagged records in Amazon DynamoDB for review.",
        "text_zh": "在 S3 暫存儲存貯體上執行 Amazon Bedrock Model Evaluations，並將標記的紀錄儲存至 Amazon DynamoDB 以供審查。",
        "is_correct": false,
        "feedback": "Amazon Bedrock Model Evaluations measure model and application behavior against evaluation datasets. They do not scan an S3 bucket for sensitive data before ingestion, and storing records in DynamoDB does not enforce runtime policy on each request.",
        "feedback_zh": "Amazon Bedrock Model Evaluations 是用來針對評估資料集衡量模型與應用程式行為，它不會在匯入前掃描 S3 儲存貯體中的敏感資料，且將紀錄存入 DynamoDB 也不會在每次請求時強制執行執行時期政策。"
      },
      {
        "letter": "C",
        "text": "Create CloudTrail trails for the S3 staging bucket. Use Prompt Management to version the assistant instructions.",
        "text_zh": "為 S3 暫存儲存貯體建立 CloudTrail 追蹤（Trails），並使用 Prompt Management 對助理指示進行版本控制。",
        "is_correct": false,
        "feedback": "CloudTrail records AWS API activity for auditing, but it does not inspect document contents for sensitive data. Prompt Management helps create and version reusable prompts, but it does not replace runtime guardrails for safety and sensitive data controls.",
        "feedback_zh": "CloudTrail 記錄 AWS API 活動以供稽核，但不會檢查文件內容是否包含敏感資料。Prompt Management 有助於建立及版本化可重複使用的提示，但不能取代用於安全性與敏感資料控管的執行時期 Guardrails。"
      },
      {
        "letter": "D",
        "text": "Enable SSE-KMS on the S3 staging bucket. Add prompt instructions that require redaction in the system prompt.",
        "text_zh": "在 S3 暫存儲存貯體上啟用 SSE-KMS，並在系統提示（System Prompt）中加入要求遮蔽敏感資料的提示指示。",
        "is_correct": false,
        "feedback": "SSE-KMS protects objects at rest, but it does not identify sensitive content inside source documents. Prompt instructions can guide model behavior, but they are not a runtime safeguard that reliably enforces responsible AI policies.",
        "feedback_zh": "SSE-KMS 可保護靜態物件，但無法識別來源文件中的敏感內容。提示指示雖可引導模型行為，但並非能可靠強制執行負責任 AI 政策的執行時期安全防護機制。"
      }
    ],
    "correct_answers": [
      "A"
    ],
    "explanation": "The requirements involve two different control points: source-data discovery before retrieval indexing and runtime safeguards during inference. Amazon Macie is the appropriate managed service for discovering sensitive data in S3 objects, which helps the team identify documents that need remediation before they become part of the retrieval corpus.\n\nAmazon Bedrock Guardrails are designed for the production application flow, where safeguards can be applied to user prompts and model responses. Guardrails can enforce responsible AI policies such as harmful content controls, denied topics, and sensitive-information handling, as described in Overview of Amazon Bedrock Guardrails safeguards [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html] and Sensitive information filters for Amazon Bedrock Guardrails [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html]. Encryption, auditing, and prompt versioning are valuable controls, but they solve different problems: they do not discover sensitive content in S3 and do not enforce model-output policy on every production request. Model evaluation is also important for responsible AI, but evaluation measures behavior before or between releases, while guardrails enforce policy at runtime.",
    "explanation_zh": "本題需求涵蓋兩個不同的控管點：建立檢索索引前的「來源資料探索」，以及推論期間的「執行時期安全防護」。Amazon Macie 是探索 S3 物件中敏感資料的適當受管服務，可協助團隊在文件進入檢索語料庫前識別出需要修復的文件。\n\nAmazon Bedrock Guardrails 則專為正式環境應用程式流程設計，可將安全防護套用於使用者提示與模型回應。Guardrails 能強制執行負責任的 AI 政策，例如有害內容控管、禁止主題與敏感資訊處理，詳見 Amazon Bedrock Guardrails 安全防護概覽 [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html] 與 Amazon Bedrock Guardrails 的敏感資訊篩選器 [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html]。加密、稽核與提示版本控制皆為重要控管措施，但它們解決的是不同問題：無法探索 S3 中的敏感內容，也無法在每次正式請求中強制執行模型輸出政策。模型評估對負責任的 AI 同樣重要，但評估是在發佈前或版本間衡量行為，而 Guardrails 則是在執行時期強制落實政策。",
    "ai_summary": {
      "key_points": "本題核心考點為 RAG/GenAI 架構中的兩個關鍵安全控管點，且需盡量減少自訂程式碼（使用受管服務）：(1) 匯入知識庫前掃描 S3 中的 PII/敏感資料；(2) 正式環境每次推論請求時強制落實負責任的 AI 政策。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Amazon Macie 負責自動探索與分類 S3 中的敏感資料（PII）；Amazon Bedrock Guardrails 負責在推論執行時期強制過濾有害內容、敏感資訊與禁止主題。兩者皆為受管服務，完全符合題意。"
        },
        {
          "letter": "B",
          "purpose": "Amazon Bedrock Model Evaluations 用於評估模型品質，無法掃描 S3 敏感資料；DynamoDB 是 NoSQL 資料庫，無法在推論時強制執行 AI 安全政策，不適合本題。"
        },
        {
          "letter": "C",
          "purpose": "CloudTrail 用於稽核 AWS API 呼叫而非檢查檔案內容；Prompt Management 用於管理提示範本與版本，無法強制執行執行時期安全防護，不適合本題。"
        },
        {
          "letter": "D",
          "purpose": "SSE-KMS 負責 S3 靜態加密，無法辨識檔案內是否含敏感資料；僅靠 System Prompt 指令要求遮蔽容易被提示注入繞過，缺乏可靠的執行時期強制力，不適合本題。"
        }
      ]
    }
  },
  {
    "id": 35,
    "domain": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "An event-ticketing platform's ML engineering team hosts a fraud scoring model for checkout transactions. The checkout service must receive a prediction while the customer is waiting, and latency must remain low during busy onsale periods. Traffic volume changes throughout the day, but the model receives requests continuously enough that keeping inference capacity online is acceptable.\n\nWhich deployment target best meets these requirements?",
    "question_zh": "某活動售票平台的 ML 工程團隊為結帳交易託管了一個詐欺評分模型。結帳服務必須在顧客等待期間即時收到預測結果，且在熱門開賣時段也必須維持低延遲。流量在一天之中會有所變化，但模型持續穩定收到請求，因此保持推論容量常駐在線是可以接受的。\n\n哪個部署目標最能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Deploy the model to SageMaker Serverless Inference, and accept cold starts after idle traffic periods.",
        "text_zh": "將模型部署至 SageMaker Serverless Inference，並接受閒置流量期間後的冷啟動（Cold Starts）。",
        "is_correct": false,
        "feedback": "SageMaker Serverless Inference is useful when workloads have idle periods or uneven traffic and can tolerate cold starts. The checkout service needs consistently low latency while users are waiting, so cold-start behavior is a poor fit.",
        "feedback_zh": "SageMaker Serverless Inference 適合有閒置時段或不規則流量、且能容忍冷啟動的工作負載。結帳服務在使用者等待時需要持續低延遲，因此冷啟動行為並不合適。"
      },
      {
        "letter": "B",
        "text": "Run the model in recurring SageMaker Processing jobs, and have the app read prediction files from Amazon S3.",
        "text_zh": "在定期執行的 SageMaker Processing 作業中執行模型，並讓應用程式從 Amazon S3 讀取預測檔案。",
        "is_correct": false,
        "feedback": "SageMaker Processing jobs are designed for managed data processing, feature engineering, and model evaluation workloads. Running recurring jobs and reading files from Amazon S3 would not provide immediate predictions for live checkout requests.",
        "feedback_zh": "SageMaker Processing 作業是專為受管資料處理、特徵工程與模型評估工作負載設計。執行定期作業並從 Amazon S3 讀取檔案無法為即時結帳請求提供立即預測。"
      },
      {
        "letter": "C",
        "text": "Deploy the model to a SageMaker AI asynchronous endpoint, and have the app poll for completed outputs.",
        "text_zh": "將模型部署至 SageMaker AI 非同步端點（Asynchronous Endpoint），並讓應用程式輪詢（Poll）已完成的輸出。",
        "is_correct": false,
        "feedback": "Asynchronous Inference queues requests and returns results later, which is useful for long-running processing when the caller can be notified or poll. The checkout flow needs the prediction before the transaction can continue, so a queued pattern does not meet the interactive requirement.",
        "feedback_zh": "Asynchronous Inference 會將請求排入佇列並稍後回傳結果，適合長時間處理且呼叫端可接收通知或輪詢的情境。結帳流程在交易繼續前就需要預測結果，因此佇列模式不符合互動式需求。"
      },
      {
        "letter": "D",
        "text": "Deploy the model to a SageMaker AI real-time endpoint, and enable endpoint autoscaling for traffic changes.",
        "text_zh": "將模型部署至 SageMaker AI 即時端點（Real-time Endpoint），並啟用端點自動擴展（Endpoint Autoscaling）以因應流量變化。",
        "is_correct": true,
        "feedback": "A SageMaker AI real-time endpoint is intended for interactive inference when an application needs an immediate response. Endpoint autoscaling lets the hosted capacity adjust as request volume changes, while keeping the model available for online calls.",
        "feedback_zh": "SageMaker AI 即時端點專為應用程式需要立即回應的互動式推論而設計。端點自動擴展能讓託管容量隨著請求量變化自動調整，同時保持模型隨時可用於線上呼叫。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "For an online application that must make a decision in the user's request path, a SageMaker AI real-time endpoint is the appropriate deployment target. Real-time endpoints keep inference infrastructure available so the application can invoke the model and receive a response synchronously.\n\nAutoscaling addresses the separate issue of variable demand by adjusting endpoint capacity as traffic changes. This trades some ongoing compute cost for lower and more predictable latency, which is usually the right tradeoff for checkout, fraud scoring, recommendations, and other interactive workloads.\n\nServerless Inference is better when traffic is intermittent and occasional cold starts are acceptable. Asynchronous Inference is better when requests can be queued and completed later. SageMaker Processing is for managed processing and evaluation jobs, not for serving live predictions to a waiting application. For more deployment target guidance, see SageMaker AI inference deployment options [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html].",
    "explanation_zh": "對於必須在使用者請求路徑中做出決策的線上應用程式，SageMaker AI 即時端點（Real-time Endpoint）是適當的部署目標。即時端點會讓推論基礎架構保持在線，使應用程式能夠同步叫用模型並立即獲得回應。\n\n自動擴展（Autoscaling）則解決了需求波動的獨立問題，能隨著流量變化調整端點容量。這以一定的持續運算成本換取更低且更可預測的延遲，對結帳、詐欺評分、推薦系統與其他互動式工作負載而言通常是正確的權衡。\n\nServerless Inference 較適合間歇性流量且可接受偶爾冷啟動的情境；Asynchronous Inference 適合可排隊稍後完成的請求；SageMaker Processing 則用於受管處理與評估作業，而非為等待中的應用程式提供即時預測。更多部署目標指引請參閱 SageMaker AI 推論部署選項 [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html]。",
    "ai_summary": {
      "key_points": "本題核心考點為 Amazon SageMaker AI 四種主要推論/執行選項的選型比較。關鍵需求是結帳流程的互動式同步低延遲（不可接受冷啟動）、高流量尖峰彈性伸縮，且流量持續穩定可接受常駐容量。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "SageMaker Serverless Inference 適合間歇性、有閒置期且能容忍冷啟動延遲的工作負載，不符合結帳時持續低延遲的需求，不適合本題。"
        },
        {
          "letter": "B",
          "purpose": "SageMaker Processing 用於批次資料前處理、特徵工程或離線模型評估，無法提供同步即時的線上推論 API，不適合本題。"
        },
        {
          "letter": "C",
          "purpose": "SageMaker Asynchronous Inference 適合大型酬載（最高 1GB）與長處理時間（最高 1 小時）、採佇列非同步處理的場景，不適合需即時回應的結帳互動流程。"
        },
        {
          "letter": "D",
          "purpose": "SageMaker Real-time Endpoint 提供常駐在線、低延遲的同步推論，搭配 Endpoint Autoscaling 可自動因應熱門開賣時段的流量暴增，完全符合題意。"
        }
      ]
    }
  },
  {
    "id": 36,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A wind farm operations team receives turbine telemetry as CSV records from field gateways. The team must transform each record to JSON, drop records that fail validation, and load the curated output into Amazon S3 within a few minutes for downstream feature engineering. The team does not need record replay or multiple custom consumers, and wants to minimize operational overhead.\n\nWhich solution will meet these requirements?",
    "question_zh": "某風力發電場維運團隊從現場閘道器接收 CSV 格式的渦輪機遙測紀錄。團隊必須將每筆紀錄轉換為 JSON、捨棄未通過驗證的紀錄，並在幾分鐘內將整理後的輸出載入至 Amazon S3，供下游特徵工程使用。團隊不需要紀錄重播（Replay）或多個自訂取用者，且希望將維運負擔降至最低。\n\n哪個解決方案能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Run an Amazon EMR Spark Streaming application that transforms the gateway records and writes curated records to Amazon S3.",
        "text_zh": "執行 Amazon EMR Spark Streaming 應用程式，轉換閘道器紀錄並將整理後的紀錄寫入 Amazon S3。",
        "is_correct": false,
        "feedback": "Spark Streaming can transform streaming data, but an EMR application introduces cluster or job operations that are not needed for this simple delivery pipeline. This option is better suited for more complex analytics or reusable Spark logic, not the lowest-overhead CSV-to-JSON stream delivery case.",
        "feedback_zh": "Spark Streaming 雖能轉換串流資料，但 EMR 應用程式會帶來此簡單傳遞管線所不需要的叢集或作業維運負擔。此選項較適合複雜分析或可重複使用的 Spark 邏輯，而非最低負擔的 CSV 轉 JSON 串流傳遞情境。"
      },
      {
        "letter": "B",
        "text": "Schedule an AWS Glue batch ETL job that transforms raw S3 objects and writes curated records to another Amazon S3 prefix.",
        "text_zh": "排程執行 AWS Glue 批次 ETL 作業，轉換原始 S3 物件並將整理後的紀錄寫入另一個 Amazon S3 前綴（Prefix）。",
        "is_correct": false,
        "feedback": "A scheduled batch job can transform data after the raw files have landed in S3, but it is not the most direct way to transform records in the streaming ingestion path. The requirement is to process incoming records within minutes while minimizing operational work, which fits a managed Firehose delivery stream with Lambda transformation better.",
        "feedback_zh": "排程批次作業只能在原始檔案落地至 S3 後才進行轉換，並非在串流擷取路徑中直接轉換紀錄的最直接方式。本題要求在數分鐘內處理傳入紀錄並將維運降至最低，採用受管的 Firehose 傳遞串流搭配 Lambda 轉換更為合適。"
      },
      {
        "letter": "C",
        "text": "Configure Kinesis Data Streams with an AWS Lambda consumer and custom code that writes curated records to Amazon S3.",
        "text_zh": "設定 Kinesis Data Streams 搭配 AWS Lambda 取用者與自訂程式碼，將整理後的紀錄寫入 Amazon S3。",
        "is_correct": false,
        "feedback": "Kinesis Data Streams is appropriate when applications need custom producers or consumers, replay, or multiple consumers. The scenario does not require those capabilities, so this approach adds unnecessary stream management and delivery logic compared with Data Firehose.",
        "feedback_zh": "Kinesis Data Streams 適用於應用程式需要自訂產生者或取用者、資料重播或多個取用者的情境。本題並不需要這些功能，相較於 Data Firehose，此做法會增加不必要的串流管理與傳遞寫入邏輯。"
      },
      {
        "letter": "D",
        "text": "Configure Amazon Data Firehose with an AWS Lambda transformation and an Amazon S3 destination for curated records.",
        "text_zh": "設定 Amazon Data Firehose，搭配 AWS Lambda 轉換並將 Amazon S3 設為整理後紀錄的目的地。",
        "is_correct": true,
        "feedback": "Amazon Data Firehose is a fully managed service that can buffer streaming records, invoke Lambda for transformation, and deliver the results to Amazon S3. This approach supports simple streaming ETL such as CSV-to-JSON conversion and filtering without requiring the team to operate a stream-processing application.",
        "feedback_zh": "Amazon Data Firehose 是全受管服務，可緩衝串流紀錄、叫用 Lambda 進行轉換，並將結果傳遞至 Amazon S3。此方法支援簡單的串流 ETL（如 CSV 轉 JSON 與過濾），無需團隊維運串流處理應用程式。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "Amazon Data Firehose is designed for managed, near-real-time ingestion into destinations such as Amazon S3, Amazon Redshift, Amazon OpenSearch Service, and HTTP endpoints. When the transformation is straightforward, such as converting CSV to JSON, enriching records, or filtering invalid records, Firehose can invoke an AWS Lambda function before delivering the records to the destination.\n\nThe important tradeoff is capability versus operational overhead. Kinesis Data Streams gives more control, including replay and multiple consumers, but it also requires consumer-side processing and destination-writing logic. Spark Streaming on Amazon EMR or AWS Glue is useful for more complex streaming analytics and feature calculations, but it is more than the scenario requires for a simple buffered transform and load pipeline.\n\nFor this use case, Firehose handles buffering, scaling, delivery, and integration with S3, while Lambda handles the record-level transformation. See Transform source data in Amazon Data Firehose [https://docs.aws.amazon.com/firehose/latest/dev/data-transformation.html] for how Firehose invokes Lambda during delivery, and Data transformation status model [https://docs.aws.amazon.com/firehose/latest/dev/data-transformation-status-model.html] for the expected transformation response structure.",
    "explanation_zh": "Amazon Data Firehose 專為受管、近即時（Near-real-time）的資料擷取而設計，可將資料傳遞至 Amazon S3、Amazon Redshift、Amazon OpenSearch Service 與 HTTP 端點等目的地。當轉換邏輯單純（例如將 CSV 轉為 JSON、擴充紀錄或過濾無效紀錄）時，Firehose 可在將紀錄傳遞至目的地前自動叫用 AWS Lambda 函式。\n\n此處的重要權衡在於「功能彈性」與「維運負擔」。Kinesis Data Streams 提供更高的控制力，包括資料重播與多個取用者，但也需要自行維護取用端處理與目的地寫入邏輯。Amazon EMR 或 AWS Glue 上的 Spark Streaming 適合更複雜的串流分析與特徵計算，但對於簡單的緩衝轉換與載入管線而言過於繁重。\n\n在此使用案例中，Firehose 負責緩衝、擴展、傳遞與 S3 整合，而 Lambda 負責單筆紀錄層級的轉換。關於 Firehose 在傳遞期間如何叫用 Lambda，請參閱在 Amazon Data Firehose 中轉換來源資料 [https://docs.aws.amazon.com/firehose/latest/dev/data-transformation.html]；關於預期的轉換回應結構，請參閱資料轉換狀態模型 [https://docs.aws.amazon.com/firehose/latest/dev/data-transformation-status-model.html]。",
    "ai_summary": {
      "key_points": "本題核心考點為 AWS 近即時串流資料擷取與輕量轉換（Streaming ETL）的架構選型。關鍵條件包含：CSV 轉 JSON 與驗證過濾、數分鐘內寫入 S3、不需要重播或多取用者，且要求最低維運負擔。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Amazon EMR Spark Streaming 適合複雜的大規模分散式串流分析與狀態計算，但需管理叢集與作業，對單純格式轉換與過濾而言維運負擔過高，不適合本題。"
        },
        {
          "letter": "B",
          "purpose": "AWS Glue 批次 ETL 作業適合定期處理已存在 S3 的批次檔案，而非在串流擷取路徑上近即時（數分鐘內）進行輕量轉換與傳遞，不適合本題。"
        },
        {
          "letter": "C",
          "purpose": "Amazon Kinesis Data Streams 適合需要低於秒級延遲、資料重播（Replay）或多個獨立取用者的場景，但需自行處理分片管理與寫入 S3 的程式碼，維運高於 Firehose，不適合本題。"
        },
        {
          "letter": "D",
          "purpose": "Amazon Data Firehose 是全受管的近即時傳遞服務，內建緩衝、自動擴展、Lambda 單筆轉換/過濾整合與原生 S3 輸出，維運負擔最低，完全符合題意。"
        }
      ]
    }
  },
  {
    "id": 37,
    "domain": "Domain 4: Operating, Monitoring, and Securing ML and AI Solutions",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A precision agriculture analytics provider runs several containerized ML utilities on the same Amazon ECS cluster by using the EC2 launch type. One evaluator service must invoke an approved Amazon Bedrock foundation model and read an evaluation prompt dataset from a single Amazon S3 prefix. Other services on the cluster must not receive these Bedrock or S3 permissions. The team must avoid embedding long-lived credentials in containers.\n\nWhich solution best meets these requirements?",
    "question_zh": "某精準農業分析供應商使用 EC2 啟動類型，在同一個 Amazon ECS 叢集上執行數個容器化 ML 公用程式。其中一個評估器服務（Evaluator Service）必須叫用已核准的 Amazon Bedrock 基礎模型，並從單一 Amazon S3 前綴讀取評估提示資料集。叢集上的其他服務不得取得這些 Bedrock 或 S3 權限。團隊也必須避免在容器中嵌入長期憑證。\n\n哪個解決方案最能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Assign an ECS task role to the evaluator task with scoped Bedrock invoke access and S3 read access to the prefix.",
        "text_zh": "為評估器任務指派一個 ECS Task Role，並授予限定範圍的 Bedrock 叫用權限與該 S3 前綴的讀取權限。",
        "is_correct": true,
        "feedback": "This approach gives only the evaluator task the permissions that the evaluator service needs. ECS task roles provide temporary credentials to a specific task, which avoids hard-coded credentials and supports least privilege across services on the same cluster.",
        "feedback_zh": "此方法僅授予評估器任務該服務所需的權限。ECS Task Role 為特定任務提供臨時憑證，既能避免硬編碼憑證，也能在共用同一叢集的多個服務之間落實最小權限原則。"
      },
      {
        "letter": "B",
        "text": "Store a Bedrock API key in Secrets Manager and let the evaluator task read the key at container startup.",
        "text_zh": "將 Bedrock API 金鑰儲存於 Secrets Manager，並讓評估器任務在容器啟動時讀取該金鑰。",
        "is_correct": false,
        "feedback": "Secrets Manager can protect a secret at rest and control who can retrieve it, but this approach still distributes a bearer credential to the workload. For production AWS workloads, IAM roles with temporary credentials are preferred over API keys for least-privilege authorization.",
        "feedback_zh": "Secrets Manager 雖可保護靜態機密並控管誰能擷取，但此做法仍會將 Bearer 憑證分發給工作負載。對於 AWS 正式環境工作負載，使用具備臨時憑證的 IAM 角色比 API 金鑰更適合落實最小權限授權。"
      },
      {
        "letter": "C",
        "text": "Add the same Bedrock and S3 permissions to the ECS container instance profile used by all shared cluster nodes.",
        "text_zh": "將相同的 Bedrock 與 S3 權限新增至所有共用叢集節點使用的 ECS 容器執行個體設定檔（Container Instance Profile）。",
        "is_correct": false,
        "feedback": "The container instance profile is intended for the ECS agent and host-level operations, not for per-application authorization. Adding application permissions to the shared instance profile can expose the permissions to other workloads on the same cluster, which does not meet least privilege.",
        "feedback_zh": "容器執行個體設定檔是用於 ECS 代理程式與主機層級操作，而非個別應用程式授權。將應用程式權限加入共用的執行個體設定檔，會將權限暴露給同一叢集上的其他工作負載，不符合最小權限原則。"
      },
      {
        "letter": "D",
        "text": "Attach the AmazonSageMakerFullAccess managed policy to the evaluator task role and rely on application code checks.",
        "text_zh": "將 AmazonSageMakerFullAccess 受管政策附加至評估器任務角色，並依賴應用程式程式碼檢查來控管存取。",
        "is_correct": false,
        "feedback": "A broad managed policy grants more permissions than the evaluator service needs and is not targeted to the stated Bedrock and S3 access pattern. Application code checks are not a substitute for IAM enforcement because other code paths or future changes could bypass those checks.",
        "feedback_zh": "過於寬鬆的受管政策授予的權限遠超評估器服務所需，且未針對所述的 Bedrock 與 S3 存取模式進行限定。應用程式程式碼檢查無法取代 IAM 強制控管，因為其他程式碼路徑或未來變更可能繞過這些檢查。"
      }
    ],
    "correct_answers": [
      "A"
    ],
    "explanation": "Least privilege means granting the minimum AWS permissions to the identity that actually performs the work. In this scenario, the evaluator container is the workload that needs access, so the access should be attached to the workload identity, not to every EC2 container instance in the cluster.\n\nFor ECS tasks, a task role lets each task receive AWS temporary credentials for its own role. That design separates application permissions from the instance profile that the ECS agent uses for host-level actions such as pulling images or publishing logs. The result is a cleaner security boundary when multiple services share the same cluster.\n\nAmazon Bedrock production applications should use IAM authorization with scoped permissions instead of embedding API keys or broad managed policies. AWS provides examples for controlling Bedrock model access with IAM in Amazon Bedrock identity-based policy examples [https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_id-based-policy-examples.html]. For AWS ML workloads that need artifact access in S3, the same principle applies: grant access only to the needed bucket or prefix, as illustrated in SageMaker AI execution roles [https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html].",
    "explanation_zh": "最小權限原則（Least Privilege）是指僅將最少的 AWS 權限授予實際執行工作的身分。在此情境中，評估器容器是唯一需要存取的工作負載，因此存取權限應附加於該工作負載身分，而非附加於叢集中的每一個 EC2 容器執行個體。\n\n對於 ECS 任務而言，Task Role 可讓每個任務接收屬於自己角色的 AWS 臨時憑證。這種設計將應用程式權限與 ECS 代理程式用於主機層級動作（例如拉取映像檔或發佈日誌）的執行個體設定檔（Instance Profile）分離。當多個服務共用同一叢集時，這能建立更清晰的安全邊界。\n\nAmazon Bedrock 正式環境應用程式應使用具備限定範圍權限的 IAM 授權，而非嵌入 API 金鑰或使用過於寬泛的受管政策。AWS 在 Amazon Bedrock 身分型政策範例 [https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_id-based-policy-examples.html] 中提供了以 IAM 控制 Bedrock 模型存取的範例。對於需要存取 S3 成品的 AWS ML 工作負載，同樣適用此原則：僅授予所需儲存貯體或前綴的存取權，如 SageMaker AI 執行角色 [https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html] 所示。",
    "ai_summary": {
      "key_points": "本題核心考點為 Amazon ECS（EC2 啟動類型）共用叢集中的細粒度 IAM 權限隔離與最小權限實作。關鍵需求是只讓特定評估器服務存取指定 Bedrock 模型與單一 S3 前綴，不外溢給其他服務，且不使用長期憑證。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "ECS Task Role 專為個別任務提供臨時 IAM 憑證與應用程式級權限隔離，搭配限定特定 Bedrock 模型與單一 S3 前綴的政策，完全符合最小權限與無長期憑證需求。"
        },
        {
          "letter": "B",
          "purpose": "AWS Secrets Manager 適合管理外部服務密鑰，但對 AWS 原生服務（如 Bedrock）仍分發長期 Bearer API 金鑰，不如直接使用 IAM 臨時憑證安全，不適合本題。"
        },
        {
          "letter": "C",
          "purpose": "ECS Container Instance Profile 套用於 EC2 主機層級（供 ECS Agent 使用），將業務權限放於此會讓同叢集所有服務共用，破壞隔離性，不適合本題。"
        },
        {
          "letter": "D",
          "purpose": "AmazonSageMakerFullAccess 屬於過度寬鬆的受管政策且非針對 Bedrock/S3 精準授權；以應用程式碼檢查替代 IAM 控管也無法防止權限濫用，不適合本題。"
        }
      ]
    }
  },
  {
    "id": 38,
    "domain": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A travel insurance provider's AI engineering team fine-tunes a custom foundation model in Amazon Bedrock with newly reviewed claims conversations each month. The application also uses an Amazon Bedrock knowledge base for policy excerpts, but the policy documents are not changing during this retraining cycle. The team needs the CI/CD process to block poor retrained model versions before traffic moves to the new custom model. Because generated wording can vary between runs, the check must judge response quality for normal cases, edge cases, and key business scenarios rather than require identical text.\n\nWhich approach will meet these requirements?",
    "question_zh": "某旅遊保險供應商的 AI 工程團隊每月使用新審查的理賠對話，在 Amazon Bedrock 中微調（Fine-tune）一個自訂基礎模型。該應用程式也使用 Amazon Bedrock Knowledge Base 來提供保單條款摘錄，但在此次重新訓練週期中保單文件並未變更。團隊需要 CI/CD 流程在將流量切換至新的自訂模型之前，先阻擋表現不佳的重新訓練模型版本。由於每次執行產生的措辭可能不同，該檢查必須針對一般情境、邊界案例（Edge Cases）與關鍵業務場景評估回應品質，而非要求字句完全相同。\n\n哪種方法能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Run unit tests that compare every response with a stored answer string, and promote the custom model only when all strings match.",
        "text_zh": "執行單元測試將每個回應與已儲存的答案字串比對，只有在所有字串完全相符時才升級自訂模型。",
        "is_correct": false,
        "feedback": "Exact string comparison is a brittle anti-pattern for generative AI regression testing. A retrained model can produce an acceptable answer with different wording, so this approach can reject good model versions or encourage overly rigid prompts.",
        "feedback_zh": "精確字串比對是生成式 AI 迴歸測試的脆弱反模式。重新訓練的模型可能以不同措辭產生可接受的答案，因此此做法會誤拒良好的模型版本或迫使提示變得過度僵化。"
      },
      {
        "letter": "B",
        "text": "Run CountTokens on the evaluation prompts after each fine-tuning job, and promote the custom model only when estimated token use decreases.",
        "text_zh": "在每次微調作業後對評估提示執行 CountTokens，只有在預估 Token 使用量減少時才升級自訂模型。",
        "is_correct": false,
        "feedback": "Token counting is useful for estimating or controlling inference cost. It does not measure whether the retrained model gives accurate, safe, or business-appropriate responses for the required scenarios.",
        "feedback_zh": "計算 Token 數有助於預估或控制推論成本，但無法衡量重新訓練的模型在必要情境中是否給出準確、安全或符合業務需求的回應。"
      },
      {
        "letter": "C",
        "text": "Run StartIngestionJob for the application knowledge base after each fine-tuning job, and promote the custom model only when ingestion completes.",
        "text_zh": "在每次微調作業後對應用程式知識庫執行 StartIngestionJob，只有在匯入完成時才升級自訂模型。",
        "is_correct": false,
        "feedback": "A knowledge base ingestion job refreshes the retrieval index when source documents change. The scenario requires judging the quality of a newly fine-tuned custom model, and the policy documents are not changing during this retraining cycle.",
        "feedback_zh": "知識庫匯入作業（Ingestion Job）是在來源文件變更時用來更新檢索索引。本情境需要評估新微調自訂模型的品質，且保單文件在此次重新訓練週期中並未變更。"
      },
      {
        "letter": "D",
        "text": "Run a fixed Bedrock Evaluations prompt set after each fine-tuning job, and promote the custom model only when quality thresholds pass.",
        "text_zh": "在每次微調作業後執行一組固定的 Bedrock Evaluations 提示集，只有在通過品質閾值時才升級自訂模型。",
        "is_correct": true,
        "feedback": "This approach treats retraining as a versioned model change and adds a quality gate before promotion. A fixed evaluation dataset with threshold-based scoring is appropriate for generative outputs because valid responses can differ in wording while still meeting the required criteria.",
        "feedback_zh": "此方法將重新訓練視為版本化的模型變更，並在升級前加入品質閘門（Quality Gate）。固定評估資料集搭配基於閾值的評分非常適合生成式輸出，因為有效回應的措辭可以不同，但仍需符合既定標準。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "Retraining a generative AI model should be treated as a controlled artifact change in the deployment process. The important mechanism is not to prove that the new model repeats old text exactly, but to verify that the new model meets measurable quality criteria on a stable set of prompts that represent routine cases, edge cases, and business-critical scenarios.\n\nAmazon Bedrock model customization supports creating custom models from training data, and those custom model versions should be evaluated before production promotion. See Custom models in Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html] and Submit a model customization job [https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-submit.html]. In a CI/CD workflow, a threshold-based evaluation gate aligns with how foundation model responses behave, since semantically correct answers can vary in phrasing.\n\nToken counting is valuable for cost and prompt-size management, but it is not a substitute for quality evaluation. Knowledge base ingestion is the right mechanism when retrieval source documents are added, modified, or deleted, but it does not retrain the foundation model or validate the newly customized model. If the retraining process is orchestrated as a repeatable workflow, services such as SageMaker Pipelines can organize processing, training, evaluation, registration, and deployment steps as a DAG, as described in Define a pipeline [https://docs.aws.amazon.com/sagemaker/latest/dg/define-pipeline.html].",
    "explanation_zh": "重新訓練生成式 AI 模型應被視為部署流程中受控的成品變更。關鍵機制並非證明新模型能一字不差地重現舊文字，而是驗證新模型在一組涵蓋常規情境、邊界案例與關鍵業務場景的穩定提示集上，是否達到可量化的品質標準。\n\nAmazon Bedrock 模型自訂功能支援從訓練資料建立自訂模型，且這些自訂模型版本在升級至正式環境前都應經過評估。請參閱 Amazon Bedrock 中的自訂模型 [https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html] 與提交模型自訂作業 [https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-submit.html]。在 CI/CD 工作流程中，基於閾值的評估閘門符合基礎模型回應的特性，因為語意正確的答案在措辭上本就可能有所變化。\n\nToken 計數對成本與提示長度管理很有價值，但無法取代品質評估。知識庫匯入則是在新增、修改或刪除檢索來源文件時的正確機制，但它既不會重新訓練基礎模型，也無法驗證新自訂的模型。若要將重新訓練流程編排為可重複的工作流程，可使用如 SageMaker Pipelines 等服務，將處理、訓練、評估、註冊與部署步驟組織成 DAG，詳見定義管線 [https://docs.aws.amazon.com/sagemaker/latest/dg/define-pipeline.html]。",
    "ai_summary": {
      "key_points": "本題核心考點為 Amazon Bedrock 自訂微調模型（Fine-tuned Custom Model）的 CI/CD 品質閘門（Quality Gate）設計。關鍵在於每次微調後需自動驗證一般、邊界與業務場景的語意品質（允許措辭變化），且須排除無關的知識庫更新或 Token 計算干擾。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "精確字串比對單元測試無法適應 GenAI 每次生成措辭的合理變異，容易誤擋表現良好的微調模型版本，不適合本題。"
        },
        {
          "letter": "B",
          "purpose": "CountTokens API 用於估算輸入或提示的 Token 數量以評估成本與上下文長度限制，與衡量模型回答品質無關，不適合本題。"
        },
        {
          "letter": "C",
          "purpose": "StartIngestionJob API 用於在來源文件異動時同步更新 Amazon Bedrock Knowledge Base 的向量索引；本題保單文件未變動且目標是驗證微調模型品質，不適合本題。"
        },
        {
          "letter": "D",
          "purpose": "在 CI/CD 中針對固定評估提示集執行 Amazon Bedrock Model Evaluations 並設定品質閾值閘門，能客觀驗證微調後模型的語意與業務表現再決定是否升級，完全符合題意。"
        }
      ]
    }
  },
  {
    "id": 39,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A wildlife conservation research group is preparing a multimodal dataset for a model that classifies animal rescue cases. Each record includes numeric sensor readings, ranger notes, and camera-trap images. The records include a community-stewardship facet that the group wants to audit for bias and a multiclass triage label such as observe, treat, relocate, or release. Before training, an ML engineer must compare the full triage-label distribution between facet values for each modality-specific slice. The engineer needs a metric that captures the overall absolute difference across all label categories, not only representation counts or the rate of one label.\n\nWhich approach will meet these requirements?",
    "question_zh": "某野生動物保育研究團隊正在為一個動物救援案件分類模型準備多模態（Multimodal）資料集。每筆紀錄皆包含數值感測器讀數、巡守員筆記與自動相機影像。這些紀錄包含團隊想要稽核偏見的「社區共管（Community-stewardship）」面向（Facet），以及多類別檢傷分類標籤（例如觀察、治療、遷移或野放）。在訓練之前，ML 工程師必須針對每個模態專屬切片（Modality-specific Slice），比較不同面向值之間的完整檢傷分類標籤分佈。工程師需要一個能捕捉所有標籤類別整體絕對差異的指標，而不只是樣本數代表性或單一標籤的比率。\n\n哪種方法能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Calculate Class Imbalance across record counts for each audited facet and modality slice, then oversample smaller facet groups without comparing category-level outcomes.",
        "text_zh": "針對每個受稽核面向與模態切片計算 Class Imbalance（類別不平衡），接著對較小的面向群組進行過採樣（Oversample），而不比較各類別的結果分佈。",
        "is_correct": false,
        "feedback": "Class Imbalance identifies whether one facet value has fewer or more records than another. Equalizing record counts alone can miss biased triage outcomes, because two facet groups can have similar sample sizes but very different label distributions.",
        "feedback_zh": "Class Imbalance 辨識的是一個面向值的紀錄數是否比另一個多或少。僅平衡紀錄數量可能會遺漏偏頗的檢傷結果，因為兩個面向群組即使樣本數相近，其標籤分佈仍可能大不相同。"
      },
      {
        "letter": "B",
        "text": "Calculate Total Variation Distance across triage-label distributions for each audited facet and modality slice, then rebalance or add meaning-preserving examples where divergence is high.",
        "text_zh": "針對每個受稽核面向與模態切片計算檢傷標籤分佈的 Total Variation Distance（TVD），接著在差異過高處進行重新平衡或補充保留語意的樣本。",
        "is_correct": true,
        "feedback": "Total Variation Distance is half the L1-norm difference between outcome distributions for facet values. It sums the absolute differences across label categories and applies the 1/2 factor, so it can compare multiclass distributions across numeric, text, and image slices.",
        "feedback_zh": "Total Variation Distance 是不同面向值之間結果分佈 L1 範數差異的一半。它會加總所有標籤類別的絕對差異並乘以 1/2，因此能跨數值、文字與影像切片比較多類別標籤分佈。"
      },
      {
        "letter": "C",
        "text": "Calculate Difference in Proportions of Labels for each audited facet and modality slice, then rebalance the favorable class while leaving other categories unchanged.",
        "text_zh": "針對每個受稽核面向與模態切片計算 Difference in Proportions of Labels（DPL），接著僅重新平衡有利類別而保持其他類別不變。",
        "is_correct": false,
        "feedback": "Difference in Proportions of Labels focuses on imbalance in positive outcomes between facet values. That approach can be useful for a favorable versus unfavorable label comparison, but it does not measure the full multiclass label distribution requested here.",
        "feedback_zh": "Difference in Proportions of Labels 聚焦於不同面向值之間正向結果的不平衡。此方法適合用於比較有利與不利標籤的二元情境，但無法衡量本題要求的完整多類別標籤分佈。"
      },
      {
        "letter": "D",
        "text": "Calculate BERTScore between ranger notes and reference summaries for each audited facet and modality slice, then rewrite low-scoring notes and reuse the score for image assets.",
        "text_zh": "針對每個受稽核面向與模態切片，計算巡守員筆記與參考摘要之間的 BERTScore，接著改寫低分筆記並將該分數套用於影像資產。",
        "is_correct": false,
        "feedback": "BERTScore evaluates semantic similarity between generated text and reference text by using contextual embeddings. It is not a pre-training bias metric for comparing numeric, text, and image label distributions, and rewriting notes can compromise training-data integrity.",
        "feedback_zh": "BERTScore 是利用上下文嵌入向量來評估生成文字與參考文字之間的語意相似度，並非用於比較數值、文字與影像標籤分佈的訓練前偏見指標，且改寫筆記會破壞訓練資料的完整性。"
      }
    ],
    "correct_answers": [
      "B"
    ],
    "explanation": "For this scenario, the important distinction is between representation bias and outcome distribution bias. Class Imbalance tells you whether facet values are overrepresented or underrepresented in the dataset, but it does not tell you whether the labels attached to those examples are distributed differently. Difference in Proportions of Labels is narrower because it focuses on differences in positive outcome rates, which is not enough when the target has several meaningful categories.\n\nTotal Variation Distance is appropriate when the engineer needs an aggregate absolute difference between categorical outcome distributions. In a multimodal preparation workflow, the same metric should be applied consistently to modality-specific slices, such as records dominated by numeric measurements, text notes, or image evidence. If a high divergence is found, the safer remediation is to add valid samples, rebalance, or use domain-preserving augmentation rather than changing the intended meaning of existing records. AWS documents these pre-training bias metrics in the SageMaker bias measurement guidance, including how different metrics answer different fairness questions: Measure pretraining bias [https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html].",
    "explanation_zh": "在此情境中，關鍵在於區分「代表性偏見（Representation Bias）」與「結果分佈偏見（Outcome Distribution Bias）」。Class Imbalance（CI）只能告訴你各面向值在資料集中是否過度代表或代表不足，但無法告訴你附加在這些樣本上的標籤分佈是否不同。Difference in Proportions of Labels（DPL）的範圍則較窄，因為它聚焦於正向結果比率的差異，當目標變數具有多個具意義的類別時並不夠用。\n\n當工程師需要衡量類別型結果分佈之間的整體絕對差異時，Total Variation Distance（TVD）是最適當的指標。在多模態資料準備工作流程中，應將相同的指標一致地套用於各模態專屬切片（例如以數值量測、文字筆記或影像證據為主的紀錄）。如果發現高度分歧，較安全的修復方式是補充有效樣本、重新平衡或使用保留領域意義的資料擴增，而不是竄改現有紀錄的原意。AWS 在 SageMaker 偏見衡量指引中詳細說明了這些訓練前偏見指標，包括不同指標如何回答不同的公平性問題：衡量訓練前偏見 [https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html]。",
    "ai_summary": {
      "key_points": "本題核心考點為 Amazon SageMaker Clarify 的訓練前偏見指標（Pre-training Bias Metrics）選型。關鍵需求是針對「多類別（Multiclass）」標籤，比較不同受稽核面向（Facet）在各模態切片中「完整標籤分佈的整體絕對差異」，而非僅看樣本數或單一正向標籤比例。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Class Imbalance（CI）只衡量各面向值的樣本數量差距（代表性偏見），無法偵測樣本數相近但多類別標籤分佈不同的情況，不適合本題。"
        },
        {
          "letter": "B",
          "purpose": "Total Variation Distance（TVD）計算兩面向群組間多類別標籤分佈之 L1 絕對差異總和的一半，專為比較完整多類別分佈差異而設計，完全符合題意。"
        },
        {
          "letter": "C",
          "purpose": "Difference in Proportions of Labels（DPL）衡量不同面向值獲得「單一正向/有利標籤」的比例差距，適用於二元分類情境，無法捕捉完整多類別分佈差異，不適合本題。"
        },
        {
          "letter": "D",
          "purpose": "BERTScore 是 NLP 語意相似度評估指標，並非資料集偏見稽核指標，無法套用於數值與影像切片，且任意改寫原始筆記會損害資料真實性，不適合本題。"
        }
      ]
    }
  },
  {
    "id": 40,
    "domain": "Domain 2: ML Model and Foundation Model (FM) Development",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A museum digitization lab is fine-tuning a text generation model in Amazon SageMaker AI to create catalog descriptions from curator notes. Training metrics in MLflow and TensorBoard show that training loss keeps decreasing, but validation loss reaches its minimum halfway through training and then increases during later passes over the dataset. The lab wants to reduce overfitting without increasing training cost.\n\nWhich adjustment should the ML engineer make for the next training run?",
    "question_zh": "一間博物館數位化實驗室正在 Amazon SageMaker AI 中微調一個文字生成模型，以根據策展人筆記建立館藏目錄描述。MLflow 與 TensorBoard 中的訓練指標顯示，訓練損失（training loss）持續下降，但驗證損失（validation loss）在訓練進行到一半時達到最低點，隨後在後續遍歷資料集的過程中上升。實驗室希望在不增加訓練成本的情況下減少過擬合（overfitting）。\n\nML 工程師在下一次訓練執行時應該進行哪項調整？",
    "options": [
      {
        "letter": "A",
        "text": "Increase the epoch count or maximum training steps to keep reducing training loss.",
        "text_zh": "增加 epoch 數或最大訓練步數（maximum training steps），以持續降低訓練損失。",
        "is_correct": false,
        "feedback": "This adjustment is incorrect because additional passes over the data are likely to worsen the observed overfitting pattern. Training loss alone is not the right signal when validation loss is already increasing.",
        "feedback_zh": "這項調整不正確，因為對資料進行額外的遍歷很可能會惡化已觀察到的過擬合模式。當驗證損失已經開始上升時，單看訓練損失並不是正確的判斷訊號。"
      },
      {
        "letter": "B",
        "text": "Decrease the batch size while keeping the epoch count unchanged for the next run.",
        "text_zh": "在下一次執行中保持 epoch 數不變，同時減少批次大小（batch size）。",
        "is_correct": false,
        "feedback": "This adjustment is incorrect because a smaller batch size changes optimization behavior and can increase the number of updates per epoch. It does not directly stop training at the point where validation performance is best.",
        "feedback_zh": "這項調整不正確，因為較小的批次大小會改變最佳化行為，並可能增加每個 epoch 的參數更新次數，但無法直接讓訓練在驗證表現最佳的時間點停止。"
      },
      {
        "letter": "C",
        "text": "Reduce the epoch count or maximum training steps to stop near the lowest validation loss.",
        "text_zh": "減少 epoch 數或最大訓練步數，使訓練在接近最低驗證損失的位置停止。",
        "is_correct": true,
        "feedback": "This adjustment is correct because the validation loss pattern indicates that the model begins to overfit after a certain point in training. Reducing epochs or training steps stops the run closer to the point where the model generalized best on validation data.",
        "feedback_zh": "這項調整正確，因為驗證損失的變化趨勢表明模型在訓練進行到特定階段後開始過擬合。減少 epoch 數或訓練步數可讓訓練在模型於驗證資料上泛化能力最佳的位置附近結束。"
      },
      {
        "letter": "D",
        "text": "Increase the batch size while keeping the epoch count unchanged for the next run.",
        "text_zh": "在下一次執行中保持 epoch 數不變，同時增加批次大小（batch size）。",
        "is_correct": false,
        "feedback": "This adjustment is incorrect because batch size affects how many examples are used in each optimization update, but it does not directly address excessive training duration. Keeping the same epoch count would still expose the model to the same number of full passes over the dataset.",
        "feedback_zh": "這項調整不正確，因為批次大小影響每次最佳化更新所使用的樣本數，但並未直接解決訓練時間過長的問題。維持相同的 epoch 數仍會讓模型對資料集進行相同次數的完整遍歷。"
      }
    ],
    "correct_answers": [
      "C"
    ],
    "explanation": "When training loss decreases while validation loss increases, the model is fitting the training examples more closely but generalizing worse to unseen data. In that situation, the practical hyperparameter adjustment is to reduce the number of epochs or maximum training steps so training ends closer to the validation-loss minimum.\n\nEpoch count controls how many complete passes the model makes over the training dataset, while step count limits the number of optimizer updates. Both can act as training-duration controls, so lowering either one can reduce overfitting and also reduce training cost. Batch size is important for memory use, convergence behavior, and update stability, but changing batch size while leaving training duration unchanged is not the most direct fix for a model that has already trained too long.\n\nIn practice, teams often use MLflow or TensorBoard curves to identify the point where validation metrics stop improving, then update hyperparameters or add an early stopping strategy for future runs. For related AWS guidance on text generation fine-tuning hyperparameters such as epochCount, batchSize, and learningRate, see SageMaker text generation fine-tuning hyperparameters [https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-llms-finetuning-hyperparameters.html].",
    "explanation_zh": "當訓練損失持續下降而驗證損失卻上升時，表示模型對訓練樣本的擬合越來越緊密，但對未見過資料的泛化能力卻變差。在這種情況下，務實的超參數調整方式是減少 epoch 數或最大訓練步數，使訓練在接近驗證損失最低點時結束。\n\nepoch 數控制模型完整遍歷訓練資料集的次數，而訓練步數（step count）則限制最佳化器（optimizer）的更新次數。兩者皆可作為訓練長度的控制項，因此調降其中任一項都能減少過擬合，同時也能降低訓練成本。批次大小對於記憶體使用、收斂行為與更新穩定性相當重要，但在不改變訓練長度的情況下單純調整批次大小，並不是解決模型訓練過久最直接的方法。\n\n實務上，團隊常會利用 MLflow 或 TensorBoard 曲線找出驗證指標停止改善的時間點，再於後續訓練中更新超參數或加入早停（early stopping）策略。如需更多關於文字生成微調超參數（例如 epochCount、batchSize 與 learningRate）的 AWS 指引，請參閱 SageMaker text generation fine-tuning hyperparameters [https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-llms-finetuning-hyperparameters.html]。",
    "ai_summary": {
      "key_points": "本題核心考點在於透過訓練與驗證損失曲線診斷過擬合（overfitting）並調整訓練超參數。關鍵情境為訓練損失持續下降、但驗證損失在中途達最低點後回升，且限制條件為不能增加訓練成本，因此最直接有效的方法是縮短訓練週期（減少 epochs 或 steps）。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "增加 epoch 或訓練步數適用於模型欠擬合（underfitting）且驗證損失仍在下降的情境；在此處只會加劇過擬合並增加訓練成本。"
        },
        {
          "letter": "B",
          "purpose": "縮小 batch size 用於降低記憶體用量或增加梯度更新雜訊，但保持 epoch 不變仍會讓模型過度訓練，無法解決訓練過久的問題。"
        },
        {
          "letter": "C",
          "purpose": "減少 epoch 或最大訓練步數（類似手動早停）能讓模型停在泛化能力最佳的驗證損失最低點附近，既減少過擬合又降低成本，完全符合需求。"
        },
        {
          "letter": "D",
          "purpose": "增大 batch size 可提升硬體平行度並使梯度估計更平滑，但維持相同 epoch 數並未縮短模型遍歷資料的次數，無法直接修正過擬合。"
        }
      ]
    }
  },
  {
    "id": 41,
    "domain": "Domain 4: Operating, Monitoring, and Securing ML and AI Solutions",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "An industrial robotics manufacturer's ML operations team runs a failure-prediction model on an Amazon SageMaker AI real-time endpoint. The application team already calculates nightly model-quality scores, such as recall and false-positive rate, after repair outcomes are available. The operations team wants a single dashboard that shows these delayed quality trends together with endpoint health indicators so engineers can investigate regressions after deployments.\n\nWhich solution will meet these requirements?",
    "question_zh": "一家工業機器人製造商的 ML 營運團隊在 Amazon SageMaker AI 即時端點（real-time endpoint）上執行故障預測模型。應用程式團隊在維修結果回報後，已於每晚計算延遲的模型品質分數（例如 recall 與 false-positive rate）。營運團隊希望建立一個單一儀表板，將這些延遲的品質趨勢與端點健康指標一併呈現，以便工程師在部署後調查效能退化（regressions）。\n\n哪種解決方案能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Create a CloudTrail trail for SageMaker API calls and add management-event counts to an operations dashboard.",
        "text_zh": "為 SageMaker API 呼叫建立 CloudTrail 追蹤（trail），並將管理事件計數加入營運儀表板。",
        "is_correct": false,
        "feedback": "CloudTrail records API activity, such as who changed a resource and when the change occurred. Management-event counts do not represent model recall, false-positive rate, endpoint latency, or other runtime performance signals.",
        "feedback_zh": "CloudTrail 用於記錄 API 活動，例如誰在何時變更了資源。管理事件計數無法代表模型的 recall、false-positive rate、端點延遲或其他執行時期效能訊號。"
      },
      {
        "letter": "B",
        "text": "Publish delayed quality scores as CloudWatch custom metrics and graph them with SageMaker endpoint metrics.",
        "text_zh": "將延遲的品質分數發佈為 CloudWatch 自訂指標（custom metrics），並與 SageMaker 端點指標一同繪製成圖表。",
        "is_correct": true,
        "feedback": "This option combines application-specific model-quality measurements with SageMaker endpoint telemetry in the same monitoring view. CloudWatch supports dashboards for AWS service metrics and custom metrics, so the team can monitor both operational health and delayed quality signals.",
        "feedback_zh": "此選項將應用程式專屬的模型品質量測結果與 SageMaker 端點遙測資料整合在同一個監控檢視中。CloudWatch 支援在同一儀表板上顯示 AWS 服務指標與自訂指標，因此團隊能同時監控營運健康度與延遲的品質訊號。"
      },
      {
        "letter": "C",
        "text": "Create AWS Config rules for SageMaker endpoint settings and use compliance status as the quality dashboard.",
        "text_zh": "為 SageMaker 端點設定建立 AWS Config 規則，並使用合規狀態作為品質儀表板。",
        "is_correct": false,
        "feedback": "AWS Config is useful for recording configuration changes and evaluating resources against compliance rules. Compliance status does not show model-quality trends or endpoint performance metrics that engineers need for regression investigation.",
        "feedback_zh": "AWS Config 適合用於記錄組態變更並依合規規則評估資源。合規狀態無法顯示工程師在調查效能退化時所需的模型品質趨勢或端點效能指標。"
      },
      {
        "letter": "D",
        "text": "Graph only SageMaker endpoint invocations, latency, errors, and utilization on a CloudWatch dashboard.",
        "text_zh": "在 CloudWatch 儀表板上僅繪製 SageMaker 端點的調用次數、延遲、錯誤與資源使用率。",
        "is_correct": false,
        "feedback": "Built-in endpoint metrics are important for infrastructure and serving health. This option omits the delayed label-based quality scores, so it does not meet the requirement to monitor model-quality trends with endpoint health.",
        "feedback_zh": "內建的端點指標對於基礎設施與推論服務的健康狀態相當重要，但此選項遺漏了以延遲標籤計算出的品質分數，無法滿足同時監控模型品質趨勢與端點健康度的需求。"
      }
    ],
    "correct_answers": [
      "B"
    ],
    "explanation": "Production ML monitoring usually needs more than infrastructure telemetry. CloudWatch dashboards can show SageMaker AI endpoint metrics such as traffic, latency, errors, and resource health, and they can also include custom metrics that an application publishes for workload-specific signals. In this scenario, the delayed repair outcomes are the source of model-quality measurements, so publishing those scores as custom metrics lets the team trend quality beside serving health in one operational view.\n\nCloudTrail and AWS Config answer different operational questions. CloudTrail helps audit API calls and account activity, while AWS Config tracks resource configuration and compliance over time. Those services can help during an investigation, but they are not the primary mechanism for graphing model recall or false-positive-rate trends. For more information, see CloudWatch dashboards overview [https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Dashboards.html] and SageMaker AI metrics in CloudWatch [https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html].",
    "explanation_zh": "正式環境的 ML 監控通常需要的不只是基礎設施遙測資料。CloudWatch 儀表板除了可以顯示 SageMaker AI 端點指標（例如流量、延遲、錯誤與資源健康度），也能納入應用程式針對特定工作負載訊號所發佈的自訂指標。在本情境中，延遲回報的維修結果是模型品質量測的來源，因此將這些分數發佈為自訂指標，能讓團隊在單一營運檢視中將模型品質趨勢與服務健康度並列觀察。\n\nCloudTrail 與 AWS Config 解決的是不同的營運問題。CloudTrail 用於稽核 API 呼叫與帳戶活動，而 AWS Config 則追蹤資源組態與合規性隨時間的變化。這些服務在調查事件時可能有幫助，但並非用來繪製模型 recall 或 false-positive rate 趨勢的主要機制。如需更多資訊，請參閱 CloudWatch dashboards overview [https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Dashboards.html] 與 SageMaker AI metrics in CloudWatch [https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是如何在正式環境中整合基礎設施監控與延遲的模型品質指標（如 recall、FPR）。關鍵需求是要在「單一儀表板」中同時呈現 SageMaker 即時端點的健康狀態與每日批次計算出的模型品質分數。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "AWS CloudTrail 用於稽核與追蹤 API 呼叫記錄（誰在何時改了什麼），不提供模型品質指標或推論端點效能數據。"
        },
        {
          "letter": "B",
          "purpose": "Amazon CloudWatch 自訂指標（Custom Metrics）可接收應用程式發佈的業務與模型品質分數，並與內建的 SageMaker 端點指標整合在同一儀表板，完美符合需求。"
        },
        {
          "letter": "C",
          "purpose": "AWS Config 用於追蹤 AWS 資源組態變更與合規性檢查，無法呈現模型預測品質或端點推論延遲趨勢。"
        },
        {
          "letter": "D",
          "purpose": "CloudWatch 內建的 SageMaker 端點指標只涵蓋系統營運健康度（延遲、錯誤、流量），缺少題目要求的延遲模型品質分數。"
        }
      ]
    }
  },
  {
    "id": 42,
    "domain": "Domain 4: Operating, Monitoring, and Securing ML and AI Solutions",
    "type": "multi-select",
    "select_count": 2,
    "question": "A public transit agency's ML operations team runs a bus arrival delay model that receives route, stop, schedule, weather, and ridership features from several upstream systems. Recent deployments did not change the model code, but operators suspect that silent changes in the daily scoring data are affecting prediction quality. Ground-truth arrival outcomes are available only after operational reconciliation at the end of each week.\n\nWhich TWO actions should the team take to detect data distribution changes that can affect model performance?",
    "question_zh": "一家大眾運輸機構的 ML 營運團隊執行公車到站延誤預測模型，該模型從多個上游系統接收路線、站點、時刻表、天氣與載客量等特徵。近期的部署並未更改模型程式碼，但營運人員懷疑每日評分資料（scoring data）的靜默變更正在影響預測品質。實際到站結果（ground-truth）僅在每週末進行營運對帳後才會取得。\n\n團隊應該採取哪兩項行動，以偵測可能影響模型效能的資料分佈變更？（請選擇兩項。）",
    "options": [
      {
        "letter": "A",
        "text": "Check incoming records for missing fields, malformed values, unseen categories, and range violations.",
        "text_zh": "檢查傳入記錄中是否有遺漏欄位、格式錯誤的值、未見過的類別以及超出範圍的違規值。",
        "is_correct": true,
        "feedback": "This action is correct because input data issues are often the earliest observable signs that the production population no longer resembles the data used to validate the model. Missing features, malformed values, new categories, and unexpected ranges can change how the model interprets requests before labels are available.",
        "feedback_zh": "此行動正確，因為輸入資料問題往往是正式環境資料群體不再與模型驗證資料相似的最早可觀察徵兆。在標籤尚未到達前，遺漏特徵、格式錯誤的值、新類別與預期外的數值範圍就可能改變模型對請求的解讀。"
      },
      {
        "letter": "B",
        "text": "Review CloudTrail API activity for endpoint changes and alert on unusual configuration writes.",
        "text_zh": "檢視 CloudTrail 中關於端點變更的 API 活動，並針對異常的組態寫入發出警示。",
        "is_correct": false,
        "feedback": "This action is incorrect because CloudTrail is designed to record API activity and support auditing of user, role, and service actions. It can help identify who changed an endpoint configuration, but it does not analyze feature values or prediction distributions.",
        "feedback_zh": "此行動不正確，因為 CloudTrail 的設計目的是記錄 API 活動並支援稽核使用者、角色與服務的動作。它有助於確認誰修改了端點組態，但不會分析特徵值或預測分佈。"
      },
      {
        "letter": "C",
        "text": "Delay monitoring until labels arrive and evaluate only accuracy, precision, recall, and F1.",
        "text_zh": "延後監控直到標籤到達，並僅評估 accuracy、precision、recall 與 F1。",
        "is_correct": false,
        "feedback": "This action is incorrect because outcome metrics are important but are not sufficient for early drift detection when labels arrive late. Waiting for labels can allow distribution changes to affect production predictions for days before the team notices.",
        "feedback_zh": "此行動不正確，因為當標籤延遲到達時，結果指標雖然重要，但不足以用於早期漂移（drift）偵測。等待標籤可能導致分佈變化在團隊察覺前就已影響正式環境預測數天。"
      },
      {
        "letter": "D",
        "text": "Enable KMS encryption on the scoring data and audit key usage events for abnormal access patterns.",
        "text_zh": "在評分資料上啟用 KMS 加密，並稽核金鑰使用事件以尋找異常存取模式。",
        "is_correct": false,
        "feedback": "This action is incorrect because AWS KMS helps protect data through encryption and access control. Encryption and key-use auditing do not measure whether the data values have shifted from the model's expected distribution.",
        "feedback_zh": "此行動不正確，因為 AWS KMS 透過加密與存取控制來保護資料，但加密與金鑰使用稽核並不會量測資料值是否已偏離模型預期的分佈。"
      },
      {
        "letter": "E",
        "text": "Track prediction-score distributions over time and investigate sustained shifts from an accepted baseline.",
        "text_zh": "持續追蹤預測分數分佈隨時間的變化，並調查與已接受基準（baseline）之間的持續性偏移。",
        "is_correct": true,
        "feedback": "This action is correct because the model output distribution is a useful production signal when ground truth is delayed. A sustained shift in prediction scores does not prove model failure by itself, but it can reveal changes in the input population or upstream processing that warrant investigation.",
        "feedback_zh": "此行動正確，因為在 ground truth 延遲的情況下，模型輸出分佈是相當有用的正式環境訊號。預測分數的持續偏移本身雖不足以證明模型失效，但可揭示輸入資料群體或上游處理程序的變化，進而觸發調查。"
      }
    ],
    "correct_answers": [
      "A",
      "E"
    ],
    "explanation": "Detecting distribution changes in production requires signals that are available before business outcomes or labels arrive. For tabular prediction systems, useful signals include input data checks, such as missing or malformed features, unexpected ranges, and unseen categories, plus prediction or score distribution monitoring that shows whether model outputs are moving away from a known baseline.\n\nNo single metric or threshold proves that every model is healthy. A shift in prediction scores might reflect seasonality, a legitimate change in ridership, or a broken upstream feed, so the monitoring system should trigger investigation rather than automatically assume retraining is required. Outcome metrics such as accuracy and F1 remain valuable after labels arrive, but they are lagging indicators in this scenario.\n\nCloudTrail and KMS solve different operational problems. CloudTrail helps audit API calls and configuration changes, while KMS helps encrypt and control access to data. These controls are important for operating secure ML systems, but they do not inspect the feature or output distributions that indicate data drift.\n\nAWS documentation describes these monitoring concepts in the context of SageMaker production monitoring, including comparing captured production data with baselines and surfacing drift-related results through reports and metrics. See Data quality monitoring [https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-data-quality.html] and the SageMaker Model Monitor overview [https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html] for related monitoring patterns.",
    "explanation_zh": "要在正式環境中偵測資料分佈變化，必須依賴在業務結果或真實標籤到達之前就能取得的訊號。對於表格型預測系統而言，有效的訊號包含輸入資料檢查（例如遺漏或格式錯誤的特徵、預期外的範圍與未見過的類別），以及預測或分數分佈監控，用以觀察模型輸出是否偏離已知基準。\n\n沒有單一指標或閾值能保證所有模型都處於健康狀態。預測分數的偏移可能反映季節性變化、載客量的正常變動，或是上游資料管線異常，因此監控系統應觸發人工調查，而非自動假設必須重新訓練。accuracy 與 F1 等結果指標在標籤到達後依然有價值，但在本情境中屬於落後指標（lagging indicators）。\n\nCloudTrail 與 KMS 解決的是不同的營運需求。CloudTrail 用於稽核 API 呼叫與組態變更，而 KMS 負責資料加密與存取控制。這些控制措施對於安全營運 ML 系統至關重要，但並不會檢查指示資料漂移（data drift）的特徵或輸出分佈。\n\nAWS 文件在 SageMaker 正式環境監控的脈絡下說明了這些概念，包括將擷取的正式環境資料與基準進行比較，並透過報表與指標呈現漂移相關結果。相關監控模式請參閱 Data quality monitoring [https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-data-quality.html] 與 SageMaker Model Monitor overview [https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是「延遲標籤（delayed ground truth）」情境下的資料漂移（data drift）與預測漂移監控。由於真實結果每週才結算一次，團隊無法只靠準確率等落後指標，必須在標籤到達前即時監控「輸入特徵品質」與「模型輸出分數分佈」。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "輸入資料品質檢查（Data Quality Monitoring）能即時抓出缺漏值、格式錯誤、新類別與數值超界，是最早發現上游資料異常的領先指標，符合需求。"
        },
        {
          "letter": "B",
          "purpose": "AWS CloudTrail 負責稽核 API 與組態變更，與本題「程式碼與端點未變、上游資料靜默改變」的資料分佈問題無關。"
        },
        {
          "letter": "C",
          "purpose": "依賴真實標籤的模型品質指標（accuracy、F1 等）屬於落後指標，在標籤延遲一週的情況下無法做到及早偵測。"
        },
        {
          "letter": "D",
          "purpose": "AWS KMS 用於資料加密與金鑰存取稽核，屬於資安控制而非資料分佈或漂移監控工具。"
        },
        {
          "letter": "E",
          "purpose": "監控模型預測分數分佈相較於基準的持續偏移，無需等待真實標籤即可及早發現輸入族群變化或上游異常，符合需求。"
        }
      ]
    }
  },
  {
    "id": 43,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "An online learning provider's ML platform team is preparing training data for a course recommendation model. The raw inputs include clickstream JSON files in Amazon S3, course catalog Parquet files in Amazon S3, and instructor attributes exposed through a JDBC source. The team must merge the sources, compute session-level features with custom transformations, and run the preparation on a schedule without administering servers.\n\nWhich solution will meet these requirements?",
    "question_zh": "一家線上學習平台的 ML 平台團隊正在為課程推薦模型準備訓練資料。原始輸入包含 Amazon S3 中的點擊流（clickstream）JSON 檔案、Amazon S3 中的課程目錄 Parquet 檔案，以及透過 JDBC 來源公開的講師屬性資料。團隊必須合併這些資料來源、透過自訂轉換計算工作階段層級（session-level）特徵，並在無需管理伺服器的情況下排程執行資料準備作業。\n\n哪種解決方案能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Create an Amazon QuickSight dataset to read the S3 and JDBC sources, add calculated fields for sessions, and use the analysis output as the training dataset.",
        "text_zh": "建立 Amazon QuickSight 資料集以讀取 S3 與 JDBC 來源，新增工作階段計算欄位，並將分析輸出作為訓練資料集。",
        "is_correct": false,
        "feedback": "QuickSight is primarily for analysis and visualization, and its data preparation capabilities are limited compared with an ETL job. It is not the right service for a scheduled custom data engineering pipeline that produces a reusable training dataset in Amazon S3.",
        "feedback_zh": "QuickSight 主要用於商業智慧分析與視覺化，其資料準備能力相較於 ETL 作業較為有限，並不適合用來執行排程化的自訂資料工程管線，以在 Amazon S3 中產出可重複使用的訓練資料集。"
      },
      {
        "letter": "B",
        "text": "Create an Amazon Data Firehose delivery stream with a Lambda transform to combine incoming records, buffer the data, and deliver the merged dataset to Amazon S3.",
        "text_zh": "建立搭配 Lambda 轉換的 Amazon Data Firehose 傳輸串流，以合併傳入記錄、緩衝資料，並將合併後的資料集傳送至 Amazon S3。",
        "is_correct": false,
        "feedback": "Amazon Data Firehose is designed for near-real-time delivery of streaming data to destinations such as Amazon S3, Amazon Redshift, and Amazon OpenSearch Service. It is not designed to read existing S3 files and a JDBC source, perform a batch join across those sources, and compute session-level features.",
        "feedback_zh": "Amazon Data Firehose 的設計目的是將串流資料近即時地傳送至 Amazon S3、Amazon Redshift 與 Amazon OpenSearch Service 等目的地，並不適合用來讀取既有的 S3 檔案與 JDBC 來源、進行跨來源的批次關聯（batch join）並計算工作階段層級特徵。"
      },
      {
        "letter": "C",
        "text": "Create a scheduled AWS Glue ETL job in PySpark to read the S3 and JDBC sources, run the joins and session logic, and write the merged dataset to Amazon S3.",
        "text_zh": "建立排程執行的 PySpark AWS Glue ETL 作業，以讀取 S3 與 JDBC 來源、執行關聯（joins）與工作階段邏輯，並將合併後的資料集寫入 Amazon S3。",
        "is_correct": true,
        "feedback": "This option supports serverless ETL, scheduled execution, and custom code for transformations that go beyond simple visual preparation. AWS Glue jobs can use Apache Spark to process larger-than-memory datasets and write the prepared training data back to Amazon S3.",
        "feedback_zh": "此選項支援無伺服器（serverless）ETL、排程執行，以及超越簡單視覺化準備的自訂程式碼轉換。AWS Glue 作業可使用 Apache Spark 處理超出單機記憶體規模的資料集，並將準備好的訓練資料寫回 Amazon S3。"
      },
      {
        "letter": "D",
        "text": "Create a SageMaker notebook with pandas to download the S3 and JDBC sources, run the joins and session logic, and upload the merged dataset to Amazon S3.",
        "text_zh": "建立使用 pandas 的 SageMaker 筆記本，下載 S3 與 JDBC 來源、執行關聯與工作階段邏輯，並將合併後的資料集上傳至 Amazon S3。",
        "is_correct": false,
        "feedback": "A pandas notebook can be useful for exploration or small datasets, but it depends on a single compute environment and local memory. The scenario requires a scheduled, larger-scale preparation workflow without server administration, which is a better fit for a managed Spark-based ETL job.",
        "feedback_zh": "pandas 筆記本適合探索性分析或小型資料集，但它依賴單一運算環境與本機記憶體。本情境需要無需管理伺服器的排程化、大規模資料準備工作流程，因此託管式 Spark ETL 作業更為合適。"
      }
    ],
    "correct_answers": [
      "C"
    ],
    "explanation": "AWS Glue ETL jobs are a practical fit when a training-data preparation task needs to combine multiple sources, apply custom transformations, and run repeatedly without managing a cluster. Glue jobs use a managed Apache Spark-based processing environment, so the engineer can express joins and feature logic in code while AWS handles the underlying infrastructure. The visual and code-based authoring paths are described in Authoring jobs in AWS Glue [https://docs.aws.amazon.com/glue/latest/dg/author-job-glue.html], and Glue programming abstractions for combining datasets are covered in AWS Glue DynamicFrame programming [https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-extensions-dynamic-frame.html].\n\nThe important tradeoff is between interactive analysis, streaming delivery, and repeatable ETL. QuickSight can prepare data for dashboards, but it is not a scheduled feature engineering pipeline for ML training data. Amazon Data Firehose can transform and deliver streaming records, but it does not perform batch joins across existing files and JDBC sources. A pandas notebook gives flexibility, but a single notebook environment is a poor fit when the data exceeds local memory and the workflow must run reliably on a schedule.",
    "explanation_zh": "當訓練資料準備工作需要結合多個資料來源、套用自訂轉換邏輯，並在無需管理叢集的情況下重複排程執行時，AWS Glue ETL 作業是相當實用的選擇。Glue 作業採用託管式 Apache Spark 處理環境，讓工程師能以程式碼撰寫關聯與特徵工程邏輯，同時由 AWS 處理底層基礎設施。關於視覺化與程式碼撰寫方式，請參閱 Authoring jobs in AWS Glue [https://docs.aws.amazon.com/glue/latest/dg/author-job-glue.html]，而合併資料集的程式設計抽象概念則可參考 AWS Glue DynamicFrame programming [https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-extensions-dynamic-frame.html]。\n\n此處的關鍵取捨在於互動式分析、串流傳輸與可重複執行的批次 ETL 之間。QuickSight 可為儀表板準備資料，但並非用於 ML 訓練資料的排程特徵工程管線；Amazon Data Firehose 可轉換並傳輸串流記錄，但無法對既有檔案與 JDBC 來源進行批次關聯；pandas 筆記本雖然具彈性，但當資料超出本機記憶體且工作流程必須穩定排程執行時，單一筆記本環境並不是理想的選擇。",
    "ai_summary": {
      "key_points": "本題核心考點是為多來源批次資料準備與特徵工程挑選合適的 AWS 服務。關鍵需求包括整合 S3（JSON、Parquet）與 JDBC 異質來源、撰寫自訂 session-level 特徵邏輯、定期排程執行，且必須為「無伺服器（serverless）」。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Amazon QuickSight 是 BI 視覺化與報表工具，雖然支援簡單計算欄位，但不適合用來建立排程化的自訂 ML 訓練資料 ETL 管線。"
        },
        {
          "letter": "B",
          "purpose": "Amazon Data Firehose 用於近即時擷取與傳遞串流資料至目的地，無法對既有 S3 靜態檔案與 JDBC 資料庫做批次關聯（batch join）。"
        },
        {
          "letter": "C",
          "purpose": "AWS Glue ETL（PySpark）是無伺服器分散式 Spark ETL 服務，原生支援讀取 S3 與 JDBC、執行複雜關聯與自訂轉換並排程輸出至 S3，完全符合需求。"
        },
        {
          "letter": "D",
          "purpose": "SageMaker Notebook 搭配 pandas 適合互動式探索與小資料量處理，受限於單機記憶體且需要維護實例，不適合無伺服器排程生產管線。"
        }
      ]
    }
  },
  {
    "id": 44,
    "domain": "Domain 4: Operating, Monitoring, and Securing ML and AI Solutions",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A clinical documentation vendor's AI platform team uses Amazon Bedrock to generate draft visit summaries. Engineers are testing several prompt templates that vary in system instructions, conversation history, and retrieved context length. The team wants to estimate the input-token cost impact before sending every candidate prompt to a foundation model. After deployment, the team also wants to compare actual token usage patterns in production.\n\nWhich solution will BEST meet these requirements?",
    "question_zh": "一家臨床文件供應商的 AI 平台團隊使用 Amazon Bedrock 產生門診摘要草稿。工程師正在測試多個在系統指令（system instructions）、對話歷史與檢索脈絡（retrieved context）長度上各有不同的提示詞範本（prompt templates）。團隊希望在將每個候選提示詞送交基礎模型（foundation model）推論之前，先估算輸入 token 的成本影響。部署之後，團隊也希望比較正式環境中實際的 token 使用模式。\n\n哪種解決方案最能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Use the Amazon Bedrock CountTokens API on candidate prompts, apply model token rates, and track token metrics in Amazon CloudWatch.",
        "text_zh": "對候選提示詞使用 Amazon Bedrock CountTokens API、套用模型 token 費率，並在 Amazon CloudWatch 中追蹤 token 指標。",
        "is_correct": true,
        "feedback": "This approach estimates token usage for candidate requests without performing full inference, which helps avoid unnecessary model calls during prompt testing. CloudWatch token metrics can then help the team compare actual production usage patterns after deployment.",
        "feedback_zh": "此方法可在不執行完整推論的情況下估算候選請求的 token 用量，有助於在提示詞測試期間避免不必要的模型呼叫。部署後，CloudWatch token 指標則能協助團隊比較正式環境的實際使用模式。"
      },
      {
        "letter": "B",
        "text": "Deploy the prompt tests to Amazon SageMaker Serverless Inference, apply instance-hour pricing, and track API changes in AWS CloudTrail.",
        "text_zh": "將提示詞測試部署至 Amazon SageMaker Serverless Inference、套用實例小時定價，並在 AWS CloudTrail 中追蹤 API 變更。",
        "is_correct": false,
        "feedback": "SageMaker Serverless Inference is a hosting option for SageMaker models, not a way to estimate Amazon Bedrock prompt token usage. CloudTrail records API activity for auditing, but it is not the primary tool for comparing token consumption or estimating FM inference charges.",
        "feedback_zh": "SageMaker Serverless Inference 是 SageMaker 模型的託管選項，並非用來估算 Amazon Bedrock 提示詞 token 用量的方式。CloudTrail 用於記錄 API 活動以供稽核，並非比較 token 消耗量或估算 FM 推論費用的主要工具。"
      },
      {
        "letter": "C",
        "text": "Configure Amazon Bedrock Provisioned Throughput for every evaluated FM, apply Model Unit pricing, and track total spend in Cost Explorer.",
        "text_zh": "為每個評估中的 FM 設定 Amazon Bedrock Provisioned Throughput、套用 Model Unit 定價，並在 Cost Explorer 中追蹤總支出。",
        "is_correct": false,
        "feedback": "Provisioned Throughput can be useful for steady high-volume workloads or required cases such as some customized model usage, but it is not the best way to estimate prompt token impact during testing. It adds fixed capacity cost and does not avoid unnecessary evaluations of candidate prompts.",
        "feedback_zh": "Provisioned Throughput 適合穩定高流量的工作負載或特定必要情境（例如部分客製化模型的使用），但並非在測試期間估算提示詞 token 影響的最佳方式。它會增加固定的容量成本，也無法避免對候選提示詞進行不必要的評估呼叫。"
      },
      {
        "letter": "D",
        "text": "Invoke each candidate prompt against the largest FM, apply average request latency, and track infrastructure metrics in Amazon CloudWatch.",
        "text_zh": "針對最大的 FM 調用每個候選提示詞、套用平均請求延遲，並在 Amazon CloudWatch 中追蹤基礎設施指標。",
        "is_correct": false,
        "feedback": "Running full inference for every prompt candidate increases the cost that the team is trying to estimate and control. Latency and infrastructure metrics can help with performance monitoring, but they do not directly estimate token-based FM inference cost.",
        "feedback_zh": "對每個候選提示詞執行完整推論反而會增加團隊試圖估算與控制的成本。延遲與基礎設施指標雖有助於效能監控，但無法直接估算以 token 計費的 FM 推論成本。"
      }
    ],
    "correct_answers": [
      "A"
    ],
    "explanation": "For many foundation models, production inference cost is driven heavily by input and output tokens. Prompt text, conversation history, retrieved context, and response length all affect cost, so prompt changes should be evaluated as cost changes, not only quality changes. The Amazon Bedrock CountTokens API is useful because it lets an engineer estimate the token count of a request before running inference, which reduces waste during prompt iteration.\n\nAfter deployment, the team still needs operational visibility because actual output length and user behavior can differ from test assumptions. CloudWatch token metrics and cost attribution reports help connect application behavior to spend, while the Bedrock pricing model explains why token volume and model choice matter. See the Amazon Bedrock pricing [https://aws.amazon.com/bedrock/pricing/] page and the Amazon Bedrock cost management best practices [https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-best-practices.html] documentation for the relevant cost management context.",
    "explanation_zh": "對於許多基礎模型而言，正式環境的推論成本高度取決於輸入與輸出 token 數。提示詞文字、對話歷史、檢索脈絡與回應長度都會影響費用，因此在評估提示詞變更時，不應只考量品質變化，也應考量成本影響。Amazon Bedrock CountTokens API 非常實用，因為它能讓工程師在執行推論前先估算請求的 token 數量，藉此減少提示詞迭代過程中的浪費。\n\n部署上線後，團隊仍需具備營運可視性，因為實際的輸出長度與使用者行為可能與測試假設不同。CloudWatch token 指標與成本歸因報表有助於將應用程式行為與實際支出建立關聯，而 Bedrock 定價模型則說明了為何 token 數量與模型選擇至關重要。相關成本管理背景請參閱 Amazon Bedrock pricing [https://aws.amazon.com/bedrock/pricing/] 頁面與 Amazon Bedrock cost management best practices [https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-best-practices.html] 文件。",
    "ai_summary": {
      "key_points": "本題核心考點是 Amazon Bedrock 的推論成本事前估算與事後監控。關鍵需求有二：部署前「不實際執行推論」即可估算各候選提示詞的輸入 token 成本，以及部署後能追蹤正式環境的實際 token 使用趨勢。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Bedrock CountTokens API 可在不觸發模型推論與計費的情況下精準計算輸入 token 數，搭配 CloudWatch 的 Bedrock token 指標即可同時滿足事前估算與事後監控。"
        },
        {
          "letter": "B",
          "purpose": "SageMaker Serverless Inference 用於託管 SageMaker 模型（與 Bedrock 無關），且 CloudTrail 僅稽核 API 呼叫，無法統計 token 用量。"
        },
        {
          "letter": "C",
          "purpose": "Bedrock Provisioned Throughput 適用於高吞吐量、穩定流量或客製化模型，需支付固定 Model Unit 費用，不適合用於提示詞測試階段的成本估算。"
        },
        {
          "letter": "D",
          "purpose": "直接呼叫最大 FM 執行推論會產生不必要的推論費用，且延遲與基礎設施指標無法直接換算為按 token 計價的成本。"
        }
      ]
    }
  },
  {
    "id": 45,
    "domain": "Domain 4: Operating, Monitoring, and Securing ML and AI Solutions",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A legal research publisher's AI operations team uses Amazon Bedrock foundation models to summarize new court opinions for subscribers. After launch, the team needs continuous production visibility into inference traffic, response latency, token consumption, throttling, and errors so engineers can set alarms when the workload changes. The team does not need to score generated answers against a benchmark dataset for this requirement.\n\nWhich solution will meet these requirements with the LEAST operational overhead?",
    "question_zh": "一家法律研究出版商的 AI 營運團隊使用 Amazon Bedrock 基礎模型為訂閱者摘要最新的法院判決意見書。上線後，團隊需要針對推論流量、回應延遲、token 消耗量、節流（throttling）與錯誤建立持續性的正式環境可視性，以便工程師在工作負載發生變化時設定警示。在此需求中，團隊不需要針對基準資料集（benchmark dataset）為生成的答案評分。\n\n哪種解決方案能以最少的營運負擔（LEAST operational overhead）滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Run Amazon Bedrock model evaluation jobs for a prompt dataset and review quality, safety, and bias reports as release gates.",
        "text_zh": "針對提示詞資料集執行 Amazon Bedrock 模型評估（model evaluation）作業，並將品質、安全性與偏誤報表作為發佈閘門。",
        "is_correct": false,
        "feedback": "Amazon Bedrock evaluations are useful for measuring model behavior against datasets, including quality and safety-related metrics. They do not provide continuous production monitoring of latency, throttling, errors, and token consumption for live inference traffic.",
        "feedback_zh": "Amazon Bedrock 評估功能適合用於針對資料集衡量模型行為（包含品質與安全性相關指標），但無法為即時推論流量提供延遲、節流、錯誤與 token 消耗量的持續性正式環境監控。"
      },
      {
        "letter": "B",
        "text": "Export generated responses to Amazon S3 and query them with Amazon Athena to estimate token totals and latency trends from logs each night.",
        "text_zh": "將生成的回應匯出至 Amazon S3，並於每晚使用 Amazon Athena 查詢日誌以估算 token 總數與延遲趨勢。",
        "is_correct": false,
        "feedback": "Application logs in Amazon S3 can support offline analysis if the application records the needed data. This approach adds custom operational work and does not provide the managed, near-real-time monitoring and alarm capability required for live workload changes.",
        "feedback_zh": "若應用程式記錄了所需資料，存放在 Amazon S3 的應用程式日誌確實可支援離線分析。但此方法增加了自訂的營運工作，且無法為即時工作負載變化提供託管式、近即時的監控與警示能力。"
      },
      {
        "letter": "C",
        "text": "Record Amazon Bedrock API calls with AWS CloudTrail and enable CloudTrail Insights for unusual account management activity patterns.",
        "text_zh": "使用 AWS CloudTrail 記錄 Amazon Bedrock API 呼叫，並啟用 CloudTrail Insights 以偵測異常的帳戶管理活動模式。",
        "is_correct": false,
        "feedback": "CloudTrail is appropriate for auditing API activity and identifying unusual management activity patterns. It is not designed to provide operational inference metrics such as response latency, token usage, throttles, or runtime error rates.",
        "feedback_zh": "CloudTrail 適合用於稽核 API 活動與識別異常的管理活動模式，但並非設計用來提供營運推論指標，例如回應延遲、token 使用量、節流次數或執行時期錯誤率。"
      },
      {
        "letter": "D",
        "text": "Monitor Amazon Bedrock runtime metrics in Amazon CloudWatch for inference traffic, response latency, token usage, throttles, and errors.",
        "text_zh": "在 Amazon CloudWatch 中監控 Amazon Bedrock 執行時期指標（runtime metrics），以追蹤推論流量、回應延遲、token 使用量、節流與錯誤。",
        "is_correct": true,
        "feedback": "Amazon Bedrock publishes runtime metrics that are suitable for monitoring live inference behavior. CloudWatch dashboards and alarms can track traffic, latency, token usage, throttling, and errors without requiring a custom metrics pipeline.",
        "feedback_zh": "Amazon Bedrock 會自動發佈適合監控即時推論行為的執行時期指標。CloudWatch 儀表板與警示可直接追蹤流量、延遲、token 使用量、節流與錯誤，無需建置自訂指標管線。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "For a production foundation model application, runtime monitoring and model evaluation answer different questions. CloudWatch runtime metrics help operators understand whether live inference is healthy, including traffic volume, latency, token consumption, throttling, and errors. This is the right fit when the requirement is continuous visibility and alarms rather than offline scoring of generated answers.\n\nAmazon Bedrock evaluations are still important, but they are primarily used to assess model or application behavior against prompt datasets, human judgments, automated metrics, or LLM-as-a-judge workflows. That makes evaluations useful for release validation, model comparison, safety checks, and regression testing, but not as the main mechanism for live operational alarms. CloudTrail complements these tools by recording API activity for audit and investigation, while custom S3 and Athena analysis can be useful later but usually has more delay and operational overhead than managed CloudWatch metrics.\n\nSee the Amazon Bedrock documentation for monitoring runtime metrics [https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html] and the overview of Amazon Bedrock evaluations [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html].",
    "explanation_zh": "對於正式環境的基礎模型應用程式而言，執行時期監控與模型評估解決的是不同的問題。CloudWatch 執行時期指標能協助營運人員掌握即時推論是否健康，包含流量大小、延遲、token 消耗量、節流與錯誤。當需求為持續可視性與警示，而非針對生成答案進行離線評分時，這正是最佳選擇。\n\nAmazon Bedrock 評估功能依然重要，但其主要用途是透過提示詞資料集、人工評審、自動化指標或 LLM-as-a-judge 工作流程來評估模型或應用程式行為。這使它適合用於發佈驗證、模型比較、安全性檢查與回歸測試，而非作為即時營運警示的主要機制。CloudTrail 則可作為輔助工具，記錄 API 活動以供稽核與調查；而自訂的 S3 加 Athena 分析雖然日後可能有助於深入查詢，但通常比託管式 CloudWatch 指標具有更高的延遲與營運負擔。\n\n請參閱 Amazon Bedrock 文件中的 monitoring runtime metrics [https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html] 與 Amazon Bedrock evaluations 概觀 [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是區分 Amazon Bedrock 的「執行時期營運監控」與「離線模型品質評估」。關鍵需求是低營運負擔、持續追蹤即時推論指標（流量、延遲、token、throttling、錯誤）並設定警示，且明確排除基準資料集品質評分。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Amazon Bedrock Model Evaluation 用於對資料集進行品質、安全性與偏誤評分（適合發佈前驗證），無法提供即時營運指標與警示。"
        },
        {
          "letter": "B",
          "purpose": "S3 搭配 Amazon Athena 適合離線批次日誌分析，但每晚查詢不具即時性且需自行維護日誌匯出與查詢管線，營運負擔較高。"
        },
        {
          "letter": "C",
          "purpose": "AWS CloudTrail 與 CloudTrail Insights 用於安全稽核與偵測異常管理 API 活動，不提供延遲、token 消耗或節流等推論效能指標。"
        },
        {
          "letter": "D",
          "purpose": "Amazon CloudWatch 原生接收 Bedrock 執行時期指標（如 Invocations、InvocationLatency、InputTokenCount、InvocationThrottles），可開箱即用設定儀表板與警示，營運負擔最低。"
        }
      ]
    }
  },
  {
    "id": 46,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A subscription fitness app's analytics team is preparing profile and activity data for a churn model. A categorical feature named preferred_workout_type is missing for many members, and the team has only a limited amount of historical data. The missing values appear related to other profile attributes and signup behavior, so the team wants to preserve as many rows as possible while using those relationships during cleaning.\n\nWhich approach should the team use?",
    "question_zh": "一家訂閱制健身應用程式的分析團隊正在為客戶流失（churn）模型準備個人檔案與活動資料。一個名為 preferred_workout_type 的類別型特徵在許多會員身上都有遺漏值，且團隊僅有有限的歷史資料。這些遺漏值似乎與其他個人檔案屬性及註冊行為有關，因此團隊希望在清理資料的同時，盡可能保留最多資料列並利用這些關聯性。\n\n團隊應該採用哪種方法？",
    "options": [
      {
        "letter": "A",
        "text": "Replace the missing workout categories with the arithmetic mean calculated from the column values.",
        "text_zh": "使用該欄位值計算出的算術平均數來取代遺漏的運動類別。",
        "is_correct": false,
        "feedback": "An unordered category such as a workout type does not have a meaningful arithmetic mean. This action would either fail during preprocessing or create an invalid representation of the feature.",
        "feedback_zh": "像運動類型這樣的無序類別（unordered category）並沒有有意義的算術平均數。此做法在前處理期間不是會失敗，就是會產生無效的特徵表示。"
      },
      {
        "letter": "B",
        "text": "Impute the missing workout categories with a model-based method trained from related profile features.",
        "text_zh": "使用以相關個人檔案特徵訓練出的模型式插補法（model-based method）來填補遺漏的運動類別。",
        "is_correct": true,
        "feedback": "This approach preserves rows and uses relationships in the available data to estimate missing categorical values. Model-based imputation is appropriate when simple deletion would waste limited training data and the missing feature is not purely random.",
        "feedback_zh": "此方法可保留資料列，並利用現有資料中的關聯性來估計遺漏的類別值。當直接刪除會浪費有限的訓練資料，且遺漏並非純粹隨機時，模型式插補相當合適。"
      },
      {
        "letter": "C",
        "text": "Drop every record with a missing workout category to prevent model-based imputation errors.",
        "text_zh": "刪除所有遺漏運動類別的記錄，以防止模型式插補產生誤差。",
        "is_correct": false,
        "feedback": "Dropping rows is simple, but it conflicts with the need to preserve limited historical data. If missingness is related to signup behavior or profile attributes, complete-row deletion can also change the training distribution.",
        "feedback_zh": "刪除資料列雖然簡單，但與保留有限歷史資料的需求相衝突。此外，若遺漏與註冊行為或個人檔案屬性有關，完整刪除資料列也可能改變訓練資料的分佈。"
      },
      {
        "letter": "D",
        "text": "Impute the missing workout categories by averaging nearest numerical neighbors from KNN distances.",
        "text_zh": "根據 KNN 距離對最鄰近的數值鄰居取平均，以填補遺漏的運動類別。",
        "is_correct": false,
        "feedback": "KNN imputation commonly averages values from similar rows, which fits numerical data better than unordered categories. The option does not provide a valid way to produce categorical values from the averaged neighbors.",
        "feedback_zh": "KNN 插補通常會對相似資料列的值取平均，這較適合數值型資料而非無序類別。此選項並未提供從平均後的鄰居產出有效類別值的方法。"
      }
    ],
    "correct_answers": [
      "B"
    ],
    "explanation": "Missing-data cleaning should match the type of feature and the business constraint. KNN-style averaging is a common imputation idea for numerical values because an average has meaning for numbers, but unordered categories need a method that can predict or assign a category rather than compute a numeric mean.\n\nWhen many rows contain missing categorical values and those missing values are related to other fields, a model-based imputation approach can preserve data while using signals from related features. This approach is more complex than dropping rows or using a simple constant, but it is often the better tradeoff when the dataset is small and the missingness is informative. Amazon SageMaker Data Wrangler and SageMaker Canvas include practical cleaning workflows for handling missing values and reviewing data quality, as described in SageMaker Data Wrangler transforms [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html] and Prepare data in SageMaker Canvas [https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-prepare-data.html].",
    "explanation_zh": "遺漏值清理方法應配合特徵資料型別與業務限制。KNN 風格的平均法常見於數值型資料的插補，因為平均值對數字具有意義；但無序類別需要能預測或指派類別的方法，而非計算數值平均。\n\n當許多資料列包含遺漏的類別值，且這些遺漏值與其他欄位存在關聯（非完全隨機遺漏）時，模型式插補（model-based imputation）能在利用相關特徵訊號的同時保留珍貴的資料列。這種方法雖然比刪除資料列或填入固定常數更複雜，但在資料集規模較小且遺漏具有資訊量時，往往是更好的權衡。Amazon SageMaker Data Wrangler 與 SageMaker Canvas 皆提供實用的清理工作流程來處理遺漏值並檢視資料品質，詳見 SageMaker Data Wrangler transforms [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html] 與 Prepare data in SageMaker Canvas [https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-prepare-data.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是針對「類別型特徵（categorical feature）」與「小資料集、非隨機遺漏（MAR）」選擇正確的遺漏值處理（imputation）策略。關鍵限制包括不能大量刪減資料列、特徵為無序類別（不能取平均），且遺漏值與其他欄位有關聯。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "算術平均數插補僅適用於連續數值型特徵，套用在無序類別（如運動類型）上在數學與語意上皆無意義。"
        },
        {
          "letter": "B",
          "purpose": "模型式插補（如利用其他特徵訓練分類器預測缺漏類別）能保留資料列並捕捉欄位間的關聯性，非常適合小資料集且具關聯性的類別遺漏值。"
        },
        {
          "letter": "C",
          "purpose": "直接刪除含遺漏值的資料列會大幅縮減本就有限的歷史資料，且在遺漏與其他屬性相關時會引入選擇偏差（selection bias）。"
        },
        {
          "letter": "D",
          "purpose": "對 KNN 鄰居「取平均」是數值型插補做法（類別型應採多數決而非平均），因此無法產出合理的類別值。"
        }
      ]
    }
  },
  {
    "id": 47,
    "domain": "Domain 2: ML Model and Foundation Model (FM) Development",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A pharmaceutical safety team is evaluating a generative AI application that drafts adverse event summaries from case notes. The team has reference summaries written by subject matter experts. Valid model outputs often use different wording from the references, but the evaluation should reward outputs that preserve the same meaning.\n\nWhich evaluation approach will best meet these requirements?",
    "question_zh": "一家製藥安全團隊正在評估一個根據病例筆記草擬不良事件摘要的生成式 AI 應用程式。團隊擁有由領域專家（SME）撰寫的參考摘要。有效的模型輸出經常使用與參考摘要不同的措辭，但評估方法應該獎勵能夠保留相同語意的輸出。\n\n哪種評估方法最能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Evaluate generated responses with BERTScore against the SME reference responses.",
        "text_zh": "使用 BERTScore 將生成的回應與 SME 參考回應進行比對評估。",
        "is_correct": true,
        "feedback": "BERTScore compares generated text with reference text by using contextual embeddings and semantic similarity. This approach is less sensitive to synonyms and paraphrasing than metrics that rely on exact word overlap.",
        "feedback_zh": "BERTScore 透過上下文嵌入向量（contextual embeddings）與語意相似度來比較生成文字與參考文字。相較於依賴精確字詞重疊的指標，此方法對同義詞與改寫（paraphrasing）的敏感度較低。"
      },
      {
        "letter": "B",
        "text": "Evaluate generated responses with ROUGE-L against the SME reference responses.",
        "text_zh": "使用 ROUGE-L 將生成的回應與 SME 參考回應進行比對評估。",
        "is_correct": false,
        "feedback": "ROUGE-L uses the longest common subsequence to evaluate overlap and ordering between generated and reference text. It is still based on shared lexical sequences, so it is not the best fit when preserving meaning with different wording is the main goal.",
        "feedback_zh": "ROUGE-L 使用最長共同子序列（longest common subsequence）來評估生成文字與參考文字之間的重疊與順序。由於它仍以共享的詞彙序列為基礎，因此當主要目標是以不同措辭保留相同語意時，並非最佳選擇。"
      },
      {
        "letter": "C",
        "text": "Evaluate generated responses with ROUGE-2 against the SME reference responses.",
        "text_zh": "使用 ROUGE-2 將生成的回應與 SME 參考回應進行比對評估。",
        "is_correct": false,
        "feedback": "ROUGE-2 measures overlap of bigrams between generated text and reference text. This can be useful for some summarization checks, but it can penalize acceptable paraphrases that do not share the same two-word sequences.",
        "feedback_zh": "ROUGE-2 衡量生成文字與參考文字之間的二元語法（bigram）重疊度。這在某些摘要檢查中有用，但會對未共享相同雙詞序列的合理改寫給予低分懲罰。"
      },
      {
        "letter": "D",
        "text": "Evaluate generated responses with exact-match scoring against the SME reference responses.",
        "text_zh": "使用精確比對（exact-match）評分將生成的回應與 SME 參考回應進行比對評估。",
        "is_correct": false,
        "feedback": "Exact-match scoring requires the generated response to match the reference text precisely. This is too strict for natural language generation tasks where multiple semantically valid summaries can use different wording.",
        "feedback_zh": "精確比對評分要求生成的回應必須與參考文字一字不差。對於自然語言生成任務而言這過於嚴苛，因為多個語意正確的摘要完全可能使用不同的措辭。"
      }
    ],
    "correct_answers": [
      "A"
    ],
    "explanation": "For content quality validation in generative AI, the metric should match the evaluation goal. BERTScore is designed to compare a candidate response with a reference response by using contextual embeddings, so it can capture semantic similarity even when the wording differs. That makes it a better choice when SMEs care about whether the generated summary preserves the intended meaning rather than whether it repeats the same words.\n\nROUGE metrics are useful and interpretable for many summarization tasks, but they are based on overlapping units such as words, n-grams, or subsequences. ROUGE-2 focuses on bigram overlap, and ROUGE-L focuses on the longest common subsequence. These metrics can under-score a valid paraphrase because the surface text differs from the reference.\n\nAmazon Bedrock model evaluation supports evaluating model behavior with prompt datasets and quality-related metrics, and it can be used as part of a broader evaluation workflow for foundation model applications. For more information, see Overview of Amazon Bedrock evaluations [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html] and Model evaluation metrics [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-metrics.html].",
    "explanation_zh": "在生成式 AI 的內容品質驗證中，評估指標必須符合評估目標。BERTScore 的設計目的是使用上下文嵌入向量（contextual embeddings）來比對候選回應與參考回應，因此即使措辭不同，也能捕捉語意相似度。當 SME 在意的是生成摘要是否保留原本含意，而非是否重複相同字詞時，BERTScore 是更合適的選擇。\n\nROUGE 指標在許多摘要任務中相當實用且具可解釋性，但它們是基於重疊單位（如單詞、n-gram 或子序列）計算的。ROUGE-2 專注於 bigram 重疊，而 ROUGE-L 則專注於最長共同子序列。由於表面文字與參考答案不同，這些指標往往會低估語意正確的改寫。\n\nAmazon Bedrock 模型評估支援使用提示詞資料集與品質相關指標來評估模型行為，並可納入基礎模型應用程式更廣泛的評估工作流程中。如需更多資訊，請參閱 Overview of Amazon Bedrock evaluations [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html] 與 Model evaluation metrics [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-metrics.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是區分生成式 AI 的「語意型（embedding-based）」與「詞彙重疊型（lexical overlap）」評估指標。關鍵需求是允許模型使用不同措辭或同義詞，只要語意與專家參考摘要一致就應獲得高分。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "BERTScore 利用預訓練語言模型的上下文嵌入向量計算語意相似度，能有效識別同義詞與改寫，最符合保留語意的評估需求。"
        },
        {
          "letter": "B",
          "purpose": "ROUGE-L 透過最長共同子序列（LCS）衡量詞彙重疊與順序，對於使用不同字詞改寫的正確摘要容易給出偏低分數。"
        },
        {
          "letter": "C",
          "purpose": "ROUGE-2 計算雙詞（bigram）的字面重疊比例，偏向檢查表面用詞一致性，不適合鼓勵彈性改寫的語意評估。"
        },
        {
          "letter": "D",
          "purpose": "Exact-match 要求輸出與參考答案完全一字不差，僅適用於封閉式短答或擷取式問答，完全不適合自由文字摘要。"
        }
      ]
    }
  },
  {
    "id": 48,
    "domain": "Domain 4: Operating, Monitoring, and Securing ML and AI Solutions",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A regional grocery delivery platform's ML operations team uses AWS CodePipeline to build a Python inference service, create a Docker image, and run Amazon Inspector vulnerability checks before deployment. A proposed implementation stores an IAM user's access key in repository secrets so the scan step can call AWS APIs. The security team requires the automated scans to continue, but the pipeline must not use long-lived AWS credentials and must follow least privilege.\n\nHow should the ML engineer provide AWS access to the vulnerability scanning step?",
    "question_zh": "一家區域型生鮮外送平台的 ML 營運團隊使用 AWS CodePipeline 建置 Python 推論服務、建立 Docker 映像檔，並在部署前執行 Amazon Inspector 漏洞檢查。一項提議的實作方式是將 IAM 使用者的存取金鑰（access key）儲存在程式碼儲存庫密鑰（repository secrets）中，以便掃描步驟能呼叫 AWS API。安全團隊要求自動化掃描必須繼續運作，但管線不得使用長期有效的 AWS 憑證，且必須遵循最小權限原則（least privilege）。\n\nML 工程師應如何為漏洞掃描步驟提供 AWS 存取權限？",
    "options": [
      {
        "letter": "A",
        "text": "Attach AdministratorAccess to the pipeline role and rely on pipeline logs to audit the scan calls.",
        "text_zh": "將 AdministratorAccess 附加到管線角色，並仰賴管線日誌來稽核掃描呼叫。",
        "is_correct": false,
        "feedback": "This approach removes repository-stored credentials, but it grants far more access than the scan step needs. Auditing with logs does not compensate for violating least privilege in a CI/CD pipeline.",
        "feedback_zh": "此方法雖然移除了儲存在儲存庫中的憑證，但授予的權限遠超出掃描步驟所需。透過日誌進行稽核並不能彌補在 CI/CD 管線中違反最小權限原則的風險。"
      },
      {
        "letter": "B",
        "text": "Store an IAM user's access key in AWS Secrets Manager and inject the secret into the scan command.",
        "text_zh": "將 IAM 使用者的存取金鑰儲存在 AWS Secrets Manager 中，並將該密鑰注入掃描命令。",
        "is_correct": false,
        "feedback": "This approach protects the secret better than storing it in source control, but it still relies on long-lived IAM user credentials. The requirement is to avoid long-lived AWS credentials in the pipeline, so an assumed service role is the better pattern.",
        "feedback_zh": "此方法雖比儲存在原始碼控制中更能保護密鑰，但依然依賴長期有效的 IAM 使用者憑證。題目要求管線不得使用長期 AWS 憑證，因此採用扮演服務角色（assumed service role）是更好的模式。"
      },
      {
        "letter": "C",
        "text": "Run the scan from a developer workstation that uses an IAM user's access keys outside the pipeline.",
        "text_zh": "從開發人員工作站於管線外部使用 IAM 使用者的存取金鑰來執行掃描。",
        "is_correct": false,
        "feedback": "This approach moves the vulnerability check out of the automated release workflow. It also continues to depend on IAM user access keys, which does not meet the requirement to avoid long-lived credentials.",
        "feedback_zh": "此方法將漏洞檢查移出了自動化發佈工作流程，且依然依賴 IAM 使用者存取金鑰，既無法維持自動化掃描，也不符合避免長期憑證的要求。"
      },
      {
        "letter": "D",
        "text": "Use a least-privilege pipeline or build service role for the Amazon Inspector scan step.",
        "text_zh": "為 Amazon Inspector 掃描步驟使用具備最小權限的管線或建置服務角色（service role）。",
        "is_correct": true,
        "feedback": "This approach uses AWS service roles instead of long-lived access keys. The role can be scoped to the permissions needed for the scan step and related artifacts, which supports least privilege while keeping the scan automated.",
        "feedback_zh": "此方法使用 AWS 服務角色來取代長期存取金鑰。角色權限可精準限定於掃描步驟及相關構件所需的範圍，在維持掃描自動化的同時落實最小權限原則。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "For AWS CI/CD workloads, the preferred security model is to let the pipeline or build service assume an IAM role that grants only the permissions required for the task. In this scenario, the vulnerability scan needs controlled access to Amazon Inspector and the relevant pipeline or image artifacts, not broad account access and not a static IAM user's access key.\n\nAmazon Inspector can be integrated into CI/CD workflows to scan artifacts and container images, and AWS CodePipeline also provides an Amazon Inspector scan action for managed pipeline-based scanning. The important security judgment is that the scanner should receive credentials through the AWS execution environment, such as a service role, rather than through repository secrets, build scripts, or developer workstations.\n\nStoring an access key in a secret store is better than hard-coding it, but it is still a long-lived credential that must be rotated and protected. Granting administrator access is an anti-pattern because it increases blast radius, and manual workstation scanning weakens the release gate. Use least privilege permissions and automated scanning so the release process remains both secure and repeatable. See Integrating Amazon Inspector scans into CI/CD pipelines [https://docs.aws.amazon.com/inspector/latest/user/scanning-cicd.html] and the CodePipeline Amazon Inspector scan action reference [https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-InspectorScan.html].",
    "explanation_zh": "對於 AWS CI/CD 工作負載而言，首選的安全模型是讓管線或建置服務扮演（assume）一個僅授予該任務所需權限的 IAM 角色。在本情境中，漏洞掃描需要對 Amazon Inspector 及相關管線或映像檔構件的受控存取權，而不是廣泛的帳戶權限，也不應使用靜態的 IAM 使用者存取金鑰。\n\nAmazon Inspector 可整合至 CI/CD 工作流程中以掃描構件與容器映像檔，而 AWS CodePipeline 也提供託管式的 Amazon Inspector 掃描動作（scan action）。關鍵的安全判斷在於：掃描器應透過 AWS 執行環境（例如服務角色提供的臨時憑證）取得存取權，而不是透過儲存庫密鑰、建置腳本或開發人員工作站。\n\n將存取金鑰存放在密鑰管理服務中固然比寫死在程式碼裡好，但它仍是需要輪換與保護的長期憑證。授予管理員權限則是反模式，會擴大潛在受影響範圍（blast radius）；而手動在工作站掃描則會削弱自動化發佈閘門。使用最小權限的服務角色與自動化掃描，才能確保發佈流程既安全又可重複。請參閱 Integrating Amazon Inspector scans into CI/CD pipelines [https://docs.aws.amazon.com/inspector/latest/user/scanning-cicd.html] 與 CodePipeline Amazon Inspector scan action reference [https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-InspectorScan.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是 AWS CI/CD 管線（CodePipeline + Amazon Inspector）中的 IAM 安全最佳實踐。關鍵限制包含：維持自動化掃描、禁用長期有效憑證（IAM user access keys），以及嚴格遵守最小權限原則（least privilege）。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "使用服務角色雖可免除長期金鑰，但附加 AdministratorAccess 嚴重違反最小權限原則，事後日誌稽核無法降低權限過大的風險。"
        },
        {
          "letter": "B",
          "purpose": "AWS Secrets Manager 適合存放資料庫密碼或第三方 API 金鑰，但若用來存放 IAM User access key，本質上仍在使用長期 AWS 憑證，不符合 AWS 內建服務角色的最佳實踐。"
        },
        {
          "letter": "C",
          "purpose": "改由開發人員本機手動執行會破壞 CI/CD 自動化發佈流程，且仍使用長期 IAM 使用者金鑰，違反兩項核心需求。"
        },
        {
          "letter": "D",
          "purpose": "IAM Service Role 透過 STS 自動核發短期臨時憑證，並可將政策精準限縮至 Amazon Inspector 掃描與必要構件，完全符合自動化、無長期憑證與最小權限的要求。"
        }
      ]
    }
  },
  {
    "id": 49,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multi-select",
    "select_count": 2,
    "question": "A marine insurance analytics team is preparing a supervised training dataset from claim photos and adjuster notes. Human annotators assign damage categories and severity labels. The ML engineer must improve the integrity of the labeled dataset before training and reduce the risk that the model learns inconsistent or incorrect labels.\n\nWhich actions should the ML engineer take? (Select TWO.)",
    "question_zh": "一家海事保險分析團隊正在根據理賠照片與理算員筆記準備監督式訓練資料集。人工標註員負責指派損害類別與嚴重程度標籤。ML 工程師必須在訓練前提升標註資料集的完整性，並降低模型學習到不一致或錯誤標籤的風險。\n\nML 工程師應該採取哪兩項行動？（請選擇兩項。）",
    "options": [
      {
        "letter": "A",
        "text": "Create annotation instructions with examples and edge-case rules before labeling new records.",
        "text_zh": "在標註新記錄之前，建立包含範例與邊界案例規則（edge-case rules）的標註指引。",
        "is_correct": true,
        "feedback": "Clear annotation guidance reduces guesswork and makes labels more consistent across annotators. Examples and edge-case rules help workers apply the same decision criteria when claim evidence is ambiguous.",
        "feedback_zh": "明確的標註指引能減少臆測，並提升不同標註員之間的一致性。範例與邊界案例規則可協助標註人員在理賠證據模糊時套用相同的判斷標準。"
      },
      {
        "letter": "B",
        "text": "Train immediately on the first completed labels and use validation accuracy to find bad records.",
        "text_zh": "立即以首批完成的標籤進行訓練，並利用驗證準確率（validation accuracy）來找出錯誤的記錄。",
        "is_correct": false,
        "feedback": "Training first can hide data quality problems because incorrect labels may appear as model errors rather than dataset defects. Label validation should happen before training so the model does not learn avoidable mistakes.",
        "feedback_zh": "先訓練可能會掩蓋資料品質問題，因為錯誤的標籤可能表現為模型誤差而非資料集缺陷。標籤驗證應在訓練前進行，以免模型學到原本可以避免的錯誤。"
      },
      {
        "letter": "C",
        "text": "Use Amazon Bedrock Guardrails as a substitute for label review and skip reviewing the labeled dataset.",
        "text_zh": "使用 Amazon Bedrock Guardrails 取代標籤審查，並跳過檢視已標註的資料集。",
        "is_correct": false,
        "feedback": "Amazon Bedrock Guardrails can help evaluate or filter generative AI inputs and responses, and they can also be applied to text independently of model invocation. Guardrails do not replace supervised training-label validation, annotator agreement checks, or adjudication of disputed claim labels.",
        "feedback_zh": "Amazon Bedrock Guardrails 可用來評估或過濾生成式 AI 的輸入與回應，也可獨立於模型調用之外套用於文字。然而，Guardrails 無法取代監督式訓練標籤驗證、標註員一致性檢查或爭議理賠標籤的裁決（adjudication）。"
      },
      {
        "letter": "D",
        "text": "Delete records from underrepresented classes whenever annotators disagree about a label.",
        "text_zh": "每當標註員對標籤意見不一致時，就刪除來自樣本數較少類別（underrepresented classes）的記錄。",
        "is_correct": false,
        "feedback": "Removing records only because they are difficult can distort the class distribution and may increase bias or class imbalance. Disagreements should be reviewed and resolved rather than automatically discarded.",
        "feedback_zh": "僅因樣本難以判斷就加以移除會扭曲類別分佈，並可能加劇偏誤或類別不平衡（class imbalance）。對於意見分歧的項目應該進行審查與裁決，而非自動丟棄。"
      },
      {
        "letter": "E",
        "text": "Assign overlapping reviews to sampled items and adjudicate disagreements before training.",
        "text_zh": "針對抽樣項目指派重疊審查（overlapping reviews），並在訓練前裁決意見分歧。",
        "is_correct": true,
        "feedback": "Multiple reviews make it possible to compare annotator agreement and identify labels that need correction. Adjudicating disagreements before training helps prevent inconsistent examples from becoming training signal.",
        "feedback_zh": "多人重疊審查能讓團隊比較標註員之間的一致性，並找出需要修正的標籤。在訓練前裁決意見分歧有助於防止不一致的樣本成為模型的訓練訊號。"
      }
    ],
    "correct_answers": [
      "A",
      "E"
    ],
    "explanation": "Training-data integrity is not only about file format. For supervised learning, the labels themselves must be semantically trustworthy, so the team should use clear annotation guidelines, examples, and a review process that can detect inconsistent labeling before model training begins.\n\nOverlapping review and adjudication trade additional cost and time for higher label quality. This is especially useful for ambiguous examples, low-confidence labels, or labels with business consequences. Training on the first completed labels is an anti-pattern because the model can learn bad labels, and later validation metrics may not clearly identify whether the root cause is model behavior or poor data. Amazon Bedrock Guardrails can help evaluate and filter generative AI inputs and outputs, including by using ApplyGuardrail independently of model invocation, but guardrails are not a substitute for validating human-provided supervised labels. AWS documentation discusses label verification and adjustment concepts in Label verification and adjustment [https://docs.aws.amazon.com/sagemaker/latest/dg/sms-verification-data.html], guardrail behavior in Amazon Bedrock Guardrails [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html], and independent guardrail checks in Use the ApplyGuardrail API [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html].",
    "explanation_zh": "訓練資料的完整性不僅關乎檔案格式。對於監督式學習而言，標籤本身必須在語意上值得信賴，因此團隊應在模型訓練開始前，建立清晰的標註指引、範例以及能夠偵測不一致標註的審查流程。\n\n重疊審查與裁決（adjudication）是以額外的成本與時間換取更高的標籤品質，這對於模糊樣本、低信心標籤或具有重大業務影響的標籤尤其重要。直接用首批完成的標籤進行訓練屬於反模式，因為模型可能學到錯誤的標籤，而後續的驗證指標也難以清楚區分問題根源究竟是模型行為還是資料品質不佳。Amazon Bedrock Guardrails 雖能評估與過濾生成式 AI 的輸入與輸出（包括獨立使用 ApplyGuardrail API），但不能替代對人工監督標籤的驗證。AWS 文件在 Label verification and adjustment [https://docs.aws.amazon.com/sagemaker/latest/dg/sms-verification-data.html] 中討論了標籤驗證與調整概念，並於 Amazon Bedrock Guardrails [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html] 與 Use the ApplyGuardrail API [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html] 中說明了護欄機制。",
    "ai_summary": {
      "key_points": "本題核心考點是監督式學習的人工資料標註品質保證（data labeling integrity）。關鍵目標是在「訓練前」預防並修正人工標註不一致與錯誤標籤，這通常透過事前明確規範（指引與範例）與事中／事後多人交叉審查裁決來達成。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "事前提供附範例與邊界條件的標註指引，能統一標註員的判斷基準，從源頭大幅降低標註分歧，符合需求。"
        },
        {
          "letter": "B",
          "purpose": "直接用未驗證的標籤訓練會讓模型吸收雜訊，且驗證集本身若也有錯標，單靠驗證準確率根本無法有效定位錯誤標籤。"
        },
        {
          "letter": "C",
          "purpose": "Amazon Bedrock Guardrails 是用來過濾生成式 AI 的有害內容、PII 或敏感主題，無法驗證海事保險損害分類標籤的正確性。"
        },
        {
          "letter": "D",
          "purpose": "隨意刪除少數類別的爭議資料會惡化類別不平衡並造成模型偏誤，正確做法是透過專家裁決而非丟棄。"
        },
        {
          "letter": "E",
          "purpose": "抽樣重疊審查（計算標註員間一致性）搭配訓練前裁決（adjudication），可系統性揪出並修正錯誤或模糊標籤，符合需求。"
        }
      ]
    }
  },
  {
    "id": 50,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A renewable energy operator's ML team is preparing turbine telemetry for a failure-risk classifier in Amazon SageMaker Data Wrangler. One input column is an ISO 8601 event_time value. Historical failures show recurring calendar and shift-related patterns, but the training algorithm expects numeric or categorical features rather than raw timestamp strings.\n\nWhich feature engineering approach should the ML engineer use?",
    "question_zh": "一家再生能源營運商的 ML 團隊正在 Amazon SageMaker Data Wrangler 中準備風力渦輪機遙測資料，以建立故障風險分類器。其中一個輸入欄位是 ISO 8601 格式的 event_time 值。歷史故障顯示出週期性的日曆與輪班相關模式，但訓練演算法預期接收數值型或類別型特徵，而非原始時間戳記字串。\n\nML 工程師應該使用哪種特徵工程（feature engineering）方法？",
    "options": [
      {
        "letter": "A",
        "text": "Remove event_time from the dataset, then rely on remaining telemetry values during training.",
        "text_zh": "從資料集中移除 event_time，並在訓練期間仰賴其餘的遙測數值。",
        "is_correct": false,
        "feedback": "This approach avoids passing an unsupported raw timestamp string to the algorithm. However, it discards potentially useful signal about recurring calendar or operational patterns.",
        "feedback_zh": "此方法雖避免了將不受支援的原始時間戳記字串傳給演算法，卻也丟棄了關於週期性日曆或營運模式的潛在重要訊號。"
      },
      {
        "letter": "B",
        "text": "Convert event_time to Unix epoch seconds, then standardize the single numeric timestamp column.",
        "text_zh": "將 event_time 轉換為 Unix epoch 秒數，然後標準化（standardize）該單一數值時間戳記欄位。",
        "is_correct": false,
        "feedback": "This approach makes the timestamp numeric, but it treats time as one continuous value. That representation can hide recurring patterns such as shifts, weekdays, or daily operating cycles.",
        "feedback_zh": "此方法雖然讓時間戳記變成數值，但將時間視為單一連續遞增的值，這種表示方式可能會掩蓋輪班、星期幾或每日營運週期等重複出現的模式。"
      },
      {
        "letter": "C",
        "text": "Derive calendar fields such as hour and weekday from event_time, then encode those fields for training.",
        "text_zh": "從 event_time 衍生出小時與星期幾等日曆欄位，然後將這些欄位編碼以供訓練使用。",
        "is_correct": true,
        "feedback": "This approach turns a raw timestamp into features that represent recurring operational patterns the model can learn. Encoding the derived fields makes the values suitable for algorithms that expect numeric or categorical inputs.",
        "feedback_zh": "此方法能將原始時間戳記轉化為代表重複性營運模式的特徵，讓模型得以學習。將衍生欄位進行編碼後，這些值便適合預期數值或類別輸入的演算法使用。"
      },
      {
        "letter": "D",
        "text": "Hash the full event_time string into buckets, then use the bucket ID as a categorical feature.",
        "text_zh": "將完整的 event_time 字串雜湊（hash）至多個桶（buckets），並使用桶 ID 作為類別型特徵。",
        "is_correct": false,
        "feedback": "This approach converts the timestamp string into a categorical value, but the buckets do not preserve meaningful calendar relationships. Hashing full timestamps can also create sparse, arbitrary categories that generalize poorly.",
        "feedback_zh": "此方法雖將時間戳記字串轉成類別值，但雜湊桶無法保留有意義的日曆關聯性。對完整時間戳記進行雜湊還可能產生稀疏且任意的類別，導致泛化能力不佳。"
      }
    ],
    "correct_answers": [
      "C"
    ],
    "explanation": "Feature engineering is the process of using knowledge of the data and the model to create more useful input features. A raw timestamp string is usually not a useful model feature by itself because many algorithms cannot interpret the date format or infer recurring business patterns from it.\n\nSplitting the timestamp into derived fields such as hour, weekday, month, or shift can expose patterns that repeat over time. The exact fields should match the operational behavior being modeled, then the fields should be encoded in a way the training algorithm can consume.\n\nConverting the timestamp to epoch seconds and standardizing it may be appropriate when the absolute passage of time is the important signal. It is less suitable when the important signal is periodic, because a continuous timestamp does not naturally represent recurring daily or weekly cycles. Dropping the field loses signal, and hashing the full timestamp tends to obscure useful relationships rather than express them.\n\nAmazon SageMaker Data Wrangler is used for preparing and transforming ML datasets, including creating transformed features before training. For related SageMaker documentation, see Prepare ML data with Amazon SageMaker Data Wrangler [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler.html].",
    "explanation_zh": "特徵工程是運用對資料與模型的理解來建立更具資訊量輸入特徵的過程。原始時間戳記字串本身通常不是有效的模型特徵，因為許多演算法無法直接解析日期格式，也無法從中推斷出重複發生的業務模式。\n\n將時間戳記拆解為衍生欄位（例如小時、星期幾、月份或班別）能清楚呈現隨時間重複出現的規律。具體要提取哪些欄位應配合所建模的營運行為，接著再將這些欄位編碼成訓練演算法可消費的格式。\n\n當絕對時間的推移是重要訊號時，將時間戳記轉為 epoch 秒數並標準化可能合適；但當關鍵訊號具有週期性（periodic）時，單一連續時間戳記並不能自然地表達每日或每週的循環模式。直接刪除該欄位會遺失訊號，而對完整時間戳記做雜湊則往往會模糊而非表達有用的關聯性。\n\nAmazon SageMaker Data Wrangler 可用於準備與轉換 ML 資料集，包含在訓練前建立轉換後的特徵。相關 SageMaker 文件請參閱 Prepare ML data with Amazon SageMaker Data Wrangler [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是時間戳記（timestamp）特徵工程。關鍵情境是故障模式與「週期性日曆與輪班」高度相關，且演算法需要數值或類別輸入，因此必須將 ISO 8601 字串拆解成能反映週期性的衍生時間特徵（如小時、星期幾）並妥善編碼。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "直接刪除時間欄位雖然省事，但會徹底遺失題目明確指出的日曆與輪班故障規律。"
        },
        {
          "letter": "B",
          "purpose": "Unix epoch 秒數適合捕捉單調遞增的長期趨勢（如設備老化），但單一連續數值難以讓模型直接學到每日輪班或每週循環模式。"
        },
        {
          "letter": "C",
          "purpose": "從時間戳記提取 hour、day of week 等週期性日曆特徵並進行編碼（如 one-hot 或週期編碼），能直接把輪班與日曆規律提供給分類器，最符合需求。"
        },
        {
          "letter": "D",
          "purpose": "Feature hashing 適用於高基數類別特徵降維，但對完整時間戳記雜湊會打亂時間順序與週期關聯，造成過擬合與泛化不良。"
        }
      ]
    }
  },
  {
    "id": 51,
    "domain": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A city planning department's AI engineering team maintains an Amazon Bedrock application that answers zoning questions by using a knowledge base. The source documents change every night. The team needs an automated release test that confirms updated documents are reflected in retrieval and that answer quality has not regressed before the refreshed application is released.\n\nWhich approach should the team implement?",
    "question_zh": "一個城市規劃部門的 AI 工程團隊維護著一個 Amazon Bedrock 應用程式，該應用程式透過知識庫（knowledge base）回答分區規劃（zoning）相關問題。來源文件每晚都會更新。團隊需要一個自動化的發佈測試（release test），在發佈更新後的應用程式之前，確認更新後的文件已反映在檢索結果中，且回答品質沒有退化。\n\n團隊應該實作哪種方法？",
    "options": [
      {
        "letter": "A",
        "text": "Run token counting on common prompts, reduce the response length, and release after estimated cost decreases.",
        "text_zh": "對常見提示詞執行 token 計數、縮短回應長度，並在估算成本降低後進行發佈。",
        "is_correct": false,
        "feedback": "Token counting is useful for cost estimation and can support price-to-performance decisions. However, lower token usage does not prove that the knowledge base is current or that retrieved context and generated answers remain accurate.",
        "feedback_zh": "token 計數有助於成本估算與性價比決策，但較低的 token 用量並不能證明知識庫已為最新狀態，也無法保證檢索到的脈絡與生成的答案維持準確。"
      },
      {
        "letter": "B",
        "text": "Publish a new prompt version, compare sample responses manually, and release after reviewers approve the wording.",
        "text_zh": "發佈新的提示詞版本、手動比較抽樣回應，並在審查人員核准措辭後進行發佈。",
        "is_correct": false,
        "feedback": "Prompt versioning and manual review can help manage prompt changes, but they do not ensure that new, changed, or deleted source documents were processed into the retrieval index. This approach also relies on ad hoc review rather than a repeatable RAG evaluation set.",
        "feedback_zh": "提示詞版本控管與人工審查有助於管理提示詞變更，但無法確保新增、修改或刪除的來源文件已被處理進檢索索引。此方法也仰賴臨時性的人工檢查，而非可重複執行的 RAG 評估資料集。"
      },
      {
        "letter": "C",
        "text": "Deploy the refreshed application first, collect user feedback, and roll back if zoning answers are disputed.",
        "text_zh": "先部署更新後的應用程式、收集使用者回饋，若分區規劃答案遭到質疑再進行復原（roll back）。",
        "is_correct": false,
        "feedback": "Releasing first and relying on user complaints is an anti-pattern for regression testing. This approach can expose users to stale or low-quality answers before the team validates retrieval and answer behavior.",
        "feedback_zh": "先發佈再依賴使用者投訴是回歸測試的反模式。此做法會在團隊驗證檢索與回答行為之前，就先讓使用者暴露在過時或低品質的答案中。"
      },
      {
        "letter": "D",
        "text": "Confirm knowledge base ingestion completes, then run a fixed retrieve-and-generate RAG evaluation before release.",
        "text_zh": "確認知識庫擷取（ingestion）作業完成，然後在發佈前執行固定的檢索並生成（retrieve-and-generate）RAG 評估。",
        "is_correct": true,
        "feedback": "This approach keeps the retrieval index synchronized with changed source documents and treats ingestion completion as a prerequisite for testing. A retrieve-and-generate RAG evaluation exercises both the retrieved context and the final answer quality before the refreshed application is promoted.",
        "feedback_zh": "此方法能確保檢索索引與變更後的來源文件保持同步，並將擷取完成視為測試的前置條件。檢索並生成 RAG 評估則會在更新後的應用程式升級發佈前，同時檢驗檢索到的脈絡與最終回答品質。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "For a RAG-style application, the testing framework must validate both the retrieval layer and the generated answer. When source documents change, the knowledge base index must be synchronized, and the release process should wait for ingestion to finish before evaluating results.\n\nA practical workflow is to start an ingestion job, check that the job completed successfully, and then run a stable retrieve-and-generate RAG evaluation dataset that covers normal questions, edge cases, and important business scenarios. For a zoning assistant, that dataset should include prompts whose correct answers depend on recently changed ordinances, plus prompts that should continue to retrieve older but still valid documents.\n\nPrompt management, token counting, and human review can all be useful in the right context, but each addresses a different part of the system. Prompt versions manage reusable prompt artifacts, token counting estimates inference cost, and manual review can provide subjective judgment, but none of those steps by itself confirms that the vector index is current and that generated answers still meet quality thresholds.\n\nAmazon Bedrock supports evaluation workflows for assessing model and RAG application behavior, as described in Amazon Bedrock evaluations [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html]. Prompt artifacts can also be versioned and tested with Amazon Bedrock Prompt management, as described in Prompt management in Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html].",
    "explanation_zh": "對於 RAG 風格的應用程式而言，測試框架必須同時驗證檢索層與生成的答案。當來源文件發生變更時，知識庫索引必須進行同步，且發佈流程應等待擷取作業（ingestion）完成後才評估結果。\n\n實務上的工作流程是先啟動擷取作業、確認該作業成功完成，然後執行一組穩定的 retrieve-and-generate RAG 評估資料集，涵蓋常見問題、邊界案例與重要業務情境。對於分區規劃助理而言，該資料集應包含答案取決於近期修訂條例的提示詞，以及仍應檢索到較舊但依然有效文件的提示詞。\n\n提示詞管理、token 計數與人工審查在各自合適的情境下都很有用，但分別對應系統的不同環節。提示詞版本管理可重用的提示詞構件，token 計數用於估算推論成本，人工審查可提供主觀判斷，但這些步驟單獨都無法確認向量索引是否為最新狀態，也無法自動化驗證生成答案是否仍符合品質門檻。\n\nAmazon Bedrock 支援用於評估模型與 RAG 應用程式行為的評估工作流程，詳見 Amazon Bedrock evaluations [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html]。提示詞構件亦可透過 Amazon Bedrock Prompt management 進行版本控管與測試，詳見 Prompt management in Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是 RAG（Amazon Bedrock Knowledge Bases）應用程式的自動化發佈前測試（CI/CD release gate）。關鍵需求有二：確保每日更新的來源文件已同步至向量索引，以及透過自動化回歸測試驗證檢索與生成品質沒有退化。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Token 計數用於成本估算與控制，無法驗證知識庫文件是否已更新或 RAG 回答品質是否退化。"
        },
        {
          "letter": "B",
          "purpose": "Prompt versioning 適合管理提示詞迭代，但人工抽樣既不具備自動化與可重複性，也未驗證知識庫索引同步狀態。"
        },
        {
          "letter": "C",
          "purpose": "未經測試就直接上線並靠使用者投訴才回滾，會讓終端用戶先讀到錯誤法規資訊，違反發佈前自動化驗證的需求。"
        },
        {
          "letter": "D",
          "purpose": "先確認 Knowledge Base ingestion 完成（確保索引最新），再以固定評估資料集執行端對端 retrieve-and-generate RAG 評估，能自動化把關檢索與生成品質，完全符合需求。"
        }
      ]
    }
  },
  {
    "id": 52,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A mortgage servicing firm's ML team is creating JSONL prompt-completion records from historical support emails to fine-tune a generative AI model. The emails include customer names, addresses, and account numbers in both prompts and completions. Security policy prohibits sensitive values from becoming part of the training dataset. The team will use separate runtime safeguards after deployment.\n\nWhich approach should the ML engineer use during data preparation?",
    "question_zh": "一家房貸服務公司的 ML 團隊正在從歷史客服電子郵件建立 JSONL 格式的 prompt-completion 記錄，以微調一個生成式 AI 模型。這些郵件在提示詞與完成內容中皆包含客戶姓名、地址與帳戶號碼。安全政策禁止敏感數值成為訓練資料集的一部分。團隊在部署後將會另行使用執行時期防護措施（runtime safeguards）。\n\nML 工程師在資料準備期間應該採用哪種方法？",
    "options": [
      {
        "letter": "A",
        "text": "Encrypt the JSONL dataset in Amazon S3 with SSE-KMS and use the original prompt-completion text directly for fine-tuning.",
        "text_zh": "在 Amazon S3 中使用 SSE-KMS 加密 JSONL 資料集，並直接使用原始的 prompt-completion 文字進行微調。",
        "is_correct": false,
        "feedback": "SSE-KMS protects objects at rest in Amazon S3, but encryption does not remove sensitive values from the text that the training job reads. The model could still learn or reproduce sensitive content if the original records are used for fine-tuning.",
        "feedback_zh": "SSE-KMS 可保護存放在 Amazon S3 中的靜態物件，但加密並不會移除訓練作業所讀取文字中的敏感數值。若直接使用原始記錄進行微調，模型仍可能學習或重現敏感內容。"
      },
      {
        "letter": "B",
        "text": "Remove duplicate and malformed JSONL records during curation and preserve sensitive values to improve domain fidelity.",
        "text_zh": "在資料整理期間移除重複與格式錯誤的 JSONL 記錄，但保留敏感數值以提升領域真實度（domain fidelity）。",
        "is_correct": false,
        "feedback": "Removing malformed or duplicate records is a useful training-data integrity step, but the approach leaves prohibited sensitive values in the dataset. Domain fidelity does not justify training on values that policy requires the team to anonymize or redact.",
        "feedback_zh": "移除格式錯誤或重複記錄固然是有用的訓練資料完整性步驟，但此做法會在資料集中留下政策禁止的敏感數值。提升領域真實度並不能合理化對政策要求必須匿名化或遮蔽的數值進行訓練。"
      },
      {
        "letter": "C",
        "text": "Preprocess the JSONL dataset to validate records and replace sensitive values with anonymized placeholders before fine-tuning.",
        "text_zh": "對 JSONL 資料集進行前處理，以驗證記錄並在微調前將敏感數值替換為匿名化的預留位置（placeholders）。",
        "is_correct": true,
        "feedback": "This approach prevents sensitive values from being learned from the fine-tuning dataset. Data preparation should include format validation, prompt-completion quality checks, and screening or anonymization of sensitive content before training begins.",
        "feedback_zh": "此方法可防止模型從微調資料集中學習敏感數值。資料準備流程應包含格式驗證、prompt-completion 品質檢查，以及在訓練開始前對敏感內容進行篩檢或匿名化處理。"
      },
      {
        "letter": "D",
        "text": "Configure Bedrock Guardrails for the deployed application and keep the original prompt-completion text in the fine-tuning dataset.",
        "text_zh": "為已部署的應用程式設定 Bedrock Guardrails，並在微調資料集中保留原始的 prompt-completion 文字。",
        "is_correct": false,
        "feedback": "Runtime guardrails help enforce policy during application requests and responses. Runtime safeguards do not clean the training dataset and do not prevent sensitive values from being included in fine-tuning records.",
        "feedback_zh": "執行時期護欄有助於在應用程式請求與回應期間強制執行政策，但執行時期防護措施並不會清理訓練資料集，也無法防止敏感數值被納入微調記錄中。"
      }
    ],
    "correct_answers": [
      "C"
    ],
    "explanation": "For fine-tuning and other supervised training workflows, sensitive content should be handled as part of training-data integrity, not only as a runtime policy problem. A good preparation pipeline validates required fields, checks that prompt-completion pairs are useful and consistent, removes bad records, and masks, redacts, or anonymizes sensitive values before the curated dataset is used for training.\n\nEncryption with AWS KMS is important for protecting data at rest, but encryption preserves the original plaintext for authorized processing. If a training job reads records that still contain account numbers or addresses, the model can learn from those values. Runtime controls such as Amazon Bedrock Guardrails are valuable for deployed applications, but evaluation and runtime safeguards do not replace cleaning the dataset before fine-tuning.\n\nA practical implementation can use preprocessing code or managed data preparation features that detect PII and apply masking or removal before outputting the curated dataset. For examples of AWS capabilities in this area, see Amazon Comprehend PII overview [https://docs.aws.amazon.com/comprehend/latest/dg/pii.html], AWS Glue Detect PII transform [https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html], and Amazon Bedrock Guardrails sensitive information filters [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html].",
    "explanation_zh": "對於微調及其他監督式訓練工作流程而言，敏感內容應作為訓練資料完整性的一環來處理，而不僅僅視為執行時期的政策問題。良好的資料準備管線會驗證必要欄位、檢查 prompt-completion 配對是否實用且一致、移除不良記錄，並在將整理好的資料集用於訓練之前，對敏感數值進行遮罩（masking）、編修（redacting）或匿名化（anonymizing）。\n\n使用 AWS KMS 進行加密對於保護靜態資料非常重要，但加密在授權程序讀取時仍會還原原始明文。如果訓練作業讀取的記錄仍包含帳戶號碼或地址，模型就可能從這些數值中學習。Amazon Bedrock Guardrails 等執行時期控制對已部署的應用程式很有價值，但評估與執行時期防護並不能取代微調前的資料集清理。\n\n實務上可以使用前處理程式碼或託管式資料準備功能來偵測 PII，並在輸出整理後的資料集前套用遮罩或移除處理。相關 AWS 功能範例請參閱 Amazon Comprehend PII overview [https://docs.aws.amazon.com/comprehend/latest/dg/pii.html]、AWS Glue Detect PII transform [https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html] 與 Amazon Bedrock Guardrails sensitive information filters [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是基礎模型微調（fine-tuning）資料準備階段的 PII（個人識別資訊）去識別化與資料安全。關鍵限制是安全政策明確禁止敏感資訊進入「訓練資料集」，因此必須在訓練前透過前處理匿名化或遮蔽，而非僅依賴儲存加密或推論時期護欄。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "S3 SSE-KMS 僅保護靜態儲存加密，訓練作業擁有讀取權限時仍會解密並讀入明文 PII，無法阻止模型記憶敏感資料。"
        },
        {
          "letter": "B",
          "purpose": "去重與格式檢查雖屬資料清理的一環，但刻意保留 PII 直接違反安全政策，存在資料外洩與合規風險。"
        },
        {
          "letter": "C",
          "purpose": "在訓練前驗證 JSONL 並以匿名化佔位符取代 PII（如透過 AWS Glue Detect PII 或 Amazon Comprehend），能徹底防止敏感資料進入模型權重，完全符合政策要求。"
        },
        {
          "letter": "D",
          "purpose": "Amazon Bedrock Guardrails 屬於推論執行時期（runtime）的輸入輸出過濾機制，無法取代訓練前的資料清理，也無法避免敏感資料被納入微調資料集。"
        }
      ]
    }
  },
  {
    "id": 53,
    "domain": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A wildlife conservation nonprofit's computer vision team trained a PyTorch image segmentation model in an on-premises GPU environment. The team wants to host the model in AWS without retraining it. Field biologists upload large drone images in bursts after surveys. Each inference request can take minutes, and the application can store completed predictions for later review rather than returning an immediate response.\n\nWhich deployment approach will meet these requirements with the LEAST client-side orchestration?",
    "question_zh": "某野生動物保育非營利組織的電腦視覺團隊在本地端（on-premises）GPU 環境中訓練了一個 PyTorch 影像分割模型。該團隊希望在不重新訓練的情況下將模型託管至 AWS。野外生物學家會在調查結束後突發性地上傳大型無人機影像。每次推論請求可能需要數分鐘，且應用程式可以將完成的預測結果儲存起來以供後續檢視，而不需要立即回傳回應。\n\n哪一種部署方式能以「最少的用戶端編排（client-side orchestration）」滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Import the model artifacts by using Amazon Bedrock Custom Model Import and invoke the model through the Bedrock API.",
        "text_zh": "使用 Amazon Bedrock Custom Model Import 匯入模型成品（model artifacts），並透過 Bedrock API 呼叫模型。",
        "is_correct": false,
        "feedback": "Amazon Bedrock Custom Model Import is intended for supported customized foundation models that are invoked through Amazon Bedrock. A PyTorch image segmentation model for drone imagery is better hosted through SageMaker AI with a compatible inference image.",
        "feedback_zh": "Amazon Bedrock Custom Model Import 適用於透過 Amazon Bedrock 呼叫的受支援自訂基礎模型（foundation models）。針對無人機影像的 PyTorch 影像分割模型，更適合搭配相容的推論映像檔透過 SageMaker AI 進行託管。"
      },
      {
        "letter": "B",
        "text": "Run scheduled SageMaker AI batch transform jobs that scan the upload bucket and write prediction files to Amazon S3.",
        "text_zh": "執行排程的 SageMaker AI Batch Transform 作業，掃描上傳儲存貯體並將預測檔案寫入 Amazon S3。",
        "is_correct": false,
        "feedback": "Batch transform is useful for offline scoring of datasets, but it is job oriented rather than an always-available inference endpoint. Scheduling scans of a bucket adds orchestration delay and operational work for per-upload predictions.",
        "feedback_zh": "Batch Transform 適用於資料集的離線評分，但它是以作業（job）為導向，而非隨時可用的推論端點。排程掃描儲存貯體會增加編排延遲，並為每次上傳的預測帶來額外的維運工作。"
      },
      {
        "letter": "C",
        "text": "Package the model artifacts with a compatible inference image and deploy a SageMaker AI real-time endpoint with autoscaling.",
        "text_zh": "將模型成品與相容的推論映像檔打包，並部署具備自動擴展（autoscaling）功能的 SageMaker AI 即時端點（real-time endpoint）。",
        "is_correct": false,
        "feedback": "SageMaker AI real-time endpoints are appropriate for interactive workloads where clients wait for low-latency HTTPS responses. Autoscaling can adjust endpoint capacity, but it does not change the synchronous request pattern that the application is trying to avoid.",
        "feedback_zh": "SageMaker AI 即時端點適合需要用戶端等待低延遲 HTTPS 回應的互動式工作負載。自動擴展雖然可以調整端點容量，但無法改變應用程式試圖避免的同步請求模式。"
      },
      {
        "letter": "D",
        "text": "Package the model artifacts with a compatible inference image and deploy a SageMaker AI asynchronous inference endpoint.",
        "text_zh": "將模型成品與相容的推論映像檔打包，並部署 SageMaker AI 非同步推論（asynchronous inference）端點。",
        "is_correct": true,
        "feedback": "SageMaker AI asynchronous inference is designed for requests that can be queued and processed without a live client connection. This approach lets the team bring an externally trained model by packaging artifacts with suitable inference code and returning results later, which matches bursty large image requests.",
        "feedback_zh": "SageMaker AI 非同步推論專為可排入佇列並在不維持即時用戶端連線的情況下處理的請求而設計。此方法讓團隊能透過打包外部訓練的模型成品與適當的推論程式碼來匯入模型，並在處理完成後回傳結果，非常符合突發性大型影像請求的需求。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "SageMaker AI can host models that were not trained in SageMaker AI when the model artifacts and inference code are packaged for hosting. The SageMaker AI deployment overview [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-get-started.html] describes the model artifact and container image flow for creating hosted inference endpoints, and Use your own inference code [https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html] explains how custom inference code and containers support outside-trained models.\n\nFor a workload that can wait for results, asynchronous inference trades immediate responses for managed queuing and later output handling. That design reduces client-side connection management while still letting the team use its externally trained PyTorch model.\n\nA real-time endpoint optimizes for low-latency HTTPS calls, so autoscaling does not change the synchronous invocation contract. Scheduled batch transform can score files, but it is an offline job pattern rather than an endpoint-style request interface. Amazon Bedrock Custom Model Import [https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html] is valuable for supported customized foundation models, but the scenario describes a conventional computer vision model that fits SageMaker hosting.",
    "explanation_zh": "只要將模型成品（model artifacts）與推論程式碼打包以供託管，SageMaker AI 即可託管非在 SageMaker AI 中訓練的模型。SageMaker AI 部署概觀 [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-get-started.html] 說明了建立託管推論端點時的模型成品與容器映像檔流程，而使用自有推論程式碼 [https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html] 則說明自訂推論程式碼與容器如何支援外部訓練的模型。\n\n對於可等待結果的工作負載，非同步推論以受管的佇列機制與事後輸出處理取代即時回應。這項設計減少了用戶端的連線管理負擔，同時仍能讓團隊使用其在外部訓練的 PyTorch 模型。\n\n即時端點針對低延遲 HTTPS 呼叫最佳化，因此即使加上自動擴展也無法改變其同步呼叫合約。排程的 Batch Transform 雖可對檔案進行評分，但屬於離線作業模式，而非端點式的請求介面。Amazon Bedrock Custom Model Import [https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html] 適用於受支援的自訂基礎模型，但本情境描述的是傳統電腦視覺模型，適合使用 SageMaker 託管。",
    "ai_summary": {
      "key_points": "本題核心考點為 Amazon SageMaker AI 推論部署選項的選擇與外部訓練模型（BYOM）的託管方式。關鍵條件包括：大型 payload（無人機影像）、長處理時間（數分鐘）、突發性流量、不需即時同步回應，且需最少用戶端編排，完全符合 SageMaker Asynchronous Inference 的設計定位。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Amazon Bedrock Custom Model Import 用於匯入受支援的自訂基礎模型（如 Llama、Mistral 等架構）至 Bedrock 託管；不適用於傳統 PyTorch 影像分割模型。"
        },
        {
          "letter": "B",
          "purpose": "SageMaker Batch Transform 用於對大型靜態資料集進行離線批次推論；以排程掃描 S3 儲存貯體會增加額外的排程編排與延遲，不如端點直接處理上傳請求。"
        },
        {
          "letter": "C",
          "purpose": "SageMaker Real-time Endpoint 適用於低延遲、高互動性的同步推論（請求逾時限制較短且 payload 較小）；不適合需數分鐘處理的大型影像與非同步需求。"
        },
        {
          "letter": "D",
          "purpose": "SageMaker Asynchronous Inference 支援大型 payload（最高 1 GB）、長處理時間（最高 1 小時）與內建請求佇列，且可搭配自訂容器託管外部訓練的 PyTorch 模型，最符合題目需求。"
        }
      ]
    }
  },
  {
    "id": 54,
    "domain": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A digital media studio's AI engineering team is building an Amazon Bedrock application that drafts localized marketing copy. The application must choose among approved prompt versions, call foundation models, and pass intermediate outputs through a managed workflow at request time. The team wants to build, test, and deploy the orchestration with the least custom coordination code.\n\nWhich solution will meet these requirements?",
    "question_zh": "某數位媒體工作室的 AI 工程團隊正在建置一個 Amazon Bedrock 應用程式，用於草擬在地化的行銷文案。該應用程式必須在請求執行期間（at request time）從核准的提示詞版本（prompt versions）中進行選擇、呼叫基礎模型，並透過受管工作流程傳遞中間輸出。團隊希望以最少的自訂協調程式碼來建置、測試與部署這套編排流程。\n\n哪一種解決方案能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Build the runtime orchestration in AWS CodePipeline, and promote prompt versions through deployment stages.",
        "text_zh": "在 AWS CodePipeline 中建置執行時期編排，並透過部署階段推送提示詞版本。",
        "is_correct": false,
        "feedback": "AWS CodePipeline can orchestrate CI/CD stages for application and artifact releases. It does not provide the request-time workflow execution that is needed to route prompts and call foundation models during each application interaction.",
        "feedback_zh": "AWS CodePipeline 可用來編排應用程式與成品發佈的 CI/CD 階段，但不提供每次應用程式互動時路由提示詞與呼叫基礎模型所需的請求執行時期工作流程。"
      },
      {
        "letter": "B",
        "text": "Build the runtime orchestration in Amazon Bedrock Flows, and invoke the deployed prompt versions from the flow.",
        "text_zh": "在 Amazon Bedrock Flows 中建置執行時期編排，並從流程中呼叫已部署的提示詞版本。",
        "is_correct": true,
        "feedback": "Amazon Bedrock Flows is designed for building, testing, and deploying generative AI workflows that connect prompts, foundation models, and other workflow steps. This approach keeps the request-time orchestration inside a managed Bedrock capability instead of requiring custom coordination code.",
        "feedback_zh": "Amazon Bedrock Flows 專為建置、測試與部署生成式 AI 工作流程而設計，可串聯提示詞、基礎模型與其他工作流程步驟。這種方法將請求執行時期的編排保留在受管的 Bedrock 功能中，無需撰寫自訂協調程式碼。"
      },
      {
        "letter": "C",
        "text": "Build the runtime orchestration in Amazon SageMaker Pipelines, and invoke the prompt versions from pipeline steps.",
        "text_zh": "在 Amazon SageMaker Pipelines 中建置執行時期編排，並從管線步驟中呼叫提示詞版本。",
        "is_correct": false,
        "feedback": "Amazon SageMaker Pipelines is intended for automating ML development workflows such as data processing, training, evaluation, and deployment. It is not the best fit for request-time orchestration of Bedrock prompts and foundation model calls in an interactive GenAI application.",
        "feedback_zh": "Amazon SageMaker Pipelines 適用於自動化 ML 開發工作流程（例如資料處理、訓練、評估與部署），並非互動式生成式 AI 應用程式中請求執行時期編排 Bedrock 提示詞與基礎模型呼叫的最佳選擇。"
      },
      {
        "letter": "D",
        "text": "Build the runtime orchestration as a SageMaker multi-container endpoint, and route prompts to separate containers.",
        "text_zh": "將執行時期編排建置為 SageMaker 多容器端點（multi-container endpoint），並將提示詞路由至不同容器。",
        "is_correct": false,
        "feedback": "A SageMaker multi-container endpoint is a model hosting pattern for serving containers on a SageMaker endpoint. It does not natively orchestrate Amazon Bedrock prompt versions and foundation model calls as a managed GenAI workflow.",
        "feedback_zh": "SageMaker 多容器端點是在 SageMaker 端點上提供多個容器服務的模型託管模式，無法原生作為受管的生成式 AI 工作流程來編排 Amazon Bedrock 提示詞版本與基礎模型呼叫。"
      }
    ],
    "correct_answers": [
      "B"
    ],
    "explanation": "Amazon Bedrock Flows is the best fit when the application needs managed, request-time orchestration for a generative AI workflow. A flow can connect Bedrock capabilities such as prompts and foundation model invocations so the team can build, test, and deploy the GenAI workflow without writing all of the control logic itself. See Amazon Bedrock Flows [https://docs.aws.amazon.com/en_en/bedrock/latest/userguide/flows.html].\n\nSageMaker Pipelines and AWS CodePipeline are orchestration tools, but they solve different problems. SageMaker Pipelines is purpose-built for ML development and deployment workflows, while CodePipeline coordinates software release stages. They are useful in CI/CD, but they are not the managed runtime path for choosing prompts and invoking Bedrock foundation models for each user request. See Amazon SageMaker Pipelines [https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines.html] and SageMaker AI workflow orchestration [https://docs.aws.amazon.com/sagemaker/latest/dg/workflows.html].\n\nA SageMaker multi-container endpoint is a hosting strategy for model containers, not a Bedrock GenAI workflow orchestrator. Use SageMaker endpoint patterns when the main decision is how to host models for inference. Use Bedrock Flows when the main decision is how to coordinate prompts, model calls, and workflow logic in a Bedrock-based application.",
    "explanation_zh": "當應用程式需要針對生成式 AI 工作流程進行受管的請求執行時期編排時，Amazon Bedrock Flows 是最佳選擇。流程可串聯提示詞與基礎模型呼叫等 Bedrock 功能，讓團隊無需自行撰寫所有控制邏輯即可建置、測試與部署生成式 AI 工作流程。詳見 Amazon Bedrock Flows [https://docs.aws.amazon.com/en_en/bedrock/latest/userguide/flows.html]。\n\nSageMaker Pipelines 與 AWS CodePipeline 雖然都是編排工具，但解決的是不同問題。SageMaker Pipelines 專為 ML 開發與部署工作流程打造，而 CodePipeline 則協調軟體發佈階段。它們在 CI/CD 中很有用，但並非在每次使用者請求時選擇提示詞並呼叫 Bedrock 基礎模型的受管執行時期路徑。詳見 Amazon SageMaker Pipelines [https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines.html] 與 SageMaker AI 工作流程編排 [https://docs.aws.amazon.com/sagemaker/latest/dg/workflows.html]。\n\nSageMaker 多容器端點是針對模型容器的託管策略，而非 Bedrock 生成式 AI 工作流程編排器。當主要決策是如何託管推論模型時，應使用 SageMaker 端點模式；當主要決策是在 Bedrock 應用程式中協調提示詞、模型呼叫與工作流程邏輯時，則應使用 Bedrock Flows。",
    "ai_summary": {
      "key_points": "本題核心考點是區分「請求執行時期（request-time）生成式 AI 編排」與「CI/CD 或 ML 訓練管線編排」。情境要求在 Amazon Bedrock 內以最少自訂程式碼串聯核准的 Prompt 版本、FM 呼叫與中間輸出，直接對應 Amazon Bedrock Flows。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "AWS CodePipeline 是軟體發佈與 CI/CD 管線服務，用於自動化建置、測試與部署流程；不適合用來處理即時使用者請求的執行時期工作流程。"
        },
        {
          "letter": "B",
          "purpose": "Amazon Bedrock Flows 是專為生成式 AI 設計的受管工作流程服務，可視覺化串聯 Prompt Management、FM、Knowledge Bases 與條件分支，最符合題目需求。"
        },
        {
          "letter": "C",
          "purpose": "Amazon SageMaker Pipelines 用於 MLOps 工作流程（資料前處理、模型訓練、評估與註冊）；並非低延遲的線上請求編排工具。"
        },
        {
          "letter": "D",
          "purpose": "SageMaker Multi-Container Endpoint 用於在單一端點上託管多個模型容器（可循序或直接呼叫）；不適用於編排 Amazon Bedrock 的 Prompt 與 FM 流程。"
        }
      ]
    }
  },
  {
    "id": 55,
    "domain": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A university admissions office's automation team is building an Amazon Bedrock AgentCore assistant that helps applicants estimate financial aid. The assistant can call an AWS Lambda tool through AgentCore Gateway. The tool needs the applicant's program, residency status, and household size. Applicants often provide only some of these values in the first message. The team wants the assistant to gather the missing values during the same conversation, avoid calling the tool with incomplete input, and avoid retaining applicant details after the conversation ends.\n\nWhich solution will meet these requirements?",
    "question_zh": "某大學招生辦公室的自動化團隊正在建置一個 Amazon Bedrock AgentCore 助理，以協助申請人估算助學金。該助理可透過 AgentCore Gateway 呼叫 AWS Lambda 工具。該工具需要申請人的就讀學程、居住身分與家庭人數。申請人在第一則訊息中通常只會提供部分資訊。團隊希望助理在同一次對話中收集缺少的數值、避免在輸入不完整時呼叫工具，並且在對話結束後不保留申請人的個人詳細資料。\n\n哪一種解決方案能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Index example aid forms in a Bedrock knowledge base, and retrieve similar completed forms before invoking the aid-estimate tool.",
        "text_zh": "將助學金表單範例建立索引至 Bedrock 知識庫（knowledge base），並在呼叫助學金估算工具前檢索類似的已填妥表單。",
        "is_correct": false,
        "feedback": "A knowledge base supports retrieval-augmented generation from external documents. It does not manage per-applicant tool parameters or ensure that required fields have been collected before a tool invocation.",
        "feedback_zh": "知識庫支援從外部文件進行檢索增強生成（RAG），但無法管理每位申請人的工具參數，也無法確保在呼叫工具前已收集所有必填欄位。"
      },
      {
        "letter": "B",
        "text": "Configure the Lambda function with default placeholder fields, and let users correct the estimate after the tool returns a result.",
        "text_zh": "為 Lambda 函式設定預設的佔位欄位（placeholder fields），讓使用者在工具回傳結果後再修正估算值。",
        "is_correct": false,
        "feedback": "Calling the tool with placeholder inputs is an anti-pattern because the result can be misleading and may trigger downstream actions with invalid state. The agent should collect the required values before invoking the tool instead of repairing an avoidable bad call.",
        "feedback_zh": "以佔位輸入呼叫工具是一種反模式（anti-pattern），因為回傳結果可能具誤導性，且可能以無效狀態觸發下游動作。代理程式應在呼叫工具前收集必要數值，而非事後修補可避免的錯誤呼叫。"
      },
      {
        "letter": "C",
        "text": "Define required fields in the tool input schema, and prompt the agent to ask for missing values before invoking the aid-estimate tool.",
        "text_zh": "在工具輸入結構描述（input schema）中定義必填欄位，並透過提示詞指示代理程式在呼叫助學金估算工具前先詢問缺少的數值。",
        "is_correct": true,
        "feedback": "This approach lets the agent recognize which tool parameters are required and gather missing values before the Lambda tool is called. The values can remain part of the active conversation context without being saved as durable memory after the interaction ends.",
        "feedback_zh": "此方法讓代理程式能識別哪些工具參數為必填，並在呼叫 Lambda 工具前先收集缺少的數值。這些數值僅保留在當前對話上下文中，不會在互動結束後儲存為持久記憶體。"
      },
      {
        "letter": "D",
        "text": "Write each provided field to AgentCore Memory as long-term records, and retrieve the records before invoking the aid-estimate tool.",
        "text_zh": "將每個提供的欄位寫入 AgentCore Memory 作為長期記錄，並在呼叫助學金估算工具前檢索這些記錄。",
        "is_correct": false,
        "feedback": "AgentCore Memory is useful when an agent needs durable information across sessions or future interactions. The requirement is limited to the current conversation and explicitly avoids retaining applicant details after the conversation ends.",
        "feedback_zh": "AgentCore Memory 適用於代理程式需要跨工作階段或未來互動保留持久資訊的情境。本題需求僅限於當前對話，且明確要求在對話結束後不保留申請人詳細資料。"
      }
    ],
    "correct_answers": [
      "C"
    ],
    "explanation": "For an agent that calls tools, state management often starts with keeping track of the parameters required for the next action. The tool definition should describe the expected inputs, mark the necessary values as required, and give descriptions that help the model extract those values from the user's messages.\n\nWhen a required value is missing, the agent can use the conversation context to ask a follow-up question before calling the tool. This is different from using AgentCore Memory, which is intended for state that must persist beyond the current interaction, as described in Amazon Bedrock AgentCore Memory [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html]. For transient conversation context, the runtime session model is a better fit because session context is isolated to the active interaction, as discussed in Amazon Bedrock AgentCore Runtime sessions [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-sessions.html].\n\nA knowledge base is designed for retrieval from documents, not for validating that a specific user's tool arguments are complete. Supplying placeholder values is also unsafe because it moves an incomplete state into the tool layer and forces the application to recover after producing a potentially incorrect result.",
    "explanation_zh": "對於會呼叫工具的代理程式，狀態管理通常從追蹤下一個動作所需的參數開始。工具定義（tool definition）應描述預期的輸入、將必要數值標記為必填（required），並提供描述以協助模型從使用者的訊息中擷取這些數值。\n\n當缺少必填數值時，代理程式可利用對話上下文（conversation context）在呼叫工具前提出追問。這與使用 AgentCore Memory 不同——AgentCore Memory 旨在保存必須在當前互動結束後持續存在的狀態，如 Amazon Bedrock AgentCore Memory [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html] 所述。對於暫時性的對話上下文，執行時期工作階段（runtime session）模型更為合適，因為工作階段上下文僅隔離於當前互動中，詳見 Amazon Bedrock AgentCore Runtime sessions [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-sessions.html]。\n\n知識庫是為文件檢索而設計，並非用來驗證特定使用者的工具參數是否完整。提供佔位數值同樣不安全，因為這會將不完整的狀態傳入工具層，迫使應用程式在產生可能錯誤的結果後才進行補救。",
    "ai_summary": {
      "key_points": "本題核心考點為 Amazon Bedrock AgentCore 的工具參數驗證與工作階段狀態（session state）管理。關鍵限制為：必須在單一對話內追問缺漏參數、不可帶著不完整參數呼叫 Lambda，且「不可在對話結束後保留資料」，因此應使用工具 Schema 必填欄位搭配暫時性對話上下文，而非長期記憶。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Bedrock Knowledge Base 用於對非結構化文件進行語意檢索（RAG）；無法追蹤個別使用者的工具必填參數或防止不完整呼叫。"
        },
        {
          "letter": "B",
          "purpose": "在 Lambda 中填寫預設佔位值會導致以錯誤資料執行工具呼叫，違反「避免在輸入不完整時呼叫工具」的需求。"
        },
        {
          "letter": "C",
          "purpose": "透過工具 Input Schema 定義必填欄位並以指令引導代理程式在當前工作階段追問缺漏值，既可確保參數完整，又不會持久化個資，最符合需求。"
        },
        {
          "letter": "D",
          "purpose": "AgentCore Memory 用於跨工作階段保存長期使用者記憶與偏好；明確違反題目「對話結束後不保留申請人詳細資料」的限制。"
        }
      ]
    }
  },
  {
    "id": 56,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A clinical genomics lab's ML engineering team stores de-identified sequencing metadata and fine-tuning JSONL files in Amazon S3. The security team requires encryption at rest, control over the encryption key policy, and an audit trail of key use. The data must remain in the S3 data lake for Athena exploration and SageMaker AI training.\n\nWhich storage configuration should the team use?",
    "question_zh": "某臨床基因體學實驗室的 ML 工程團隊在 Amazon S3 中儲存去識別化的定序中繼資料與微調（fine-tuning）JSONL 檔案。資安團隊要求資料靜態加密（encryption at rest）、能控制加密金鑰政策（key policy），以及金鑰使用的稽核軌跡（audit trail）。資料必須保留在 S3 資料湖中，以供 Amazon Athena 探索與 SageMaker AI 訓練使用。\n\n團隊應該採用哪一種儲存組態？",
    "options": [
      {
        "letter": "A",
        "text": "Enable default bucket encryption on the S3 bucket with SSE-KMS and a customer managed KMS key.",
        "text_zh": "在 S3 儲存貯體上啟用預設儲存貯體加密，並使用 SSE-KMS 與客戶自管 KMS 金鑰（customer managed KMS key）。",
        "is_correct": true,
        "feedback": "This option encrypts objects at rest while allowing the team to control access through a customer managed KMS key policy. AWS KMS key usage can be audited, which supports the requirement for a key-use audit trail while keeping the data in Amazon S3.",
        "feedback_zh": "此選項會對物件進行靜態加密，同時讓團隊能透過客戶自管 KMS 金鑰政策控制存取權限。AWS KMS 金鑰的使用情況可被稽核，既能滿足金鑰使用稽核軌跡的需求，也能將資料保留在 Amazon S3 中。"
      },
      {
        "letter": "B",
        "text": "Copy the dataset to an encrypted Amazon EFS file system and mount it from training jobs inside the VPC.",
        "text_zh": "將資料集複製到加密的 Amazon EFS 檔案系統，並從 VPC 內的訓練作業掛載該檔案系統。",
        "is_correct": false,
        "feedback": "This option moves the primary dataset out of the S3 data lake, which conflicts with the requirement to keep the data available in Amazon S3 for Athena and SageMaker AI workflows. Amazon EFS can be useful for shared file access, but it is not the best fit for retaining an S3-centered lake architecture.",
        "feedback_zh": "此選項會將主要資料集移出 S3 資料湖，與「將資料保留在 Amazon S3 以供 Athena 與 SageMaker AI 工作流程使用」的需求相衝突。Amazon EFS 適合共享檔案存取，但不適合用來維持以 S3 為核心的資料湖架構。"
      },
      {
        "letter": "C",
        "text": "Enable default bucket encryption on the S3 bucket with SSE-S3 and Amazon S3 managed keys.",
        "text_zh": "在 S3 儲存貯體上啟用預設儲存貯體加密，並使用 SSE-S3 與 Amazon S3 受管金鑰。",
        "is_correct": false,
        "feedback": "This option encrypts objects at rest, but the keys are managed by Amazon S3 rather than controlled through a customer managed KMS key policy. It does not provide the same level of key policy control or KMS key-use auditing required by the security team.",
        "feedback_zh": "此選項雖可對物件進行靜態加密，但金鑰由 Amazon S3 管理，而非透過客戶自管 KMS 金鑰政策進行控制。它無法提供資安團隊所需的金鑰政策控制權與 KMS 金鑰使用稽核功能。"
      },
      {
        "letter": "D",
        "text": "Transition the S3 objects to S3 Standard-IA with a lifecycle policy after ingestion.",
        "text_zh": "在資料擷取後透過生命週期政策（lifecycle policy）將 S3 物件轉換至 S3 Standard-IA。",
        "is_correct": false,
        "feedback": "This option can reduce storage cost for objects that are accessed less frequently, but it does not address customer control over encryption keys. A storage class transition is a cost and access-pattern decision, not a replacement for an encryption configuration.",
        "feedback_zh": "此選項可降低不常存取物件的儲存成本，但並未解決客戶對加密金鑰的控制權問題。儲存類別轉換屬於成本與存取模式決策，不能取代加密組態。"
      }
    ],
    "correct_answers": [
      "A"
    ],
    "explanation": "For an S3 data lake that must satisfy encryption-at-rest and key governance requirements, SSE-KMS with a customer managed KMS key is the appropriate configuration. It keeps the data in Amazon S3 for services such as Athena and SageMaker AI, while using AWS KMS for key policy control and key-use auditing.\n\nSSE-S3 is still server-side encryption, but it uses keys managed by Amazon S3, so it does not provide the same customer-managed key policy control. Storage class changes such as S3 Standard-IA address cost optimization for infrequently accessed data, but they do not satisfy key governance requirements by themselves. Moving the data to a file system such as Amazon EFS changes the storage architecture and is unnecessary when the workload is centered on an S3 data lake.\n\nThe broader decision pattern is to separate storage access pattern from compliance controls. Use S3 storage classes and lifecycle policies for cost and access-frequency tradeoffs, and use S3 encryption settings with AWS KMS when compliance requires customer-managed keys and auditability. For more information, see Using server-side encryption with Amazon S3 [https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryption.html] and Choosing the right Amazon S3 storage class [https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html].",
    "explanation_zh": "對於必須滿足靜態加密與金鑰治理需求的 S3 資料湖，採用 SSE-KMS 搭配客戶自管 KMS 金鑰（customer managed KMS key）是正確組態。它讓資料留在 Amazon S3 以供 Athena 與 SageMaker AI 等服務使用，同時利用 AWS KMS 提供金鑰政策控制與金鑰使用稽核。\n\nSSE-S3 雖然也是伺服器端加密，但使用的是 Amazon S3 管理的金鑰，因此無法提供同等的客戶自管金鑰政策控制。變更儲存類別（例如 S3 Standard-IA）是用於最佳化不常存取資料的成本，本身並無法滿足金鑰治理需求。將資料遷移至 Amazon EFS 等檔案系統會改變儲存架構，在工作負載以 S3 資料湖為核心時並非必要。\n\n更廣泛的決策模式是將「儲存存取模式」與「合規控制」分開考量：使用 S3 儲存類別與生命週期政策來權衡成本與存取頻率；當合規性要求客戶自管金鑰與可稽核性時，則使用搭配 AWS KMS 的 S3 加密設定。更多資訊請參閱在 Amazon S3 中使用伺服器端加密 [https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryption.html] 與選擇合適的 Amazon S3 儲存類別 [https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是 Amazon S3 的靜態加密選項與金鑰治理需求。三大關鍵條件：保留在 S3 資料湖（支援 Athena 與 SageMaker）、控制金鑰政策（Key Policy）、金鑰使用稽核軌跡（透過 CloudTrail 記錄 KMS 呼叫），明確指向 SSE-KMS 搭配客戶自管金鑰（CMK）。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "SSE-KMS（客戶自管金鑰）可讓客戶完全掌控 KMS Key Policy、輪換策略，並透過 CloudTrail 稽核每一次金鑰使用，同時維持 S3 資料湖架構，完全符合需求。"
        },
        {
          "letter": "B",
          "purpose": "Amazon EFS 是受管 NFS 共享檔案系統，適合多節點 POSIX 檔案共享；但將資料移出 S3 會破壞 Athena 查詢與 S3 資料湖架構。"
        },
        {
          "letter": "C",
          "purpose": "SSE-S3 提供預設的免費伺服器端靜態加密，由 AWS 全權管理金鑰；無法自訂金鑰政策，也不提供個別金鑰的 KMS 稽核軌跡。"
        },
        {
          "letter": "D",
          "purpose": "S3 Standard-IA 與生命週期政策用於降低低頻存取資料的儲存成本；屬於成本最佳化機制，與加密金鑰控制無關。"
        }
      ]
    }
  },
  {
    "id": 57,
    "domain": "Domain 2: ML Model and Foundation Model (FM) Development",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A boutique language-learning platform's AI engineering team is selecting one of several Amazon Bedrock foundation models for an application that gives written feedback on student essays. The team has an evaluation dataset of prompts and SME-written ideal responses. Early trials show that the largest model gives the strongest feedback but has higher latency and token cost, while smaller models are faster and cheaper but may miss some feedback criteria. The team must make a release decision that balances quality, latency, and cost before production deployment.\n\nWhich solution will best meet these requirements?",
    "question_zh": "某精品語言學習平台的 AI 工程團隊正在從多個 Amazon Bedrock 基礎模型中選擇一個，用於為學生作文提供書面回饋的應用程式。該團隊擁有一份包含提示詞與領域專家（SME）撰寫之理想回應的評估資料集。早期測試顯示，最大的模型能提供最強的回饋品質，但延遲與 token 成本較高；較小的模型速度較快且成本較低，但可能會遺漏部分回饋標準。團隊必須在正式環境部署前，做出兼顧品質、延遲與成本的發佈決策。\n\n哪一種解決方案最能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Deploy the largest candidate model first, cap generated output tokens, and use production feedback to decide whether latency and cost are acceptable.",
        "text_zh": "先部署最大的候選模型，限制生成的輸出 token 數量，並根據正式環境的回饋決定延遲與成本是否可接受。",
        "is_correct": false,
        "feedback": "The largest model might satisfy quality goals, but this approach assumes that the extra cost and latency are justified. Capping output length can reduce token usage, but it can also reduce completeness and does not provide a pre-release comparison across candidate models.",
        "feedback_zh": "最大的模型或許能滿足品質目標，但此方法假設額外的成本與延遲是合理的。限制輸出長度雖可減少 token 用量，卻也可能降低回饋完整性，且無法在發佈前跨候選模型進行比較。"
      },
      {
        "letter": "B",
        "text": "Run Amazon Bedrock Model Evaluations for each candidate, combine scores with token-cost and latency data, and select a model that meets thresholds.",
        "text_zh": "針對每個候選模型執行 Amazon Bedrock Model Evaluations，將評分與 token 成本及延遲資料結合，選擇符合門檻的模型。",
        "is_correct": true,
        "feedback": "This approach measures model behavior against the team's own evaluation dataset before deployment. Combining quality scores with token-cost and latency measurements supports a defensible price-performance decision instead of choosing the largest or cheapest model by assumption.",
        "feedback_zh": "此方法在部署前即使用團隊自有的評估資料集量測模型表現。結合品質評分、token 成本與延遲數據，能支持具說服力的性價比決策，而非憑假設選擇最大或最便宜的模型。"
      },
      {
        "letter": "C",
        "text": "Compare candidates by ROUGE-1 unigram overlap only, choose the highest-scoring model, and estimate token cost after the model is deployed.",
        "text_zh": "僅透過 ROUGE-1 單字重疊度（unigram overlap）比較候選模型，選擇最高分模型，並在部署後估算 token 成本。",
        "is_correct": false,
        "feedback": "ROUGE-1 measures unigram overlap, which can be useful for some text-generation tasks but is limited for evaluating semantic feedback quality. This approach also delays cost estimation and latency assessment until after deployment, which does not support a balanced release decision.",
        "feedback_zh": "ROUGE-1 僅量測單字重疊度，雖可用於部分文字生成任務，但在評估語意回饋品質方面相當有限。此外，此方法將成本估算與延遲評估延後至部署後，無法支援平衡的發佈決策。"
      },
      {
        "letter": "D",
        "text": "Choose the smallest candidate model from pricing data, increase retrieved context for answer quality, and measure failures after production release.",
        "text_zh": "依據定價資料選擇最小的候選模型，增加檢索上下文以提升回答品質，並在正式環境發佈後量測失敗率。",
        "is_correct": false,
        "feedback": "Selecting only from pricing data prioritizes cost without confirming that the model meets the quality threshold. Increasing context can also raise input token cost and latency, and waiting until after release does not satisfy the need for a pre-production decision.",
        "feedback_zh": "僅依定價選擇模型過度偏重成本，未確認模型是否達到品質門檻。增加上下文也會提高輸入 token 成本與延遲，且等到發佈後才量測無法滿足上線前決策的需求。"
      }
    ],
    "correct_answers": [
      "B"
    ],
    "explanation": "For generative AI model selection, the practical engineering question is not simply which model is best or cheapest. The better approach is to define quality thresholds with an evaluation dataset, measure candidate models against those thresholds, and then compare the models by latency and token-driven cost.\n\nAmazon Bedrock Model Evaluations can use automated metrics, human evaluation, or an LLM-as-a-judge approach to assess dimensions such as correctness, relevance, safety, and task-specific criteria. That quality signal should be paired with token counts or actual cost data, because prompts, retrieved context, and generated responses all contribute to inference cost.\n\nLatency should also be measured directly because smaller models are often faster, but a smaller model is not useful if it fails the workload's quality bar. AWS describes the same measurement-oriented mindset for generative inference tradeoffs in SageMaker AI generative inference recommendations [https://docs.aws.amazon.com/sagemaker/latest/dg/generative-ai-inference-recommendations.html]. If production requests later vary widely in complexity, Amazon Bedrock intelligent prompt routing [https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html] can be considered, but this scenario first requires a controlled comparison of candidate models before release.",
    "explanation_zh": "在選擇生成式 AI 模型時，務實的工程問題並非單純找出最好或最便宜的模型。更好的做法是利用評估資料集定義品質門檻，針對這些門檻量測候選模型，再綜合比較各模型的延遲與以 token 驅動的成本。\n\nAmazon Bedrock Model Evaluations 可採用自動化指標、人工評估或 LLM-as-a-judge 方法，來評估正確性、相關性、安全性及特定任務標準等維度。品質訊號應與 token 數量或實際成本數據配對分析，因為提示詞、檢索上下文與生成的回應都會計入推論成本。\n\n延遲也必須直接量測，因為較小的模型通常較快，但若無法達到工作負載的品質門檻便無使用價值。AWS 在 SageMaker AI 生成式推論建議 [https://docs.aws.amazon.com/sagemaker/latest/dg/generative-ai-inference-recommendations.html] 中亦強調同樣以量測為導向的權衡思維。若日後正式環境請求的複雜度差異甚大，可再考慮 Amazon Bedrock 智慧提示詞路由（intelligent prompt routing）[https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html]，但本情境的首要任務是在發佈前對候選模型進行受控比較。",
    "ai_summary": {
      "key_points": "本題核心考點是基礎模型（FM）選型時的系統化評估與「品質、延遲、成本」三方權衡。題目強調團隊已有 SME 黃金標準評估集，且必須在「部署前」做出客觀決策，因此應使用 Amazon Bedrock Model Evaluations 搭配成本與延遲數據進行綜合評比。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "直接上線最大模型並截斷輸出 token，缺乏發佈前多模型比較，且截斷可能損害作文回饋的完整性。"
        },
        {
          "letter": "B",
          "purpose": "Amazon Bedrock Model Evaluations 支援使用自訂評估資料集（含自動化指標、LLM-as-a-judge 或人工評估）比較候選模型，結合延遲與 token 成本即可在部署前做出最佳決策。"
        },
        {
          "letter": "C",
          "purpose": "ROUGE-1 僅計算詞彙表面重疊度，無法準確衡量作文回饋的語意品質與教學價值，且延後評估成本與延遲不符合上線前決策要求。"
        },
        {
          "letter": "D",
          "purpose": "純依價格選最小模型並塞入更多上下文，既無法保證達標又會增加輸入 token 費用與延遲，且未在發佈前驗證。"
        }
      ]
    }
  },
  {
    "id": 58,
    "domain": "Domain 2: ML Model and Foundation Model (FM) Development",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A professional sports analytics group trains a neural network on Amazon SageMaker AI to predict player injury risk from time-series data. A recent training run met the target validation metric, but the job took much longer than expected and used more GPU hours than the budget allows. Some team members want to move directly to a larger multi-instance GPU configuration for the next run. The ML engineer needs to choose a practical next step that supports an informed tradeoff among model quality, training duration, and cost.\n\nWhich solution will meet these requirements?",
    "question_zh": "某職業運動分析團隊在 Amazon SageMaker AI 上訓練一個神經網路，以從時間序列資料預測球員受傷風險。近期一次訓練執行已達到目標驗證指標，但作業耗時遠超預期，且消耗的 GPU 小時數超出預算。部分團隊成員希望下一次執行直接改用更大的多執行個體（multi-instance）GPU 組態。ML 工程師需要選擇一個務實的下一步，以支援在模型品質、訓練時間與成本之間做出明智的權衡。\n\n哪一種解決方案能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Move the training job to a larger distributed GPU cluster and compare only the final validation metric when the run finishes.",
        "text_zh": "將訓練作業移至更大的分散式 GPU 叢集，並在執行完成後僅比較最終驗證指標。",
        "is_correct": false,
        "feedback": "This is incorrect because a larger distributed configuration can reduce wall-clock time but can also increase total cost if the workload does not scale efficiently. Comparing only the final metric does not reveal whether the extra compute improved convergence speed enough to justify the expense.",
        "feedback_zh": "此選項不正確，因為更大的分散式組態雖可能縮短實際執行時間（wall-clock time），但若工作負載擴展效率不佳，總成本反而可能上升。僅比較最終指標無法看出額外運算資源是否足以合理化支出。"
      },
      {
        "letter": "B",
        "text": "Increase the number of training epochs on the same instance type and review only the final validation metric after training.",
        "text_zh": "在相同的執行個體類型上增加訓練世代數（epochs），並在訓練結束後僅檢視最終驗證指標。",
        "is_correct": false,
        "feedback": "This is incorrect because more epochs generally increase training time and cost. If the model already reached the target validation metric, adding epochs without checking convergence curves can waste compute or increase overfitting risk.",
        "feedback_zh": "此選項不正確，因為增加 epochs 通常會提高訓練時間與成本。若模型已經達到目標驗證指標，在未檢視收斂曲線的情況下增加 epochs 只會浪費運算資源或提高過度擬合（overfitting）風險。"
      },
      {
        "letter": "C",
        "text": "Apply quantization and pruning to the trained model before starting the next training job with the same training configuration.",
        "text_zh": "在使用相同訓練組態啟動下一次訓練作業前，先對已訓練的模型套用量化（quantization）與剪枝（pruning）。",
        "is_correct": false,
        "feedback": "This is incorrect because quantization and pruning are mainly used to reduce model size and inference resource requirements. These techniques do not by themselves identify whether the current training job is slow because of underutilized hardware, inefficient data loading, or unnecessary training steps.",
        "feedback_zh": "此選項不正確，因為量化與剪枝主要用於縮小模型體積與降低推論階段的資源需求。這些技術本身無法診斷目前訓練作業變慢是因為硬體利用率不足、資料載入效率低落，還是多餘的訓練步驟。"
      },
      {
        "letter": "D",
        "text": "Run an instrumented baseline that logs validation metrics in MLflow and resource utilization in CloudWatch before changing the setup.",
        "text_zh": "在變更組態前，先執行具監控儀表的基準測試（instrumented baseline），於 MLflow 記錄驗證指標並於 CloudWatch 記錄資源使用率。",
        "is_correct": true,
        "feedback": "This is the correct approach because the team needs evidence about convergence behavior and compute utilization before spending more on larger infrastructure. MLflow can track training metrics and parameters across runs, while CloudWatch can show whether CPU, GPU, memory, or disk resources are bottlenecks.",
        "feedback_zh": "這是正確做法，因為團隊在投入更多資金升級硬體前，需要先取得關於收斂行為與運算資源使用率的證據。MLflow 可跨次追蹤訓練指標與參數，而 CloudWatch 則可顯示 CPU、GPU、記憶體或磁碟是否成為瓶頸。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "When a training job is too slow or expensive, the first engineering step is usually to measure before optimizing. Tracking validation metrics, loss curves, hyperparameters, and artifacts with tools such as MLflow helps determine whether the model keeps improving, plateaus early, or regresses across runs. CloudWatch metrics add the infrastructure view, such as whether compute resources are saturated or idle.\n\nScaling to larger or distributed GPU infrastructure can be the right answer for some workloads, but it is not automatically cost effective. The useful comparison is not only final accuracy; it is the relationship among accuracy, convergence time, resource utilization, and total training cost. AWS describes SageMaker AI training as a workflow where you choose resources, monitor training progress, and evaluate cost-related tradeoffs in Train a Model with Amazon SageMaker AI [https://docs.aws.amazon.com/sagemaker/latest/dg/train-model.html]. AWS also discusses how larger or distributed training configurations should be evaluated for speedup and cost/performance in Distributed training scenarios [https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training-scenarios.html].\n\nThe larger cluster option is a plausible but premature optimization because it may reduce elapsed time while increasing spend. Increasing epochs biases the tradeoff toward longer training without evidence that validation performance will improve. Quantization and pruning are valuable compression techniques, especially for deployment efficiency, but they do not answer the training-time question unless the team has already identified a model-size or compute bottleneck that those techniques address.",
    "explanation_zh": "當訓練作業過慢或過於昂貴時，第一步工程實務通常是「先量測，再最佳化」。使用 MLflow 等工具追蹤驗證指標、損失曲線（loss curves）、超參數與成品，有助於判斷模型是否持續改善、過早進入停滯期，或在不同執行間退化。CloudWatch 指標則提供基礎設施視角，例如運算資源是處於飽和狀態還是閒置狀態。\n\n擴展至更大或分散式的 GPU 基礎設施對某些工作負載確實有效，但並不一定符合成本效益。有價值的比較不只是最終準確率，而是準確率、收斂時間、資源使用率與總訓練成本之間的關係。AWS 在使用 Amazon SageMaker AI 訓練模型 [https://docs.aws.amazon.com/sagemaker/latest/dg/train-model.html] 中說明了選擇資源、監控訓練進度與評估成本權衡的流程，也在分散式訓練情境 [https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training-scenarios.html] 中探討如何評估大型或分散式組態的加速比與性價比。\n\n改用更大叢集屬於言之過早的最佳化，可能縮短耗時卻提高花費；增加 epochs 會在缺乏證據的情況下拖長訓練時間；量化與剪枝則是部署階段的模型壓縮技術，除非已確認特定瓶頸，否則無法回答訓練效能與成本問題。",
    "ai_summary": {
      "key_points": "本題核心考點是 ML 訓練效能與成本最佳化的工程方法論：「先觀測（measure）再調校（optimize）」。面對訓練耗時且超支但已達標的情況，不應盲目擴增硬體，而應透過 MLflow 追蹤收斂曲線（例如是否可提早停止）與 CloudWatch 監控 GPU/CPU/I/O 瓶頸，以數據為基礎做決策。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "直接升級分散式 GPU 叢集在尚未確認瓶頸（如資料載入或 GPU 利用率低）前屬於盲目擴容，極可能導致成本進一步飆升。"
        },
        {
          "letter": "B",
          "purpose": "增加 epochs 只會拉長訓練時間與增加費用，且模型早已達標，反而增加過擬合風險。"
        },
        {
          "letter": "C",
          "purpose": "量化（quantization）與剪枝（pruning）是訓練後的模型壓縮技術，主要用來降低推論延遲與記憶體佔用，無法診斷或解決訓練階段的瓶頸。"
        },
        {
          "letter": "D",
          "purpose": "結合 MLflow（實驗指標、收斂曲線追蹤）與 CloudWatch（GPU/CPU/記憶體/磁碟利用率監控）建立基準線，能精準定位瓶頸並支援成本與品質權衡，為正確做法。"
        }
      ]
    }
  },
  {
    "id": 59,
    "domain": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A retail pharmacy chain's ML platform team deploys an image classification model on an Amazon SageMaker AI serverless endpoint. The workload has long idle periods, but customers expect low latency during store opening hours. The team enables provisioned concurrency for the endpoint and wants Application Auto Scaling to add and remove provisioned concurrency as traffic changes.\n\nWhich scaling signal should the team use?",
    "question_zh": "某連鎖零售藥局的 ML 平台團隊將影像分類模型部署於 Amazon SageMaker AI 無伺服器端點（serverless endpoint）。此工作負載有很長的閒置期，但顧客在門市營業時間內期望低延遲回應。團隊為該端點啟用了佈建並行（provisioned concurrency），並希望使用 Application Auto Scaling 隨流量變化動態增減佈建並行數量。\n\n團隊應該使用哪一種擴展訊號（scaling signal）？",
    "options": [
      {
        "letter": "A",
        "text": "Configure target tracking based on utilization of the endpoint's provisioned concurrency.",
        "text_zh": "根據端點「佈建並行使用率（utilization of the endpoint's provisioned concurrency）」設定目標追蹤（target tracking）。",
        "is_correct": true,
        "feedback": "This scaling signal matches the capacity unit that the team wants Application Auto Scaling to adjust. It helps scale provisioned concurrency according to how much of the initialized serverless capacity is being used.",
        "feedback_zh": "此擴展訊號與團隊希望 Application Auto Scaling 調整的容量單位完全吻合，能依據已初始化之無伺服器容量的使用程度來擴展佈建並行。"
      },
      {
        "letter": "B",
        "text": "Configure target tracking based on CPU utilization of the serving compute.",
        "text_zh": "根據推論運算資源的 CPU 使用率設定目標追蹤。",
        "is_correct": false,
        "feedback": "CPU utilization can be useful as a custom signal for some instance-based deployments. For serverless inference, the underlying compute is abstracted, so CPU utilization is not the right signal for provisioned concurrency usage.",
        "feedback_zh": "CPU 使用率在部分執行個體式部署中可作為自訂訊號。但對於無伺服器推論，底層運算已被抽象化，因此 CPU 使用率並非衡量佈建並行使用量的正確訊號。"
      },
      {
        "letter": "C",
        "text": "Configure target tracking based on concurrent requests per deployed model.",
        "text_zh": "根據每個已部署模型的並行請求數（concurrent requests per deployed model）設定目標追蹤。",
        "is_correct": false,
        "feedback": "Concurrent request signals can be useful in some SageMaker AI hosting patterns. For autoscaling serverless provisioned concurrency, the scaling signal should represent use of provisioned concurrency.",
        "feedback_zh": "並行請求訊號在部分 SageMaker AI 託管模式中可能有用。但針對無伺服器佈建並行的自動擴展，擴展訊號應直接反映佈建並行的使用率。"
      },
      {
        "letter": "D",
        "text": "Configure target tracking based on invocations per hosting instance for the endpoint.",
        "text_zh": "根據端點的每個託管執行個體呼叫次數（invocations per hosting instance）設定目標追蹤。",
        "is_correct": false,
        "feedback": "This scaling signal fits an instance-based SageMaker AI endpoint model. A serverless endpoint does not expose capacity as a customer-managed fleet of hosting instances.",
        "feedback_zh": "此擴展訊號適用於執行個體式（instance-based）SageMaker AI 端點。無伺服器端點並不會以客戶管理的託管執行個體機群形式呈現容量。"
      }
    ],
    "correct_answers": [
      "A"
    ],
    "explanation": "For SageMaker AI serverless inference, provisioned concurrency keeps serving capacity initialized so requests can avoid cold-start latency. When Application Auto Scaling changes that capacity, the scaling signal should describe how heavily the provisioned concurrency is being used.\n\nInstance-oriented signals, such as invocations per hosting instance or CPU utilization, use the wrong mental model for serverless hosting. The team is not scaling a visible fleet of endpoint instances; the team is scaling a serverless concurrency setting. Concurrent request signals can be useful in other SageMaker AI hosting configurations, but they are not the best fit when the operational goal is to adjust provisioned concurrency.\n\nSee the SageMaker AI documentation for autoscaling provisioned concurrency on serverless endpoints [https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints-autoscale.html] and the broader guidance on choosing scaling policy metrics [https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-add-code-define.html].",
    "explanation_zh": "在 SageMaker AI 無伺服器推論中，佈建並行（provisioned concurrency）可保持推論容量處於預先初始化狀態，讓請求避開冷啟動（cold-start）延遲。當使用 Application Auto Scaling 調整這項容量時，擴展訊號應描述佈建並行的使用忙碌程度（即 `SageMakerVariantProvisionedConcurrencyUtilization`）。\n\n執行個體導向的訊號（例如每個託管執行個體的呼叫次數或 CPU 使用率）套用了錯誤的無伺服器託管心智模型。團隊並非在擴展可見的端點執行個體機群，而是在擴展無伺服器的並行設定。並行請求訊號雖可用於其他 SageMaker AI 託管組態，但並非調整佈建並行的最佳選擇。\n\n詳見 SageMaker AI 無伺服器端點佈建並行自動擴展文件 [https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints-autoscale.html] 以及選擇擴展政策指標的一般指南 [https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-add-code-define.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是 Amazon SageMaker AI Serverless Inference 搭配 Provisioned Concurrency 的自動擴展指標選擇。由於 Serverless 抽象化了底層執行個體，Application Auto Scaling 必須追蹤「佈建並行使用率」（`SageMakerVariantProvisionedConcurrencyUtilization`）來增減預熱容量。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Provisioned Concurrency Utilization 是專為 SageMaker Serverless 佈建並行設計的預定義目標追蹤指標，直接反映已預熱並行的使用比例，為正確答案。"
        },
        {
          "letter": "B",
          "purpose": "CPU 使用率適用於傳統執行個體式端點；Serverless 端點不暴露底層執行個體 CPU 作為擴展佈建並行的依據。"
        },
        {
          "letter": "C",
          "purpose": "每個模型的並行請求數（如 `ConcurrentRequestsPerModel`）適用於其他特定託管模式（如推理元件 Inference Components），非 Serverless 佈建並行的標準目標追蹤訊號。"
        },
        {
          "letter": "D",
          "purpose": "`SageMakerVariantInvocationsPerInstance` 是傳統執行個體式即時端點的標準擴展指標；Serverless 端點沒有「執行個體」概念。"
        }
      ]
    }
  },
  {
    "id": 60,
    "domain": "Domain 2: ML Model and Foundation Model (FM) Development",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A maritime logistics platform's AI engineering team uses a large general-purpose foundation model to classify support emails into routing categories and extract shipment identifiers. The team has a stable set of approved labeled examples for the task. Prompt engineering with the large model meets the accuracy target, but inference latency and token cost are too high for peak traffic. The team wants to preserve task quality while reducing ongoing inference cost.\n\nWhich fine-tuning strategy should the team use?",
    "question_zh": "某海運物流平台的 AI 工程團隊使用一個大型通用基礎模型，將客服電子郵件分類至路由類別並擷取貨運識別碼。該團隊針對此任務擁有一組穩定且經核准的標記範例（labeled examples）。透過對大型模型進行提示詞工程（prompt engineering）已達到準確率目標，但在尖峰流量期間推論延遲與 token 成本過高。團隊希望在維持任務品質的同時降低持續性的推論成本。\n\n團隊應該採用哪一種微調策略？",
    "options": [
      {
        "letter": "A",
        "text": "Continue pre-training the current large FM on the email archive. Compare routing accuracy and token cost with the current prompt.",
        "text_zh": "在電子郵件封存檔上對目前的大型 FM 進行持續預訓練（continued pre-training），並比較其路由準確率與 token 成本與目前提示詞的差異。",
        "is_correct": false,
        "feedback": "This option is incorrect because continued pre-training is better suited to adapting a model to broad domain language, especially when using unlabeled text. It does not directly optimize the model for the labeled classification and extraction behavior, and it keeps the same large model cost profile.",
        "feedback_zh": "此選項不正確，因為持續預訓練更適合利用未標記文本讓模型適應廣泛的領域語言。它不會直接針對標記的分類與擷取行為進行最佳化，且仍維持相同大型模型的高成本結構。"
      },
      {
        "letter": "B",
        "text": "Add more few-shot examples to the current large FM prompt. Compare routing accuracy and token cost with the shorter prompt.",
        "text_zh": "在目前大型 FM 的提示詞中加入更多少樣本範例（few-shot examples），並比較路由準確率與 token 成本與較短提示詞的差異。",
        "is_correct": false,
        "feedback": "This option is incorrect because adding examples to the prompt can improve behavior, but it increases input tokens for every request. The scenario already states that prompt engineering meets accuracy, so increasing prompt length works against the cost and latency objective.",
        "feedback_zh": "此選項不正確，因為在提示詞中加入範例雖可能改善行為，但會增加每次請求的輸入 token 數。情境已說明提示詞工程已達標，因此加長提示詞反而違背降低成本與延遲的目標。"
      },
      {
        "letter": "C",
        "text": "Use a knowledge base to retrieve similar past emails at inference. Compare routing accuracy and token cost with the current prompt.",
        "text_zh": "在推論時使用知識庫檢索類似的過往電子郵件，並比較路由準確率與 token 成本與目前提示詞的差異。",
        "is_correct": false,
        "feedback": "This option is incorrect because retrieval is most useful when the model needs external or frequently changing knowledge. For a stable supervised routing and extraction task, retrieval can add context tokens and operational complexity without directly reducing model size or inference cost.",
        "feedback_zh": "此選項不正確，因為檢索（RAG）最適用於模型需要外部或頻繁變動知識的情境。對於穩定的監督式路由與擷取任務，檢索會增加上下文 token 與維運複雜度，卻無法直接縮小模型規模或降低推論成本。"
      },
      {
        "letter": "D",
        "text": "Fine-tune a smaller supported FM on the labeled email examples. Compare quality and token cost with the current large FM.",
        "text_zh": "使用標記的電子郵件範例微調（fine-tune）一個較小的受支援 FM，並比較其品質與 token 成本與目前大型 FM 的差異。",
        "is_correct": true,
        "feedback": "This option is correct because the task is narrow, stable, and backed by labeled examples. A smaller model that is fine-tuned for the specific routing and extraction task can often meet the accuracy requirement with lower latency and token cost than a larger general-purpose model.",
        "feedback_zh": "此選項正確，因為該任務範圍明確、穩定且具備標記範例。針對特定路由與擷取任務微調後的較小模型，通常能以比大型通用模型更低的延遲與 token 成本滿足準確率要求。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "When a workload is narrow, stable, and has approved labeled examples, fine-tuning a smaller supported FM is a practical way to trade broad general capability for task-specific efficiency. The smaller model does not need to solve every possible language task; it needs to reliably classify emails and extract fields that follow known patterns.\n\nThis is different from continued pre-training, which teaches a model more about a domain's language distribution but does not necessarily teach the exact desired input-output behavior. It is also different from adding more few-shot prompt examples, which may improve accuracy but increases input tokens on every call. Retrieval augmented generation is valuable when answers depend on changing external content, but it is not the main lever for reducing cost on a stable labeled classification task.\n\nThe team should still measure the tradeoff instead of assuming the smallest model is good enough. Amazon Bedrock supports model customization for selected models and use cases, and Amazon Bedrock model evaluation can compare candidate models on workload-specific prompts and metrics. For more information, see Customize your model to improve its performance for your use case [https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization.html] and Evaluate model performance using Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html].",
    "explanation_zh": "當工作負載範圍狹窄、穩定且擁有經核准的標記範例時，微調較小的受支援 FM 是以廣泛通用能力換取特定任務效率的務實做法。較小的模型無需解決所有語言任務，只需穩定地分類電子郵件並擷取符合已知模式的欄位。\n\n這與持續預訓練（continued pre-training）不同，後者讓模型學習更多領域語言分布，但未必能教會精確的輸入輸出行為；也與增加少樣本提示詞範例不同，後者雖可能提升準確率，但每次呼叫都會增加輸入 token。檢索增強生成（RAG）在答案仰賴變動中的外部內容時非常有價值，但並非降低穩定標記分類任務成本的主要手段。\n\n團隊仍應實際量測權衡結果，而非假設最小模型必然足夠。Amazon Bedrock 支援特定模型與使用案例的模型自訂，並可透過 Amazon Bedrock 模型評估在特定任務提示詞與指標上比較候選模型。詳見自訂模型以提升使用案例效能 [https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization.html] 與使用 Amazon Bedrock 評估模型效能 [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是基礎模型客製化策略（Prompt Engineering、RAG、Continued Pre-training、Fine-tuning）的成本與延遲最佳化選擇。任務特性為「範圍窄且穩定 + 已有核准標記資料 + 大模型太貴太慢」，標準解法是以監督式微調（Fine-tuning）訓練較小的模型來替代大模型。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Continued Pre-training 用於以大量未標記領域文本擴充模型領域知識；不直接最佳化分類/擷取輸出，且續用大模型無法降低推論成本。"
        },
        {
          "letter": "B",
          "purpose": "增加 Few-shot 範例屬於 Prompt Engineering，會拉長每次請求的輸入 token，使本已過高的成本與延遲更惡化。"
        },
        {
          "letter": "C",
          "purpose": "Knowledge Base（RAG）適用於需動態查詢最新外部知識的任務；對此穩定分類任務只會增加檢索延遲與輸入 token 成本。"
        },
        {
          "letter": "D",
          "purpose": "Fine-tuning 較小模型（監督式微調）可將標記資料的任務能力內化至小型模型，在維持準確率的同時大幅降低延遲與 token 費用，最符合需求。"
        }
      ]
    }
  },
  {
    "id": 61,
    "domain": "Domain 4: Operating, Monitoring, and Securing ML and AI Solutions",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A commercial real estate brokerage's AI team runs an AWS Lambda application that calls Amazon Bedrock to draft property listing summaries. During a security review, the team discovers a long-term Amazon Bedrock API key committed to the application repository and copied into multiple deployment environments. The team must reduce credential exposure, support least privilege, and avoid static bearer tokens in production.\n\nWhich solution will meet these requirements?",
    "question_zh": "某商用不動產經紀公司的 AI 團隊執行一個 AWS Lambda 應用程式，呼叫 Amazon Bedrock 來草擬物件刊登摘要。在安全審查期間，團隊發現有一組長期 Amazon Bedrock API 金鑰被提交（committed）到應用程式程式碼儲存庫，並被複製到多個部署環境。團隊必須降低憑證暴露風險、支援最小權限原則（least privilege），並在正式環境中避免使用靜態承載權杖（static bearer tokens）。\n\n哪一種解決方案能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Store the long-term Bedrock API key in AWS Secrets Manager, and let the function retrieve the secret at runtime.",
        "text_zh": "將長期 Bedrock API 金鑰儲存在 AWS Secrets Manager 中，讓函式在執行時期擷取該密鑰。",
        "is_correct": false,
        "feedback": "This solution improves storage of the secret compared with committing the key to source control. However, the production application still depends on a long-term bearer token instead of IAM-based temporary credentials.",
        "feedback_zh": "相較於將金鑰提交至原始碼控制系統，此方案改善了密鑰的儲存方式。然而，正式環境應用程式仍然依賴長期承載權杖，而非基於 IAM 的暫時性憑證。"
      },
      {
        "letter": "B",
        "text": "Assign the Lambda execution role least-privilege Bedrock permissions, and remove API keys from code and configuration.",
        "text_zh": "為 Lambda 執行角色（execution role）指派最小權限的 Bedrock 權限，並從程式碼與組態中移除 API 金鑰。",
        "is_correct": true,
        "feedback": "This solution uses AWS IAM permissions for a production AWS workload instead of a static bearer token. The Lambda execution role supplies temporary credentials to the function, and the permissions can be scoped to only the required Bedrock actions.",
        "feedback_zh": "此方案為 AWS 正式環境工作負載採用 AWS IAM 權限，而非靜態承載權杖。Lambda 執行角色會向函式提供暫時性憑證，且權限可精確限縮至所需的 Bedrock 動作。"
      },
      {
        "letter": "C",
        "text": "Encrypt the long-term Bedrock API key with AWS KMS, and decrypt the key into the function environment.",
        "text_zh": "使用 AWS KMS 加密長期 Bedrock API 金鑰，並在函式環境中解密該金鑰。",
        "is_correct": false,
        "feedback": "AWS KMS can help protect secret material at rest, but the application would still use the same static API key after decryption. This approach does not provide IAM least privilege for the Bedrock calls or remove bearer-token exposure from the runtime.",
        "feedback_zh": "AWS KMS 雖有助於保護靜態密鑰資料，但應用程式解密後仍使用相同的靜態 API 金鑰。此方法並未為 Bedrock 呼叫提供 IAM 最小權限，也未消除執行時期的承載權杖暴露風險。"
      },
      {
        "letter": "D",
        "text": "Generate short-term Bedrock API keys for each release, and publish the newest key through the deployment pipeline.",
        "text_zh": "為每次發佈產生短期 Bedrock API 金鑰，並透過部署管線發佈最新金鑰。",
        "is_correct": false,
        "feedback": "Short-term API keys reduce the lifetime of a credential, but they still introduce bearer tokens into the deployment process. For production AWS workloads, IAM roles and temporary credentials are the safer operational pattern.",
        "feedback_zh": "短期 API 金鑰雖縮短了憑證存活時間，但仍在部署流程中引入承載權杖。對於正式環境的 AWS 工作負載，IAM 角色與暫時性憑證才是更安全的維運模式。"
      }
    ],
    "correct_answers": [
      "B"
    ],
    "explanation": "For a production workload that runs on AWS, the preferred pattern is to use an IAM role attached to the compute service and to grant only the permissions that the workload needs. In Lambda, the execution role is the identity that the function assumes, so the application can call Amazon Bedrock by using AWS SDK credential resolution without storing a Bedrock API key in source code, environment configuration, or a deployment artifact.\n\nAmazon Bedrock API keys are useful for simpler development or experimentation workflows, but they are bearer-token-style credentials. Moving such a key to Secrets Manager or encrypting it with AWS KMS can reduce accidental exposure, but those controls do not change the fact that the application still depends on a static secret for production authorization.\n\nThe security tradeoff is about more than where the secret is stored. IAM roles provide temporary credentials, integrate with IAM policy evaluation for least privilege, and avoid distributing a reusable token across environments. AWS also recommends protecting credentials and using IAM controls for Bedrock workloads, as described in Data protection in Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html].",
    "explanation_zh": "對於在 AWS 上執行的正式環境工作負載，首選安全模式是將 IAM 角色附加至運算服務，並僅授予工作負載所需的權限。在 Lambda 中，執行角色（execution role）即是函式所扮演的身分，因此應用程式可直接透過 AWS SDK 的憑證解析機制呼叫 Amazon Bedrock，無需在原始碼、環境組態或部署成品中儲存 Bedrock API 金鑰。\n\nAmazon Bedrock API 金鑰適用於較簡單的開發或實驗流程，但本質上屬於承載權杖（bearer-token）類型的憑證。將這類金鑰移至 Secrets Manager 或以 AWS KMS 加密雖可減少意外洩露，但並未改變應用程式在正式環境授權上仍依賴靜態密鑰的事實。\n\n資安權衡不僅止於密鑰存放位置。IAM 角色提供自動輪換的暫時性憑證、整合 IAM 政策評估以落實最小權限，並避免跨環境散佈可重複使用的權杖。AWS 亦建議為 Bedrock 工作負載保護憑證並使用 IAM 控制，詳見 Amazon Bedrock 資料保護 [https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是 AWS 正式環境工作負載的身分驗證最佳實務：使用 IAM Role 搭配暫時性憑證，取代靜態或承載權杖式 API Key。Lambda 呼叫 Amazon Bedrock 時，應透過 Lambda Execution Role 授予最小權限，徹底移除 API Key。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "AWS Secrets Manager 用於安全儲存與輪換第三方或無法避免的密鑰；但對 AWS 原生服務間呼叫而言，仍保留了題目明確禁止的「靜態承載權杖」。"
        },
        {
          "letter": "B",
          "purpose": "Lambda Execution Role（IAM Role）自動提供短期暫時憑證，並能以細粒度 IAM Policy 控管 Bedrock 動作與模型資源，完全消除靜態權杖，為正確解答。"
        },
        {
          "letter": "C",
          "purpose": "AWS KMS 加密環境變數僅保護靜態儲存，執行時期解密後依然在使用長期靜態 API Key，未落實 IAM 最小權限。"
        },
        {
          "letter": "D",
          "purpose": "短期 API Key 雖縮短生命週期，但仍屬於需透過管線分發的承載權杖，安全性與維運性均不如 IAM Role。"
        }
      ]
    }
  },
  {
    "id": 62,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "An online gaming studio's telemetry team runs a self-managed Apache Kafka cluster on Amazon EC2 to collect player action events for ML pipelines. Existing producers and consumers use Kafka-compatible topic-based broker client libraries. The team wants to reduce cluster administration, keep the client applications largely unchanged, and run the ingestion layer inside the team's VPC across multiple Availability Zones.\n\nWhich solution will meet these requirements?",
    "question_zh": "某線上遊戲工作室的遙測團隊在 Amazon EC2 上執行自管的 Apache Kafka 叢集，以收集玩家行為事件供 ML 管線使用。現有的生產者（producers）與消費者（consumers）皆使用與 Kafka 相容的主題式代理（topic-based broker）用戶端函式庫。該團隊希望減少叢集管理負擔、盡量不更動現有用戶端應用程式，並在團隊的 VPC 內跨多個可用區域（Availability Zones）執行資料擷取層。\n\n哪一種解決方案能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Create an Amazon Kinesis Data Streams stream, and rewrite the applications to use Kinesis producer and consumer APIs.",
        "text_zh": "建立 Amazon Kinesis Data Streams 串流，並改寫應用程式以使用 Kinesis 生產者與消費者 API。",
        "is_correct": false,
        "feedback": "Kinesis Data Streams is appropriate for real-time streaming ingestion and custom consumers. However, this approach requires changing applications to use Kinesis APIs, which does not preserve the existing broker client integration requirement.",
        "feedback_zh": "Kinesis Data Streams 適用於即時串流擷取與自訂消費者。然而，此方法需要修改應用程式以改用 Kinesis API，無法滿足保留現有代理用戶端整合的需求。"
      },
      {
        "letter": "B",
        "text": "Migrate the broker cluster to Amazon MSK, and connect the existing producers and consumers to the managed cluster.",
        "text_zh": "將代理叢集遷移至 Amazon MSK，並將現有的生產者與消費者連線至該受管叢集。",
        "is_correct": true,
        "feedback": "Amazon MSK provides a managed Apache Kafka environment, so applications that already use Kafka-compatible producer and consumer libraries can keep the same general integration model. MSK also runs in a VPC and can be deployed across multiple Availability Zones to reduce the operational burden of managing broker nodes.",
        "feedback_zh": "Amazon MSK 提供受管的 Apache Kafka 環境，因此已使用 Kafka 相容生產者與消費者函式庫的應用程式可維持大致相同的整合模式。MSK 亦可在 VPC 內跨多個可用區域部署，大幅減輕管理代理節點的維運負擔。"
      },
      {
        "letter": "C",
        "text": "Create an Amazon Data Firehose stream, and deliver the events directly to Amazon S3 or Amazon OpenSearch Service.",
        "text_zh": "建立 Amazon Data Firehose 串流，並將事件直接傳遞至 Amazon S3 或 Amazon OpenSearch Service。",
        "is_correct": false,
        "feedback": "Amazon Data Firehose is useful for fully managed delivery to destinations such as Amazon S3, Redshift, OpenSearch, or HTTP endpoints. It is not a managed event broker for existing topic-based producers and consumers, and it does not provide the same consumer application model.",
        "feedback_zh": "Amazon Data Firehose 適用於全受管地將資料傳遞至 Amazon S3、Redshift、OpenSearch 或 HTTP 端點等目的地。它並非面向現有主題式生產者與消費者的受管事件代理，也不提供相同的消費者應用程式模型。"
      },
      {
        "letter": "D",
        "text": "Deploy an Amazon Managed Service for Apache Flink application, and connect the applications to the Flink job.",
        "text_zh": "部署 Amazon Managed Service for Apache Flink 應用程式，並將現有應用程式連線至 Flink 作業。",
        "is_correct": false,
        "feedback": "Managed Service for Apache Flink is used to process and analyze streaming data from sources such as Kinesis data streams or Kafka topics. It is not a replacement for the ingestion broker itself, so it does not satisfy the need to preserve broker client applications.",
        "feedback_zh": "Managed Service for Apache Flink 用於處理與分析來自 Kinesis 資料串流或 Kafka 主題等來源的串流資料。它不能取代擷取代理本身，因此無法滿足保留代理用戶端應用程式的需求。"
      }
    ],
    "correct_answers": [
      "B"
    ],
    "explanation": "Amazon MSK is the best fit when a team already has applications built around Apache Kafka-style topics, producers, and consumers but wants AWS to manage the broker infrastructure. The service is intended for creating, managing, and using managed Kafka clusters on AWS, which reduces operational work compared with running broker nodes on EC2. See the official What is Amazon MSK? [https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html] documentation.\n\nKinesis Data Streams is also a real-time streaming service, but choosing it would usually require changing producer and consumer code to use Kinesis APIs and the Kinesis consumer model. Amazon Data Firehose is more delivery-oriented: it buffers and delivers streaming data to destinations such as S3 or OpenSearch, with optional transformation, but it is not a replayable topic broker for existing consumer applications. Managed Service for Apache Flink is a stream processing service that reads from streaming sources and writes processed results, so it complements an ingestion layer rather than replacing a managed broker. For related service roles, see What is Amazon Kinesis Data Streams? [https://docs.aws.amazon.com/streams/latest/dev/introduction.html], Amazon Data Firehose documentation [https://docs.aws.amazon.com/firehose/latest/dev/], and Sources for Managed Service for Apache Flink [https://docs.aws.amazon.com/managed-flink/latest/java/how-sources.html].",
    "explanation_zh": "當團隊已擁有圍繞 Apache Kafka 主題、生產者與消費者建置的應用程式，但希望由 AWS 管理代理基礎設施時，Amazon MSK 是最佳選擇。該服務專為在 AWS 上建立、管理與使用受管 Kafka 叢集而設計，相較於在 EC2 上自行維運代理節點可大幅減少維運作業。詳見官方文件 什麼是 Amazon MSK？ [https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html]。\n\nKinesis Data Streams 同樣屬於即時串流服務，但採用它通常需要改寫生產者與消費者程式碼以使用 Kinesis API 與消費模型。Amazon Data Firehose 則偏向資料傳遞導向：它會緩衝串流資料並傳送至 S3 或 OpenSearch 等目的地（可選配轉換），但並非可供現有消費者應用程式重播的主題代理。Managed Service for Apache Flink 是串流處理服務，負責讀取串流來源並輸出處理結果，因此是擷取層的互補元件，而非受管代理的替代品。相關服務定位請參閱 什麼是 Amazon Kinesis Data Streams？ [https://docs.aws.amazon.com/streams/latest/dev/introduction.html]、Amazon Data Firehose 文件 [https://docs.aws.amazon.com/firehose/latest/dev/] 以及 Managed Service for Apache Flink 的資料來源 [https://docs.aws.amazon.com/managed-flink/latest/java/how-sources.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是 AWS 串流資料服務的選型比較（Amazon MSK vs. Kinesis Data Streams vs. Data Firehose vs. Managed Flink）。關鍵條件為：原本使用自管 Apache Kafka、希望「減少叢集管理」且「盡量不修改 Kafka 用戶端程式碼」、需在 VPC 多 AZ 運行，直接對應 Amazon MSK。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Amazon Kinesis Data Streams 是 AWS 原生即時串流服務；但需重寫既有的 Kafka Producer/Consumer 程式碼以適配 Kinesis API，不符合「盡量不更動用戶端」的需求。"
        },
        {
          "letter": "B",
          "purpose": "Amazon MSK（Managed Streaming for Apache Kafka）提供全受管 Kafka 叢集，完全相容 Kafka 用戶端函式庫並原生支援 VPC 與多 AZ 部署，為最佳解。"
        },
        {
          "letter": "C",
          "purpose": "Amazon Data Firehose 專注於近即時將串流資料緩衝並寫入 S3、Redshift、OpenSearch 等目的地；不是事件代理（broker），無法讓現有 Kafka 消費者訂閱主題。"
        },
        {
          "letter": "D",
          "purpose": "Amazon Managed Service for Apache Flink 是串流運算與分析引擎，用於消費並轉換串流資料；無法取代 Kafka 作為事件代理層。"
        }
      ]
    }
  },
  {
    "id": 63,
    "domain": "Domain 1: Data Preparation for ML and AI",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A municipal emergency response analytics team is preparing thousands of free-text incident notes for a traditional text classification model. The notes are stored in Amazon S3 and contain inconsistent casing, punctuation artifacts, and agency-specific radio call signs. The team wants a repeatable preprocessing workflow that converts the notes into numeric features for training and supports a small custom rule for splitting call signs. The team wants to avoid maintaining a custom Spark application.\n\nWhich solution will meet these requirements?",
    "question_zh": "某市政府緊急應變分析團隊正在為傳統文字分類模型準備數千筆自由文字事件筆記。這些筆記儲存於 Amazon S3，包含不一致的大小寫、標點符號雜訊以及機構專屬的無線電呼號（radio call signs）。團隊希望建立一個可重複執行的前處理工作流程，將筆記轉換為訓練用的數值特徵，並支援一條用於拆分呼號的小型自訂規則。團隊希望避免維護自訂的 Spark 應用程式。\n\n哪一種解決方案能滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Use Amazon Athena with the AWS Glue Data Catalog, and create SQL views that expose cleaned note columns for training.",
        "text_zh": "使用 Amazon Athena 搭配 AWS Glue Data Catalog，建立 SQL 檢視（views）以提供清理後的筆記欄位供訓練使用。",
        "is_correct": false,
        "feedback": "Athena and the AWS Glue Data Catalog are useful for querying data in Amazon S3 and managing table metadata. This approach does not provide a managed workflow for tokenization, text featurization, or custom call-sign splitting for model training.",
        "feedback_zh": "Athena 與 AWS Glue Data Catalog 適用於查詢 Amazon S3 中的資料及管理資料表中繼資料，但此方法並未提供用於模型訓練的分詞（tokenization）、文字特徵化或自訂呼號拆分的受管工作流程。"
      },
      {
        "letter": "B",
        "text": "Use Amazon QuickSight data preparation, and change field names, calculated fields, and data types before training.",
        "text_zh": "使用 Amazon QuickSight 資料準備功能，在訓練前變更欄位名稱、計算欄位與資料類型。",
        "is_correct": false,
        "feedback": "Amazon QuickSight data preparation is useful for preparing datasets for analysis and visualization tasks. It is not the right tool for creating a repeatable ML text preprocessing pipeline with tokenization, numeric text features, and custom token-splitting logic.",
        "feedback_zh": "Amazon QuickSight 資料準備功能適用於分析與視覺化任務的資料準備，並非用於建立包含分詞、數值文字特徵與自訂詞元拆分邏輯之可重複 ML 文字前處理管線的合適工具。"
      },
      {
        "letter": "C",
        "text": "Use AWS Glue Studio to create a Spark ETL job, and hand-code tokenization, lowercasing, and vectorization in the job.",
        "text_zh": "使用 AWS Glue Studio 建立 Spark ETL 作業，並在作業中手動撰寫分詞、轉小寫與向量化（vectorization）程式碼。",
        "is_correct": false,
        "feedback": "AWS Glue Studio can create managed ETL workflows, and Spark can implement text preprocessing logic. However, this approach requires the team to maintain the tokenization and vectorization code in a Spark job, which conflicts with the requirement to avoid maintaining a custom Spark application.",
        "feedback_zh": "AWS Glue Studio 雖可建立受管 ETL 工作流程且 Spark 能實作文字前處理邏輯，但此方法要求團隊在 Spark 作業中自行維護分詞與向量化程式碼，與「避免維護自訂 Spark 應用程式」的需求相衝突。"
      },
      {
        "letter": "D",
        "text": "Use SageMaker Data Wrangler to lowercase and featurize text, and add a custom Python transform to split call signs.",
        "text_zh": "使用 SageMaker Data Wrangler 將文字轉小寫並進行特徵化，再加入自訂 Python 轉換（custom Python transform）以拆分呼號。",
        "is_correct": true,
        "feedback": "This option provides managed data preparation features for text featurization and supports custom transformations for rules that are specific to the team's domain. Lowercasing and text featurization address the inconsistent text representation, while the custom transform handles the radio call-sign pattern without requiring the team to maintain a full Spark application.",
        "feedback_zh": "此選項提供用於文字特徵化的受管資料準備功能，並支援針對團隊領域規則的自訂轉換。轉小寫與文字特徵化可處理不一致的文字表示，而自訂轉換則能處理無線電呼號模式，且無需團隊維護完整的 Spark 應用程式。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "Advanced text preprocessing usually has two related goals: make the raw text more consistent, and convert the text into a representation that a model can use. Normalization, such as lowercasing and handling unwanted characters, reduces unnecessary variation. Tokenization and featurization then turn text into model-ready features, such as token-based or vectorized representations.\n\nAmazon SageMaker Data Wrangler is a good fit when an ML engineer needs managed data preparation with text transformations and a limited amount of custom logic. The reference workflow here needs built-in text featurization plus a domain-specific rule for call signs, not a fully hand-built distributed text processing application. The Data Wrangler transform documentation describes text featurization and custom transforms: SageMaker Data Wrangler transforms [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html].\n\nAWS Glue and Athena are common parts of data lake preparation, but they solve different problems. Glue crawlers and the Data Catalog help discover schemas and expose S3 data to query engines, while Athena helps query that data. They do not, by themselves, provide the ML-oriented text featurization workflow described in the scenario.\n\nQuickSight data preparation is aimed at dashboard and analysis preparation, such as calculated fields or data type changes. It is not intended to be the main tool for producing tokenized and vectorized training features. For ML text preprocessing, choose a tool that directly supports text featurization and custom transformation steps.",
    "explanation_zh": "進階文字前處理通常有兩個相關目標：讓原始文字更具一致性，以及將文字轉換為模型可使用的數值表示。正規化（例如轉小寫與處理不需要的字元）可減少無謂變異；接著透過分詞（tokenization）與特徵化（featurization）將文字轉為可供模型訓練的特徵（例如詞元或向量表示）。\n\n當 ML 工程師需要具備文字轉換與少量自訂邏輯的受管資料準備工具時，Amazon SageMaker Data Wrangler 是非常合適的選擇。本情境的參考工作流程需要內建的文字特徵化加上一條針對呼號的領域規則，而非從頭手寫分散式文字處理應用程式。Data Wrangler 轉換文件詳細說明了文字特徵化與自訂轉換功能：SageMaker Data Wrangler 轉換 [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html]。\n\nAWS Glue 與 Athena 雖然常見於資料湖準備，但解決的是不同問題：Glue 爬蟲與 Data Catalog 協助探索結構描述並將 S3 資料提供給查詢引擎，Athena 則用於查詢資料，兩者本身並未提供本情境所需的 ML 文字特徵化工作流程。\n\nQuickSight 資料準備是針對儀表板與商業分析（如計算欄位或型別轉換）設計，不適合用來產出分詞與向量化的訓練特徵。針對 ML 文字前處理，應選擇直接支援文字特徵化與自訂轉換步驟的工具。",
    "ai_summary": {
      "key_points": "本題核心考點是 ML 文字前處理與特徵工程工具的選擇。需求包括：從 S3 讀取文字、標準化（轉小寫）、轉換為數值特徵（文字特徵化/向量化）、加入少量自訂規則，且「避免維護自訂 Spark 應用程式」，完全符合 Amazon SageMaker Data Wrangler 的內建文字轉換加上 Custom Python Transform。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Amazon Athena 與 Glue Data Catalog 用於對 S3 資料湖執行無伺服器 SQL 查詢與中繼資料管理；不具備 ML 文字分詞與向量化特徵工程能力。"
        },
        {
          "letter": "B",
          "purpose": "Amazon QuickSight 是商業智慧（BI）視覺化服務，其資料準備僅針對儀表板欄位清理與計算，不適用於 ML 文字向量化管線。"
        },
        {
          "letter": "C",
          "purpose": "AWS Glue Studio（Spark ETL）適合大規模資料轉換，但手寫分詞與向量化程式碼會讓團隊負擔自訂 Spark 應用程式的維護成本，違反題目限制。"
        },
        {
          "letter": "D",
          "purpose": "SageMaker Data Wrangler 專為 ML 特徵工程打造，內建大小寫正規化、TF-IDF/詞向量等文字特徵化功能，並支援輕量 Custom Python Transform，無需維護 Spark 應用，為正確解。"
        }
      ]
    }
  },
  {
    "id": 64,
    "domain": "Domain 2: ML Model and Foundation Model (FM) Development",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A precision agriculture equipment maker's ML team trains an object detection model that depends on a proprietary camera decoding library and a custom CUDA extension. The same runtime must be used for both training and online inference in Amazon SageMaker AI. Managed framework containers and SageMaker AI built-in algorithms do not include the required runtime components. The team wants to keep using SageMaker managed jobs and endpoints.\n\nWhich solution will meet these requirements with the LEAST operational overhead?",
    "question_zh": "某精準農業設備製造商的 ML 團隊訓練一個物件偵測模型，該模型仰賴專屬的相機解碼函式庫（proprietary camera decoding library）與自訂 CUDA 擴充套件（custom CUDA extension）。在 Amazon SageMaker AI 中進行訓練與線上推論時，必須使用相同的執行時期環境（runtime）。受管框架容器（managed framework containers）與 SageMaker AI 內建演算法均未包含所需的執行時期元件。團隊希望繼續使用 SageMaker 受管作業與端點。\n\n哪一種解決方案能以「最少的維運負擔」滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Build a Docker image that includes the runtime components, and use the image for SageMaker AI training and hosting.",
        "text_zh": "建置包含所需執行時期元件的 Docker 映像檔，並將該映像檔用於 SageMaker AI 訓練與託管。",
        "is_correct": true,
        "feedback": "This approach keeps the team on SageMaker managed training and hosting while allowing the required libraries and custom CUDA extension to be packaged with the model code. A custom image is appropriate when built-in algorithms or managed framework containers do not provide the runtime components that the workload needs.",
        "feedback_zh": "此方法讓團隊能繼續使用 SageMaker 受管訓練與託管，同時將必要的函式庫與自訂 CUDA 擴充套件與模型程式碼一同打包。當內建演算法或受管框架容器未提供工作負載所需的執行時期元件時，自訂映像檔是最合適的選擇。"
      },
      {
        "letter": "B",
        "text": "Use a SageMaker AI managed framework container, and install the decoding library from the training and inference scripts.",
        "text_zh": "使用 SageMaker AI 受管框架容器，並從訓練與推論指令碼中安裝該解碼函式庫。",
        "is_correct": false,
        "feedback": "Managed framework containers are useful when the workload fits a supported framework and standard dependency pattern. In this scenario, the team needs a consistent runtime with proprietary and custom native components for both training and hosting, so relying on ad hoc script installation is not the best fit.",
        "feedback_zh": "受管框架容器適合符合支援框架與標準相依性模式的工作負載。在此情境中，團隊需要在訓練與託管階段擁有一致的執行時期環境（含專屬與自訂原生元件），因此仰賴臨時性的指令碼安裝並非最佳方案。"
      },
      {
        "letter": "C",
        "text": "Use a SageMaker AI built-in algorithm container, and upload the proprietary library with the training dataset.",
        "text_zh": "使用 SageMaker AI 內建演算法容器，並將專屬函式庫連同訓練資料集一起上傳。",
        "is_correct": false,
        "feedback": "Built-in algorithm containers are designed for supported algorithm workflows, not for arbitrary runtime customization through the training data channel. Uploading a library with the dataset does not make the built-in algorithm container use a proprietary decoder or custom CUDA extension for training and inference.",
        "feedback_zh": "內建演算法容器是為受支援的演算法工作流程而設計，並非用來透過訓練資料通道進行任意執行時期自訂。將函式庫與資料集一起上傳並不會讓內建演算法容器在訓練與推論時使用專屬解碼器或自訂 CUDA 擴充套件。"
      },
      {
        "letter": "D",
        "text": "Run training on an Amazon EMR transient cluster, and invoke the model from a notebook instance for online inference.",
        "text_zh": "在 Amazon EMR 暫時性叢集上執行訓練，並從筆記本執行個體（notebook instance）呼叫模型進行線上推論。",
        "is_correct": false,
        "feedback": "Amazon EMR can run distributed data processing jobs, but this option moves away from SageMaker managed training and managed endpoints. A notebook instance is not an appropriate online inference serving layer for production requests.",
        "feedback_zh": "Amazon EMR 可執行分散式資料處理作業，但此選項脫離了 SageMaker 受管訓練與受管端點。此外，筆記本執行個體並非適用於正式環境請求的線上推論服務層。"
      }
    ],
    "correct_answers": [
      "A"
    ],
    "explanation": "SageMaker AI gives ML engineers several levels of abstraction for training and deployment. Use built-in algorithms when the algorithm and data format match the workload, use managed framework containers when standard libraries such as PyTorch, TensorFlow, or Scikit-learn are sufficient, and use a custom Docker image when the runtime itself must be controlled.\n\nIn this scenario, the important constraint is not simply that the team has model code. The model depends on native runtime components that are absent from both managed framework images and built-in algorithm containers, and the same runtime is needed at inference time. Packaging those components in a Docker image lets SageMaker still manage jobs and endpoints while the team controls the execution environment.\n\nUploading libraries as data is a poor fit because training data channels are not a mechanism for changing how a built-in algorithm container executes. Installing complex native dependencies from scripts can be fragile and does not provide the clean, repeatable runtime boundary that a container image provides. Running training on EMR or serving from a notebook is also an anti-pattern for this requirement because it avoids the SageMaker managed endpoint model rather than using the right SageMaker deployment abstraction.\n\nFor more information, see the SageMaker AI guidance on choosing between built-in algorithms, framework implementations, and custom Docker images [https://docs.aws.amazon.com/sagemaker/latest/dg/algorithms-choose.html] and the documentation for pre-built containers for algorithms and frameworks [https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers-prebuilt.html].",
    "explanation_zh": "SageMaker AI 為 ML 工程師提供多層次的訓練與部署抽象：當演算法與資料格式符合工作負載時使用內建演算法；當 PyTorch、TensorFlow 或 Scikit-learn 等標準函式庫已足夠時使用受管框架容器；當必須控制執行時期本身時，則使用自訂 Docker 映像檔（Bring Your Own Container, BYOC）。\n\n本情境的關鍵限制不僅在於團隊有自訂模型程式碼，而是模型仰賴受管框架映像檔與內建演算法容器皆缺乏的原生（native）執行時期元件，且推論時需要相同的執行時期。將這些元件打包進 Docker 映像檔，可讓 SageMaker 繼續管理訓練作業與推論端點，同時由團隊掌控執行環境。\n\n將函式庫當作資料上傳並不恰當，因為訓練資料通道無法改變內建演算法容器的執行方式；從指令碼安裝複雜的原生相依套件（如 CUDA 擴充）既脆弱又難以重現，缺乏容器映像檔提供的乾淨一致邊界；而在 EMR 訓練或從筆記本提供線上推論更是反模式，違反了繼續使用 SageMaker 受管作業與端點的需求。\n\n更多資訊請參閱 SageMaker AI 在內建演算法、框架實作與自訂 Docker 映像檔間的選擇指南 [https://docs.aws.amazon.com/sagemaker/latest/dg/algorithms-choose.html] 以及演算法與框架的預建容器文件 [https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers-prebuilt.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是 Amazon SageMaker AI 容器抽象層級的選擇（Built-in Algorithms vs. Managed Framework Containers vs. Custom Docker Image / BYOC）。當模型需要專屬原生函式庫與自訂 CUDA 擴充，且訓練與推論必須維持完全一致的執行環境並沿用 SageMaker 受管服務時，應建置自訂 Docker 映像檔（BYOC）。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "自訂 Docker 映像檔（BYOC）可將專屬解碼函式庫與自訂 CUDA 擴充完整封裝，確保訓練與推論環境一致，同時繼續享有 SageMaker 受管訓練作業與端點，為正確解答。"
        },
        {
          "letter": "B",
          "purpose": "在受管框架容器的執行時期指令碼中臨時安裝專屬原生函式庫與 CUDA 擴充，既不穩定、啟動慢，也難以確保訓練與線上推論的一致性。"
        },
        {
          "letter": "C",
          "purpose": "SageMaker 內建演算法容器屬於封閉環境，僅接受標準資料格式；透過訓練資料通道上傳函式庫無法改變其底層執行時期。"
        },
        {
          "letter": "D",
          "purpose": "Amazon EMR 用於大數據分散式處理，Notebook Instance 用於互動式開發探索；兩者皆放棄了 SageMaker 受管作業與端點，且筆記本嚴禁作為正式線上推論層。"
        }
      ]
    }
  },
  {
    "id": 65,
    "domain": "Domain 3: Deployment and Orchestration of ML and AI Workflows",
    "type": "multiple-choice",
    "select_count": 1,
    "question": "A regional public transit agency's analytics team is deploying an Amazon Bedrock AgentCore assistant for operations planners. Planners will ask the assistant to analyze small CSV excerpts pasted into a chat session, calculate summary values, and return simple charts. The team does not want to build or operate a Lambda function or REST API for these ad hoc analysis tasks. The assistant should still use normal agent instructions to decide when the analysis capability is needed.\n\nWhich solution will meet these requirements with the LEAST operational overhead?",
    "question_zh": "某區域大眾運輸機構的分析團隊正在為營運規劃人員部署一個 Amazon Bedrock AgentCore 助理。規劃人員會要求助理分析貼在聊天工作階段中的小型 CSV 摘錄、計算摘要數值並回傳簡易圖表。該團隊不希望為了這些臨時分析（ad hoc analysis）任務而建置或維運 Lambda 函式或 REST API。助理仍應使用一般的代理程式指令（agent instructions）來決定何時需要動用分析能力。\n\n哪一種解決方案能以「最少的維運負擔」滿足這些需求？",
    "options": [
      {
        "letter": "A",
        "text": "Create a Bedrock knowledge base from the CSV excerpts, and instruct the agent to use semantic search.",
        "text_zh": "從 CSV 摘錄建立 Bedrock 知識庫，並指示代理程式使用語意搜尋。",
        "is_correct": false,
        "feedback": "A knowledge base is useful for retrieval-augmented generation over indexed content. It is not the right mechanism for executing calculations or producing charts from newly pasted tabular data.",
        "feedback_zh": "知識庫適用於對已建立索引的內容進行檢索增強生成（RAG），並非用來對即時貼上的表格資料執行數值計算或產製圖表的正確機制。"
      },
      {
        "letter": "B",
        "text": "Store a reusable Bedrock prompt template, and pass the CSV excerpt through prompt variables.",
        "text_zh": "儲存可重複使用的 Bedrock 提示詞範本（prompt template），並透過提示詞變數傳遞 CSV 摘錄。",
        "is_correct": false,
        "feedback": "Prompt templates help standardize instructions and reuse prompts across applications. They do not provide an execution environment for reliable calculations or chart creation, so they are insufficient for the analysis task.",
        "feedback_zh": "提示詞範本有助於標準化指令並在應用程式間重複使用提示詞，但並未提供可靠的數值計算或圖表繪製執行環境，因此不足以完成分析任務。"
      },
      {
        "letter": "C",
        "text": "Configure an AgentCore Gateway Lambda target, and define parameters for each requested statistic and chart.",
        "text_zh": "設定 AgentCore Gateway Lambda 目標，並為每個請求的統計值與圖表定義參數。",
        "is_correct": false,
        "feedback": "AgentCore Gateway can expose Lambda-backed tools to agents, but this approach requires the team to build and maintain the function logic. That additional backend work does not satisfy the requirement for the least operational overhead for ad hoc analysis.",
        "feedback_zh": "AgentCore Gateway 雖可向代理程式公開由 Lambda 支援的工具，但此方法要求團隊自行建置與維護函式邏輯。這些額外的後端作業不符合臨時分析任務需最少維運負擔的要求。"
      },
      {
        "letter": "D",
        "text": "Enable the AgentCore built-in Code Interpreter tool, and add instructions that tell the agent when to use it.",
        "text_zh": "啟用 AgentCore 內建的 Code Interpreter 工具，並加入指示說明代理程式何時應使用該工具。",
        "is_correct": true,
        "feedback": "This approach gives the agent a managed analysis capability for calculations and chart generation without requiring a separately maintained tool backend. Agent instructions can describe when the agent should use the tool, which lets the model decide whether the user request needs computation.",
        "feedback_zh": "此方法為代理程式提供受管的分析能力以執行計算與產生圖表，無需另外維護工具後端。透過代理程式指令說明使用時機，即可讓模型自行判斷使用者請求是否需要進行運算。"
      }
    ],
    "correct_answers": [
      "D"
    ],
    "explanation": "Agent-based applications combine instructions with tools that the model can choose when a user request requires an external capability. For ad hoc numerical analysis and chart creation, the built-in Code Interpreter capability is a better fit than creating a custom Lambda function or REST API, because the managed tool handles the computation pattern without a separate integration layer.\n\nAgentCore Gateway is useful when an agent needs to access existing tools or resources through protocols such as MCP, especially for Lambda functions or REST APIs that already implement business actions. In this scenario, however, there is no existing operational API to call, and building one solely for pasted CSV analysis would add avoidable maintenance. Knowledge bases address retrieval use cases, and prompt templates address prompt reuse and versioning, but neither supplies a tool execution capability for calculations and charts.\n\nFor related service behavior, see the Amazon Bedrock AgentCore Runtime overview [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html] and the AgentCore Gateway creation documentation [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-create.html].",
    "explanation_zh": "代理程式應用程式結合了指令與工具，讓模型在使用者請求需要外部能力時能自主選擇工具。針對臨時數值分析與圖表製作，內建的 Code Interpreter 能力比建立自訂 Lambda 函式或 REST API 更為合適，因為這個受管工具能直接處理運算模式，無需額外的整合層。\n\nAgentCore Gateway 適用於代理程式需要透過 MCP 等協定存取既有工具或資源的情境，特別是已實作業務動作的 Lambda 函式或 REST API。然而在本情境中，並沒有既有的營運 API 可供呼叫，僅為了處理貼上的 CSV 分析而從頭建立 API 只會增加不必要的維護工作。知識庫解決的是檢索需求，提示詞範本解決的是提示詞重用與版本控管，兩者皆未提供計算與繪圖的工具執行環境。\n\n相關服務行為請參閱 Amazon Bedrock AgentCore Runtime 概觀 [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html] 與 AgentCore Gateway 建立文件 [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-create.html]。",
    "ai_summary": {
      "key_points": "本題核心考點是 Amazon Bedrock AgentCore 內建工具與自訂工具的選型。情境要求對聊天中貼上的 CSV 執行臨時數值計算與產製圖表，且明確要求「不建置或維運 Lambda/REST API」，直接對應啟用 AgentCore 內建的 Code Interpreter 工具。",
      "options_purpose": [
        {
          "letter": "A",
          "purpose": "Bedrock Knowledge Base 用於靜態文件的語意檢索（RAG）；無法對對話中即時貼上的 CSV 執行精確數值運算或繪製圖表。"
        },
        {
          "letter": "B",
          "purpose": "Bedrock Prompt Management / 提示詞範本用於管理與重複使用 Prompt 變數；本身沒有程式碼執行沙盒，無法可靠計算統計值或繪圖。"
        },
        {
          "letter": "C",
          "purpose": "AgentCore Gateway Lambda Target 用於將既有的自訂 Lambda 業務邏輯封裝為代理程式工具；但需自行開發與維運後端，違反題目「不建置 Lambda」與最少維運負擔的要求。"
        },
        {
          "letter": "D",
          "purpose": "AgentCore 內建 Code Interpreter 提供全受管的程式碼執行沙盒，專精於 CSV 資料分析、數學運算與圖表生成，且無需自建後端，最符合題目需求。"
        }
      ]
    }
  }
];
