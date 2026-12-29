# AWS Certified Machine Learning Engineer Associate (MLA-C02) — Practice Exam 2 中文解析與 AI 簡述

> 本文件收錄 **Practice Exam 2 (65 題)** 之完整繁體中文翻譯、正確答案、官方解析翻譯，以及每題專屬的 **AI 簡述（題目重點與各選項用途）**。

## 領域分布總覽

| 領域 (Content Domain) | 題數 |
| --- | ---: |
| Domain 1: Data Preparation for ML and AI | 18 |
| Domain 2: ML Model and Foundation Model (FM) Development | 16 |
| Domain 3: Deployment and Orchestration of ML and AI Workflows | 16 |
| Domain 4: Operating, Monitoring, and Securing ML and AI Solutions | 15 |
| **總計** | **65** |

---

## 第 1 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家線上教育平台的 AI 工程團隊正在為家教助理更新 Amazon Bedrock 提示詞範本（prompt templates）。該團隊使用 CI/CD 管線來升級提示詞版本。由於每次執行的生成答案常有所差異，要求字面完全一致的測試會造成誤報失敗。該團隊必須在部署前捕捉提示詞退化（prompt regressions），且避免使用調校期間用過的提示詞進行評估。

該團隊應該實作哪種測試方法？

<details>
<summary>查看英文原題</summary>

An online education provider's AI engineering team updates Amazon Bedrock prompt templates for a tutoring assistant. The team uses a CI/CD pipeline to promote prompt versions. Generated answers often vary between runs, so tests that require identical wording create false failures. The team must catch prompt regressions before deployment and avoid evaluating on prompts used during tuning.

Which testing approach should the team implement?

</details>

### 選項
- **A.** 在提示詞版本上線至生產環境後執行 Bedrock Evaluations。只有在客戶回饋顯示明確的回應品質退化時才進行復原（roll back）。
- **B.** 在調校提示詞資料集上執行 CI/CD 測試，將每個回應與精確的預期字串進行比對。只有當所有生成文字完全相符時才升級版本。
- **C.** 在 CI/CD 中針對代表性提示詞執行 CountTokens。只有當預估的輸入與輸出 token 用量維持在核准預算內時才升級版本。
- **D.** 在 CI/CD 中使用獨立的提示詞資料集（包含一般案例、邊界案例與關鍵業務案例）執行 Amazon Bedrock Evaluations。只有當品質門檻通過時才升級版本。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

提示詞與生成式 AI 的回歸測試（regression testing）需要不同於傳統決定性單元測試的思維模型。基礎模型的輸出具有變異性，因此有效的測試框架會根據品質準則、預定義指標、人工評審或 LLM-as-a-judge 來評分，而非要求每次生成的回應都與儲存的字串完全相符。

實務上的 CI/CD 模式是維護一份固定的評估提示詞資料集，涵蓋常見案例、邊界案例與重要業務情境。用來決定是否升級版本的資料集應與調校或最佳化提示詞時所用的範例分開，因為在相同範例上評估可能會掩蓋退化問題。Amazon Bedrock Evaluations 支援依據提示詞資料集評估模型或應用程式行為，而 Amazon Bedrock Prompt Management 則支援可重複使用且具版本控制的提示詞，非常適合整合進此類升級工作流程。更多資訊請參閱 Amazon Bedrock model evaluation [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html]、Prompt datasets for model evaluation [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-prompt-datasets.html] 以及 Prompt management in Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html]。

**各選項官方回饋（中文）**：
- **A.** 生產環境的回饋雖然有參考價值，但此方法無法在部署前捕捉退化。題目要求利用 CI/CD 流程在影響客戶之前阻擋品質不佳的提示詞版本。
- **B.** 對於基礎模型（foundation model）的輸出而言，精確字串比對過於脆弱，因為有效的回應在每次執行間可能不同。重複使用調校資料集也會削弱評估的客觀性，因為提示詞修改可能已針對這些範例過度最佳化。
- **C.** 計算 token 數量有助於估算成本，但無法衡量回應品質或是否偏離預期行為。一個提示詞可能成本低廉，卻仍產生不準確、不安全或不完整的家教回應。
- **D.** 此方法依據品質準則評估提示詞表現，而非要求精確文字比對。將評估資料集與調校提示詞分開可降低資料洩漏（leakage），並在升級前為團隊提供更可靠的退化偵測訊號。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於生成式 AI 提示詞版本的 CI/CD 回歸測試策略與資料集隔離原則。關鍵需求是在部署前自動攔截品質退化、容忍 LLM 輸出的非決定性差異（避免精確字串比對），且不可使用調校期間用過的資料集來評估。
- **🔍 各選項用途**：
  - **A.** 上線後再做 Bedrock Evaluations 並依客戶回饋復原屬於事後補救機制；不符合題目「在部署前透過 CI/CD 捕捉退化」的核心要求。
  - **B.** 精確字串比對（exact string matching）適用於傳統決定性軟體測試；對生成式 AI 會造成大量誤報，且重用調校資料集會導致資料洩漏與評估失真。
  - **C.** CountTokens API 用於預估提示詞與回應的 token 數量以進行成本控制；無法評估模型回答的正確性與品質退化，不符合需求。
  - **D.（✅ 正解）** Amazon Bedrock Evaluations 支援透過品質指標或 LLM 評審在 CI/CD 中進行自動化評估，搭配獨立的測試資料集可避免過擬合並準確攔截品質退化，完全符合需求。

---

## 第 2 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家非營利法律扶助診所在 Amazon Bedrock 上營運一個公開聊天機器人，用於回答租客權益問題。該聊天機器人使用的知識庫（knowledge base）目前同時索引了公開的租客權益文章與內部的客戶接案程序。在測試期間，檢索到的上下文常包含內部程序片段，不僅增加 token 用量，有時還會干擾生成的答案。ML 工程師必須在不更換基礎模型的情況下，讓檢索範圍聚焦於公開內容。

ML 工程師應該採取哪項行動？

<details>
<summary>查看英文原題</summary>

A nonprofit legal aid clinic operates a public chatbot on Amazon Bedrock to answer tenant-rights questions. The chatbot uses a knowledge base that currently indexes public tenant-rights articles and internal client intake procedures. During testing, retrieved context often includes internal procedure chunks, which increases token usage and sometimes distracts the generated answer. The ML engineer must keep retrieval focused on public content without changing the foundation model.

Which action should the ML engineer take?

</details>

### 選項
- **A.** 增加檢索的片段數量，讓租客權益文章更有機會出現在提示詞中。
- **B.** 加入更長的系統提示詞（system prompt），指示模型在檢索完成後忽略接案程序。
- **C.** 使用兩組文件對基礎模型進行微調（fine-tune），同時為聊天機器人保留相同的檢索來源。
- **D.** 為公開聊天機器人使用獨立的 Amazon Bedrock knowledge base，只索引租客權益文章。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

在 RAG 工作流程中，檢索品質始於可供檢索的內容範圍。Amazon Bedrock Knowledge Bases 會從已索引的來源中檢索相關片段，再將這些片段作為模型的依據上下文（grounding context），詳見 Retrieve data and generate AI responses with Amazon Bedrock Knowledge Bases [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html]。

如果應用程式只應該根據公開的租客權益資料作答，最直接的配置方式就是將公開聊天機器人的檢索來源限制在該份資料中。在此情境下增加檢索片段數量是一種反模式（anti-pattern），因為這會提高 token 用量且仍會納入無關的內部內容。微調或提示詞指令雖能影響生成結果，但無法阻止檢索系統提供錯誤的上下文。檢索設定與知識庫配置應視為可版本控制的應用程式產物，並使用代表性提示詞驗證後再升級部署，相關配置概念可參考 Test and configure query and response generation [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項雖然能提高相關資料出現的機率，但同時也會將更多上下文送入模型。它無法阻止內部程序片段被檢索出來，反而可能增加 token 成本。
- **B.** 此選項依賴模型在檢索步驟已選出無關上下文後自行忽略。這同樣會增加提示詞的 token 數量，且沒有從根本上修正檢索範圍。
- **C.** 此選項並未解決檢索問題，因為系統仍在使用同一個混合的知識庫。此外，微調改變的是模型行為，而非控制用於依據（grounding）的文件檢索範圍。
- **D.** 此選項在上下文送入基礎模型前就先限縮檢索範圍。僅索引公開聊天機器人應使用的內容，可減少無關片段並有助於控制 token 用量。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於 Amazon Bedrock Knowledge Bases 的 RAG 資料隔離與檢索範圍控制。關鍵限制是不能更換基礎模型，且需同時解決無關內部文件干擾回答以及 token 成本上升的問題。
- **🔍 各選項用途**：
  - **A.** 調高 top-k 檢索片段數用於提高召回率；但在此情境只會引入更多雜訊並進一步推高 token 成本，無法排除內部文件。
  - **B.** 透過 System Prompt 指示模型過濾內容屬於生成階段的軟性約束；無法阻止無關片段進入上下文，仍浪費 token 且有資訊外洩或干擾風險。
  - **C.** 模型微調（Fine-tuning）用於調整模型的語氣、風格或特定領域知識；無法解決 RAG 知識庫混雜資料源的檢索問題，且違背不變動模型的原則。
  - **D.（✅ 正解）** 建立獨立的 Amazon Bedrock Knowledge Base 僅索引公開資料，能從源頭徹底隔離資料存取範圍，最直接地消除雜訊並控制 token 消耗，完全符合需求。

---

## 第 3 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家遊戲工作室的 AI 平台團隊使用專有的角色對話資料，在 Amazon SageMaker AI 中微調了一個受支援的文字生成基礎模型。工作室的後端已將 Amazon Bedrock 用於其他生成式 AI 功能，團隊希望這個微調後的模型也能使用相同的託管推論路徑。團隊不想為此模型建立 SageMaker 託管端點（hosting endpoint）。

哪個部署目標最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A game studio's AI platform team fine-tuned a supported text-generation foundation model in Amazon SageMaker AI by using proprietary character dialogue data. The studio's backend already uses Amazon Bedrock for other generative AI features, and the team wants this tuned model to use the same managed inference path. The team does not want to create a SageMaker hosting endpoint for this model.

Which deployment target best meets these requirements?

</details>

### 選項
- **A.** 使用 Custom Model Import 將模型匯入 Amazon Bedrock，並透過 Bedrock runtime API 呼叫它。 ✅ **[正確答案]**
- **B.** 將模型託管在 SageMaker multi-model endpoint 上，並讓後端請求直接傳送至該端點。
- **C.** 將模型部署至 SageMaker asynchronous inference endpoint，並讓後端擷取生成的輸出。
- **D.** 將模型部署至 SageMaker real-time endpoint，並為後端流量設定端點自動擴展（autoscaling）。

### 正確答案與中文解析
**正確答案**：`A`

對於在 SageMaker AI 中訓練或微調的受支援基礎模型，Amazon Bedrock Custom Model Import 讓團隊能將該模型匯入 Bedrock，並透過 Bedrock 推論 API 呼叫。實務上的取捨好處在於，應用程式可以統一採用 Bedrock 呼叫介面與全託管推論行為，而不必為這個模型額外維運一個 SageMaker 託管端點。

SageMaker 端點對於許多傳統 ML 與低延遲線上推論工作負載而言仍是正確的部署目標。Real-time endpoints、asynchronous inference endpoints 與 multi-model endpoints 分別解決不同的託管問題，例如對延遲敏感的服務、排隊處理或在眾多模型間共享基礎設施。但它們都不滿足將推論保留在 Bedrock 託管路徑上的需求。更多關於 SageMaker 部署選擇的背景資訊，請參閱 SageMaker AI inference deployment options [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html]。有關 Bedrock 容量與推論成本的考量，請參閱 Amazon Bedrock capacity options and cost optimization [https://docs.aws.amazon.com/bedrock/latest/userguide/capacity-limits-cost-optimization.html]。

**各選項官方回饋（中文）**：
- **A.** 當受支援的模型是在 SageMaker AI 等環境中訓練或自訂，且應用程式希望透過 Bedrock 呼叫該模型時，Amazon Bedrock Custom Model Import 是最合適的選擇。此方法避免為該模型建立 SageMaker 託管端點，同時讓後端維持在 Bedrock 的推論路徑上。
- **B.** 當多個模型（特別是使用相同框架時）共享基礎設施，SageMaker multi-model endpoint 可降低託管成本。但本情境重點是透過 Bedrock 提供單一微調基礎模型，直接路由至 SageMaker 端點不符合既定的整合需求。
- **C.** SageMaker asynchronous inference 適合可排隊延後處理的請求，例如大型酬載（large payloads）或處理時間較長的任務。然而它依然依賴 SageMaker 推論端點，且會改變後端原本使用 Bedrock runtime 呼叫的整合模式。
- **D.** SageMaker real-time endpoint 適合低延遲的線上推論，且自動擴展可隨請求量調整容量。但此方法仍會建立 SageMaker 託管端點，無法使用團隊要求的 Bedrock 託管推論路徑。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於將外部（如 SageMaker AI）微調的受支援基礎模型整合至 Amazon Bedrock 推論生態系。關鍵需求是統一使用 Bedrock 託管推論 API，並明確排除建立或維護 SageMaker 託管端點。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon Bedrock Custom Model Import 專門用於將外部微調的受支援模型權重匯入 Bedrock，透過統一的 Bedrock runtime API 提供無伺服器託管推論，完全符合需求。
  - **B.** SageMaker Multi-Model Endpoint（MME）用於在共享容器與運算資源上託管大量傳統模型以節省成本；不適合單一 FM 且違反不使用 SageMaker 端點的限制。
  - **C.** SageMaker Asynchronous Inference Endpoint 適用於大型輸入檔或長處理時間的非即時推論任務；仍需維運 SageMaker 端點且不符合 Bedrock 統一推論路徑。
  - **D.** SageMaker Real-Time Endpoint 搭配自動擴展用於低延遲的即時自託管推論；但需要管理 SageMaker 端點，不符合團隊整合至 Bedrock 的目標。

---

## 第 4 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家紡織製造商的品質工程團隊將自訂的瑕疵偵測模型部署到 Amazon SageMaker AI real-time endpoint。該容器包含受授權保護的推論程式碼。安全審查人員要求一項設定，以防止模型容器在推論期間發起任何網路連線，但該端點仍必須能被核准的應用程式透過 SageMaker AI 呼叫。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A textile manufacturer's quality engineering team deploys a custom defect-detection model to an Amazon SageMaker AI real-time endpoint. The container includes licensed inference code. Security reviewers require a configuration that prevents the model container from initiating network connections during inference. The endpoint still must be callable by approved applications through SageMaker AI.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 為 SageMaker Runtime 建立 interface VPC endpoint，並要求用戶端使用私有 DNS（private DNS）。
- **B.** 在建立端點組態（endpoint configuration）之前，為 SageMaker AI 模型啟用網路隔離（network isolation）。 ✅ **[正確答案]**
- **C.** 從端點子網路移除 NAT gateway，並為模型產物（artifacts）新增 Amazon S3 gateway endpoint。
- **D.** 在建立端點之前，使用私有子網路與嚴格的安全群組（security groups）設定 VpcConfig。

### 正確答案與中文解析
**正確答案**：`B`

SageMaker AI 區分了數種容易混淆的網路安全概念。VpcConfig 用於模型容器需要透過網路存取客戶 VPC 內資源的情境；AWS PrivateLink for SageMaker Runtime 則用於用戶端需要私有路徑來呼叫託管端點的情境。這兩項設定都不同於阻止模型容器本身發起網路呼叫。

針對受授權保護、敏感或不信任的推論程式碼，網路隔離（network isolation）是容器層級的控制機制，可在 SageMaker AI 持續運作託管與呼叫路徑的同時，限制模型容器的網路存取。這比依賴子網路路由或移除 NAT gateway 更為合適，因為後者雖能減少網際網路對外連線，但無法在 SageMaker 模型組態層級明確定義相同的安全邊界。

當容器必須存取私有資源時使用 VPC 組態；當呼叫端需要私有連線至 SageMaker API 或 runtime 時使用 PrivateLink；當容器不應發起任何網路通訊時則使用網路隔離。更多詳情請參閱 Run internet-free and network-isolated algorithms and models [https://docs.aws.amazon.com/sagemaker/latest/dg/mkt-algo-model-internet-free.html]、Give SageMaker AI jobs access to resources in your Amazon VPC [https://docs.aws.amazon.com/sagemaker/latest/dg/infrastructure-give-access.html] 以及 Connect to SageMaker AI through an interface VPC endpoint [https://docs.aws.amazon.com/sagemaker/latest/dg/interface-vpc-endpoint.html]。

**各選項官方回饋（中文）**：
- **A.** SageMaker Runtime 的 interface VPC endpoint 可協助 VPC 內的用戶端在不經過公網的情況下呼叫 SageMaker。它並不會阻止模型容器向可達網路發起對外連線。
- **B.** Network isolation 是 SageMaker AI 用於防止模型容器在託管期間發出任何網路呼叫的設定。SageMaker AI 仍會管理端點的呼叫路徑，因此核准的用戶端依然可以透過 SageMaker 服務呼叫該端點。
- **C.** 移除 NAT gateway 可阻擋私有子網路的直接網際網路對外流量，而 S3 gateway endpoint 可提供私有 S3 存取。但此方法僅針對路由層面，仍允許已設定的私有網路存取，因此不等同於容器層級的網路隔離。
- **D.** VpcConfig 會將託管的模型容器置於指定的 VPC 子網路中，使其能存取該 VPC 內的資源。它本身不提供題目要求的容器層級隔離，且安全群組規則也不同於啟用 SageMaker 網路隔離。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於區分 SageMaker AI 的三種網路機制：Network Isolation、VpcConfig 與 PrivateLink（Interface VPC Endpoint）。關鍵需求是徹底禁止推論容器本身發起任何對外網路連線，同時保留透過 SageMaker 服務被核准應用程式呼叫的能力。
- **🔍 各選項用途**：
  - **A.** SageMaker Runtime 的 Interface VPC Endpoint（PrivateLink）用於讓 VPC 內的用戶端私密呼叫端點 API；它保護的是呼叫路徑，無法限制容器內部發起對外連線。
  - **B.（✅ 正解）** SageMaker Network Isolation（EnableNetworkIsolation=True）是模型層級的沙盒隔離機制，可徹底阻斷容器發起任何網路呼叫，同時仍允許透過 SageMaker 呼叫端點，完全符合需求。
  - **C.** 移除 NAT Gateway 與建立 S3 Gateway Endpoint 屬於 VPC 子網路路由控制；雖可斷開公網存取，但容器仍能存取 VPC 內網或 S3，並非真正的容器網路隔離。
  - **D.** VpcConfig 用於將容器放入客戶 VPC 以存取內部資源（如資料庫）；它本身是為了賦予內網連線能力，與防止容器對外通訊的安全邊界設計不同。

---

## 第 5 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家區域信用合作社的資料科學團隊在 Amazon SageMaker AI 中訓練了一個二元分類模型，用於評估貸款申請風險。合規審查人員需要了解為何某筆特定申請會收到高風險預測。審查人員還需要資料集層級的視角，以了解哪些輸入欄位最常影響模型的決策。

ML 工程師應採取哪項行動來解釋模型輸出？

<details>
<summary>查看英文原題</summary>

A regional credit union's data science team trained a binary classification model in Amazon SageMaker AI to estimate loan application risk. Compliance reviewers need to understand why a particular application received a high-risk prediction. The reviewers also need a dataset-level view of which input fields most often influence the model's decisions.

Which action should the ML engineer take to explain the model outputs?

</details>

### 選項
- **A.** 將端點延遲（latency）、錯誤、CPU 與記憶體指標發布至 CloudWatch，並在不同模型版本間比較這些指標。
- **B.** 為每筆預測計算 SHAP 特徵歸因值（feature-attribution values），並在驗證資料集上彙總這些數值。 ✅ **[正確答案]**
- **C.** 對預測輸出執行 ROUGE-L 評分，並依據與參考摘要的最長共同子序列（longest common subsequence）重疊度來排名模型版本。
- **D.** 使用 BERTScore 評估生成的解釋文字，並將候選文字與審查人員撰寫的參考解釋進行比對。

### 正確答案與中文解析
**正確答案**：`B`

SHAP（SHapley Additive exPlanations）值是解釋傳統 ML 預測的實用方法，因為它能將模型輸出歸因於對該輸出有所貢獻的各個輸入特徵。局部解釋（local explanation）能協助審查人員理解單一決策的原因，而將大量紀錄的歸因值彙總後，則能提供模型行為的全域視角（global view）。

維運監控與文字生成指標回答的是截然不同的問題。延遲、錯誤與資源使用率等 CloudWatch 指標有助於判斷端點是否健康，但無法解釋模型的推理過程。BERTScore 與 ROUGE 用於將生成語言與參考文字比對，因此適合評估生成式回應，而非解釋表格型分類模型的預測輸出。AWS 文件在模型可解釋性的脈絡下討論了基於 SHAP 的特徵歸因，詳見 SageMaker AI Shapley values [https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-shapley-values.html] 與 SageMaker AI Clarify overview for model explainability [https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-model-explainability.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項不正確，因為基礎設施與端點指標有助於識別維運問題，而非提供預測的特徵層級原因。CloudWatch 指標能支援監控，但無法解釋為何產生特定的模型輸出。
- **B.** 此選項正確，因為 SHAP 會針對特定預測為各個輸入特徵指派貢獻值。將這些數值在眾多範例上彙總，也能顯示哪些特徵整體上最常影響模型輸出。
- **C.** 此選項不正確，因為 ROUGE-L 用於評估文字生成品質，特別是摘要與序列重疊度。它無法識別是哪些結構化輸入特徵提高或降低了預測分數。
- **D.** 此選項不正確，因為 BERTScore 衡量的是生成文字與參考文字之間的語意相似度。它有助於評估語言生成品質，但無法為分類模型計算特徵歸因。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於傳統表格分類模型的可解釋性（Explainability），特別是同時滿足單筆預測的「局部解釋」與整體資料集的「全域特徵重要性」。需區分模型可解釋性指標、維運監控指標與 NLP 文字生成評估指標。
- **🔍 各選項用途**：
  - **A.** Amazon CloudWatch 端點指標用於監控系統效能與健康狀態（如延遲、錯誤率、CPU/記憶體）；無法解釋個別預測背後的特徵貢獻。
  - **B.（✅ 正解）** SHAP（可透過 SageMaker Clarify 計算）能量化每個輸入特徵對單筆預測的正負貢獻（局部解釋），並透過跨資料集彙總呈現整體特徵重要性（全域解釋），完全符合需求。
  - **C.** ROUGE-L 是基於詞彙最長共同子序列的文字摘要評估指標；適用於 NLP 生成任務，與表格型二元分類的特徵歸因無關。
  - **D.** BERTScore 透過上下文嵌入向量評估生成文字與參考文字的語意相似度；用於評估 NLP 生成品質，無法對分類模型計算特徵影響力。

---

## 第 6 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家旅遊市集的 AI 維運團隊使用 Amazon Bedrock 基礎模型在結帳過程中生成行程摘要。平時流量適中，但在促銷活動期間會急劇飆升。在流量激增期間，應用程式有時會收到來自來源區域（source Region）模型的節流（throttling）回應。由於流量高峰持續時間短，團隊無法合理化購買固定推論容量的成本，且公司沒有規定推論必須限制在單一 AWS 區域內執行。

該團隊應實作哪個解決方案，以在控制成本的同時提高可用容量與可靠性？

<details>
<summary>查看英文原題</summary>

A travel marketplace's AI operations team uses an Amazon Bedrock foundation model to generate itinerary summaries during checkout. Traffic is usually moderate but surges sharply during promotional campaigns. During these surges, the application sometimes receives throttling responses from the model in its source Region. The team cannot justify fixed inference capacity because the surges are short-lived, and there is no policy requiring inference to remain in one AWS Region.

Which solution should the team implement to improve available capacity and reliability while controlling cost?

</details>

### 選項
- **A.** 透過 Amazon Bedrock cross-Region inference profile 呼叫模型，並監控吞吐量與 token 用量。 ✅ **[正確答案]**
- **B.** 為基礎模型購買 Amazon Bedrock Provisioned Throughput，並依據促銷高峰流量設定模型單元（model units）大小。
- **C.** 在 Bedrock 呼叫前加入 Amazon SQS 佇列，並重試每個被節流的請求直到促銷結束。
- **D.** 將工作負載遷移至 SageMaker AI real-time endpoint，並為高峰流量設定端點自動擴展（auto scaling）。

### 正確答案與中文解析
**正確答案**：`A`

Amazon Bedrock 跨區域推論設定檔（cross-Region inference profiles）專為可跨多個 AWS 區域路由請求的支援模型而設計，旨在提升可用吞吐量。對於無法負擔固定容量的突發性工作負載而言，在沒有資料落地（data residency）要求將推論限制於單一區域的情況下，這比為偶發高峰購買固定容量更加合適。

Provisioned Throughput 是針對需要穩定效能且能充分利用預留模型容量的工作負載所設計的容量規劃工具。它適合持續性的高流量，但在高峰短暫且團隊希望避免閒置付費容量時並不理想。

SageMaker AI 端點自動擴展解決的是不同問題：擴展託管於 SageMaker AI 端點的基礎設施。佇列與重試雖可保護呼叫端免於立即失敗，但無法創造更多推論容量，且持續節流時會惡化延遲。

在實務上，生成式 AI 的容量最佳化意味著將計費與擴展機制對應到實際流量模式。針對變動大的 Bedrock 需求使用隨選（on-demand）或跨區域路由；針對可預測的持續需求使用預留容量；並持續追蹤 token 數量與 CloudWatch 指標，讓成本與可靠性決策建立在實測數據上。請參閱 Amazon Bedrock cross-Region inference [https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html] 與 Amazon Bedrock Provisioned Throughput [https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html]。

**各選項官方回饋（中文）**：
- **A.** 此解決方案利用 Amazon Bedrock 跨區域推論（cross-Region inference），在需要額外容量時將請求路由至其他支援的區域。它能針對突發性需求提升可用吞吐量，且無需團隊為短暫高峰購買固定的 Provisioned Throughput。
- **B.** Provisioned Throughput 能提供穩定的推論容量，但更適合可預測的高流量工作負載或明確需要預留容量的情境。若依短暫促銷高峰配置容量，在非高峰期間會導致已付費的容量嚴重閒置。
- **C.** 當系統可接受延遲處理時，佇列雖能緩衝突發請求，但它本身無法增加模型吞吐量。在容量不足期間反覆重試會造成積壓與延遲（不適合結帳即時情境），除非搭配容量或路由策略，否則反而可能增加成本。
- **D.** SageMaker AI 端點自動擴展適用於託管在 SageMaker AI 端點上的模型。該工作負載已在使用全託管的 Amazon Bedrock 基礎模型，僅為了使用端點自動擴展而遷移會增加維運負擔，且未直接最佳化 Bedrock 容量。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於 Amazon Bedrock 面對突發性流量高峰（bursty traffic）時的容量與成本最佳化策略。關鍵條件是高峰短暫、需避免固定預留成本、無單一區域資料落地限制，且發生於結帳流程（即時互動）。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon Bedrock Cross-Region Inference Profile 可在來源區域容量緊張時自動將請求動態路由至其他支援區域，無需額外預留費用即可提升突發吞吐量與可靠性，完全符合需求。
  - **B.** Amazon Bedrock Provisioned Throughput 提供專屬且穩定的預留容量，適合高且平穩的持續流量；但為短暫促銷高峰購買會造成平時大量閒置浪費。
  - **C.** Amazon SQS 用於非同步解耦與流量削峰，適合容忍延遲的背景任務；無法增加 Bedrock 實際吞吐量，且不適合需要即時回應的結帳摘要情境。
  - **D.** SageMaker Real-Time Endpoint Auto Scaling 用於自託管模型基礎設施的彈性擴展；將原屬 Bedrock 託管的 FM 遷移過去會大幅增加維運複雜度與成本。

---

## 第 7 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家臨床研究分析團隊正在評估一個生成式 AI 模型，該模型將複雜的試驗計畫書章節改寫為病患易讀的摘要。領域專家已建立參考摘要，但可接受的模型回應經常使用不同的措辭、同義詞與簡短的改述（paraphrases），同時保留相同的語意。該團隊需要一個自動化指標，用於人工審查前的第一階段評估。

哪個解決方案最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A clinical research analytics team is evaluating a generative AI model that rewrites complex trial protocol sections into patient-friendly summaries. Subject matter experts created reference summaries, but acceptable model responses often use different wording, synonyms, and short paraphrases while preserving the same meaning. The team needs an automated metric for the first evaluation pass before human review.

Which solution will best meet these requirements?

</details>

### 選項
- **A.** 使用 ROUGE-2 計算每個回應之間重疊的二元語法（bigrams）。
- **B.** 使用 ROUGE-L 衡量每個回應中的最長共同子序列（longest common subsequence）。
- **C.** 使用精確字串比對（exact string matching）將生成文字與參考文字進行比較。
- **D.** 使用 BERTScore 比較上下文嵌入向量（contextual embeddings）以衡量語意相似度。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

針對生成文字，評估指標必須符合團隊所重視的品質訊號。BERTScore 會比較生成答案與參考答案的上下文嵌入向量（contextual embedding vectors），因此即使措辭改變，只要保留相同語意就能獲得高分肯定。

ROUGE 指標常用於摘要評估，但它們是基於詞彙重疊（lexical overlap），例如單詞、n-grams 或最長共同子序列。當比對關鍵字詞很重要時，ROUGE 具有良好的可解釋性與實用性；但當預期會出現大量同義詞與改述時，就不適合當作主要指標。

精確字串比對是評估多數生成式 AI 輸出的反模式，因為這類模型針對同一答案可能產生多種有效表達方式。實務上的評估流程通常會結合自動化指標，後續再輔以人工審查或 LLM-as-a-judge 評估，涵蓋正確性、完整性、相關性與安全性等維度。Amazon Bedrock 支援包含自動評估、人工評估與 LLM-as-a-judge 的模型評估工作流程，詳見 Amazon Bedrock model evaluation [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html] 與相關指標指南 Amazon Bedrock model evaluation metrics [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-metrics.html]。

**各選項官方回饋（中文）**：
- **A.** ROUGE-2 衡量生成文字與參考文字之間雙詞序列的重疊程度。此指標對部分摘要評估有用，但對同義詞與改述差異非常敏感。
- **B.** ROUGE-L 有助於評估生成文字是否保留了參考文字的順序與連貫性。然而它仍依賴字面子序列重疊，因此會對使用不同措辭的有效改述給予低分懲罰。
- **C.** 精確字串比對對開放式生成語言過於嚴苛。僅因模型使用的措辭與參考答案不同，就會將許多合格的摘要判定為失敗。
- **D.** BERTScore 透過比較候選文字與參考文字的上下文嵌入表示來評估生成文字。當語意相等的改述即使字詞不完全相同也應獲得肯定時，此方法更為適合。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於區分「基於詞彙重疊（lexical overlap）」與「基於語意相似度（semantic similarity）」的 NLP 自動評估指標。關鍵需求是在模型大量使用同義詞與改述（paraphrases）的情況下，仍能正確衡量與參考摘要的語意一致性。
- **🔍 各選項用途**：
  - **A.** ROUGE-2 計算生成文本與參考文本之間的雙詞（bigram）重疊度；屬於字面比對指標，無法識別同義詞與改述，會誤判語意正確的摘要。
  - **B.** ROUGE-L 計算最長共同子序列（LCS）以衡量詞序與句子結構重疊；同樣依賴字面字詞相符，會對措辭不同的有效改述扣分。
  - **C.** 精確字串比對（Exact string matching）僅適用於答案固定唯一的封閉式任務；用於開放式摘要改寫會造成極高的誤判率。
  - **D.（✅ 正解）** BERTScore 利用預訓練語言模型的上下文嵌入向量計算餘弦相似度，能準確捕捉同義詞與改述背後的語意等價性，最適合作為本情境的自動初篩指標。

---

## 第 8 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家城市交通機構的 ML 維運團隊在 Amazon SageMaker AI 端點上運行票價需求預測模型。在一次維護視窗（maintenance window）後，該端點開始無法呼叫儲存加密特徵檔案的 Amazon S3 儲存貯體。安全團隊懷疑有人更改了 SageMaker AI 端點組態或執行角色（execution role）。該團隊必須查明是哪個身分進行了相關變更，以及該請求的來源 IP 位址。

該團隊應該優先採取哪項行動？

<details>
<summary>查看英文原題</summary>

A city transit agency's ML operations team runs a fare-demand prediction model on an Amazon SageMaker AI endpoint. After a maintenance window, the endpoint begins failing calls to an Amazon S3 bucket that stores encrypted feature files. The security team suspects that someone changed the SageMaker AI endpoint configuration or execution role. The team must determine which identity made the relevant change and the source IP address of the request.

Which action should the team take first?

</details>

### 選項
- **A.** 檢視維護視窗期間的 Amazon CloudWatch 端點指標與日誌，查找執行期錯誤。
- **B.** 檢視維護視窗期間的 AWS Cost Explorer 每小時資源報告，查看端點使用量。
- **C.** 檢視維護視窗期間針對 SageMaker AI API 活動的 AWS CloudTrail 事件。 ✅ **[正確答案]**
- **D.** 檢視維護視窗期間該端點的 AWS Config 資源時間軸與合規性規則。

### 正確答案與中文解析
**正確答案**：`C`

當問題聚焦於「誰在 AWS 帳戶中做了什麼事」時，AWS CloudTrail 是正確的首選工具。針對 SageMaker AI，CloudTrail 可記錄來自使用者、角色與服務的 API 活動，協助團隊調查安全事件，例如維護視窗後發生的非預期端點更新、角色變更或存取失敗。核心思維模型在於：CloudWatch 告訴你工作負載的「運作表現」，而 CloudTrail 告訴你是哪些 API 呼叫「變更或存取了 AWS 資源」。

CloudWatch 對維運除錯依然重要，因為它能呈現端點呼叫次數、延遲、錯誤、資源使用率與日誌。AWS Config 也很有價值，因為它能顯示資源組態隨時間的演變與是否符合合規規則。然而，當首要需求是找出涉及安全的 SageMaker AI API 請求之呼叫身分與來源 IP 位址時，CloudTrail 是最直接的起點。更多細節請參閱 Logging Amazon SageMaker AI API calls using AWS CloudTrail [https://docs.aws.amazon.com/sagemaker/latest/dg/logging-using-cloudtrail.html] 與 Troubleshooting Amazon SageMaker AI identity and access [https://docs.aws.amazon.com/sagemaker/latest/dg/security_iam_troubleshoot.html]。

**各選項官方回饋（中文）**：
- **A.** CloudWatch 適合用來查看端點健康狀況、延遲、呼叫錯誤與日誌彙整。但 CloudWatch 指標與應用程式日誌並非查明哪個 IAM 主體（principal）變更了 SageMaker AI 資源組態的主要來源。
- **B.** AWS Cost Explorer 用於分析跨 AWS 服務的使用量與成本趨勢。它不提供 SageMaker AI API 呼叫的稽核軌跡，也無法識別變更端點組態的主體。
- **C.** CloudTrail 會記錄 SageMaker AI 的 API 活動，包含由使用者、角色與 AWS 服務發出的請求。檢視維護視窗期間的事件是查明管理操作呼叫身分、請求時間與來源 IP 位址的正確第一步。
- **D.** AWS Config 可隨時間記錄資源組態變更並依合規規則評估資源。它有助於確認組態確實發生過變更，但要查明 API 呼叫者與來源 IP 位址，CloudTrail 是更直接的首選。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於 AWS 可觀測性與安全稽核服務的分工（CloudTrail vs CloudWatch vs Config）。關鍵需求是追查「哪個 IAM 身分（Who）」在特定時間修改了 SageMaker 資源組態，以及請求的「來源 IP 位址」。
- **🔍 各選項用途**：
  - **A.** Amazon CloudWatch 用於監控系統效能指標與應用程式執行期日誌；能看到 S3 存取報錯，但不會記錄控制平面（control plane）的 IAM 變更者與來源 IP。
  - **B.** AWS Cost Explorer 用於視覺化與分析帳單成本及資源用量趨勢；不具備安全稽核或 API 操作紀錄功能。
  - **C.（✅ 正解）** AWS CloudTrail 負責記錄 AWS 帳戶內所有 API 呼叫的稽核日誌，完整包含呼叫者 IAM 身分、時間戳記、參數與來源 IP 位址，完全符合首選調查需求。
  - **D.** AWS Config 用於追蹤資源組態快照歷史與合規性評估；雖能看出組態前後差異，但無法直接提供發起 API 變更的來源 IP 位址與完整請求脈絡。

---

## 第 9 題｜複選題（選 2 項）
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家製藥製造分析團隊正將 TensorFlow 實驗從共享筆記本遷移至 Amazon SageMaker AI 訓練工作（training jobs）。這些筆記本使用了自訂的訓練迴圈（custom training loop）、小型的共享 Python 工具模組，以及數個可透過 pip 安裝的套件。該團隊希望在 AWS 基礎設施上進行託管訓練而無需維護 Docker 映像檔，並且必須保留自訂演算法程式碼，以便進行可重複的實驗比較。

該團隊應採用哪兩項實作選擇？（請選擇兩項）

<details>
<summary>查看英文原題</summary>

A pharmaceutical manufacturing analytics team is moving TensorFlow experiments from shared notebooks to Amazon SageMaker AI training jobs. The notebooks use a custom training loop, small shared Python utility modules, and several pip-installable packages. The team wants managed training on AWS infrastructure without maintaining Docker images, and the team must preserve the custom algorithm code for repeatable experiment comparison.

Which TWO implementation choices should the team use?

</details>

### 選項
- **A.** 將共享 Python 工具模組與原始碼封裝打包在一起，並在工作啟動期間安裝 pip 套件。 ✅ **[正確答案]**
- **B.** 將共享工具模組移至 multi-model endpoint，並在執行期從訓練程式碼中匯入它們。
- **C.** 在提交的腳本中保留自訂的 TensorFlow 訓練迴圈，並讓 SageMaker 在託管訓練工作中執行它。 ✅ **[正確答案]**
- **D.** 在提交託管工作之前，將自訂的 TensorFlow 訓練迴圈替換為 SageMaker 內建演算法（built-in algorithm）。
- **E.** 每次常規的 TensorFlow 相依套件更新時，都將筆記本環境打包建置成自訂 Docker 映像檔。

### 正確答案與中文解析
**正確答案**：`A, C`

SageMaker AI 腳本模式（script mode）將訓練環境與訓練邏輯解耦。對於 TensorFlow、PyTorch 與 MXNet 等受支援框架，SageMaker 可以使用託管的預建框架容器，而 ML 工程師只需提供訓練腳本、輔助檔案以及工作所需的一般 Python 相依套件（例如透過 `requirements.txt`）。

這項設計帶來實務上的優勢：團隊能享有託管基礎設施、日誌、指標與可重複的訓練工作，而無需承擔容器生命週期的維護工作。當程式碼需要不受支援的框架、原生系統套件或特殊執行期行為時，自訂 Docker 映像檔仍是有效的替代方案，但對標準框架搭配 pip 套件而言只是多餘的負擔。將模型改寫為內建演算法雖能簡化部分工作負載，但會捨棄團隊進行實驗比較所需的自訂 TensorFlow 訓練迴圈。Multi-model endpoint 則屬於推論最佳化範疇，與訓練程式碼封裝無關。關於受支援框架容器模式，請參閱 AWS 文件 pre-built SageMaker Docker images for deep learning [https://docs.aws.amazon.com/sagemaker/latest/dg/pre-built-containers-frameworks-deep-learning.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項正確，因為基於腳本（script-based）的訓練工作可隨工作一併包含本地原始碼檔案與一般的 Python 相依套件。當相依項目不需要自訂作業系統映像檔時，此作法可維持工作流程簡潔。
- **B.** 此選項不正確，因為 multi-model endpoints 是一種推論託管模式，而非用來分發訓練程式碼相依項目的機制。它們無法為 SageMaker AI 訓練工作提供輔助模組的封裝路徑。
- **C.** 此選項正確，因為 SageMaker AI 的腳本模式（script mode）正是設計用來在使用受支援框架時，於託管訓練基礎設施上執行使用者的訓練程式碼。團隊可以保留自訂訓練迴圈，而不必硬將問題改寫為內建演算法。
- **D.** 此選項不正確，因為內建演算法無法保留團隊現有的自訂 TensorFlow 訓練邏輯。內建演算法適用於標準化的受支援演算法，但不適合必須以自訂訓練程式碼作為實驗比較基準的情境。
- **E.** 此選項不正確，因為對於使用受支援框架與一般 Python 相依套件的工作負載而言，維護自訂 Docker 映像檔會增加不必要的維運負擔。自訂映像檔更適合需要不受支援的執行環境、底層系統函式庫或特殊容器行為的情境。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於 Amazon SageMaker AI Script Mode（腳本模式）與 Bring Your Own Container（BYOC）及 Built-in Algorithm 的適用情境區分。關鍵限制是必須使用受支援框架（TensorFlow）保留自訂訓練迴圈、引入小型工具模組與 pip 套件，且避免維護自訂 Docker 映像檔。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 在 SageMaker Script Mode 中透過 `source_dir` 與 `requirements.txt` 打包輔助模組並於啟動時自動安裝 pip 套件，免除自建容器負擔，完全符合需求。
  - **B.** SageMaker Multi-Model Endpoint 是用於線上推論託管多模型的機制，並非用於在訓練階段分發或匯入 Python 程式碼相依套件。
  - **C.（✅ 正解）** SageMaker Script Mode 支援在 AWS 預建的 TensorFlow 託管容器中直接執行使用者提交的自訂訓練腳本，保留完整實驗邏輯且免維護映像檔，完全符合需求。
  - **D.** SageMaker Built-in Algorithms 提供開箱即用的標準演算法，免寫訓練程式碼；但會迫使團隊放棄自訂 TensorFlow 訓練迴圈，違反實驗保留需求。
  - **E.** 自訂 Docker 映像檔（BYOC）用於不受支援的框架或複雜作業系統層級依賴；題目明確要求避免維護 Docker 映像檔，且常規 pip 套件無需為此建置映像。

---

## 第 10 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家廣告分析團隊在 Amazon S3 中儲存了數年的 JSON 點擊流（clickstream）事件以進行特徵探索。分析師透過 AWS Glue Data Catalog 使用 Amazon Athena 查詢這些資料。大多數查詢只讀取少數幾個欄位，並依事件日期（event date）篩選。隨著資料集成長，查詢費用與回應時間不斷上升。該團隊希望在不將資料移出 S3 資料湖（data lake）的情況下，減少掃描的資料量。

該團隊應採用哪種儲存方法？

<details>
<summary>查看英文原題</summary>

An advertising analytics team stores several years of JSON clickstream events in Amazon S3 for feature exploration. Analysts query the data with Amazon Athena through the AWS Glue Data Catalog. Most queries read a small set of columns and filter by event date. Query charges and response times are increasing as the dataset grows. The team wants to reduce the amount of data scanned without moving the data out of the S3 data lake.

Which storage approach should the team use?

</details>

### 選項
- **A.** 使用 AWS Glue crawler 每日重新爬取 JSON 資料，將相同檔案儲存在 S3 Standard 中，並更新推斷的資料表定義。
- **B.** 使用 AWS Glue ETL 將資料轉換為 Parquet 或 ORC 格式，依事件日期對輸出進行分區（partition），並更新 Glue Data Catalog。 ✅ **[正確答案]**
- **C.** 將較舊的 JSON 物件移至 S3 Standard-Infrequent Access，保留相同的未分區配置，並重新整理 Glue Data Catalog。
- **D.** 使用搭配 AWS KMS 金鑰的 S3 伺服器端加密，保留 JSON 配置，並透過 Glue Data Catalog 查詢加密物件。

### 正確答案與中文解析
**正確答案**：`B`

Athena 常與儲存在 Amazon S3 的資料及 AWS Glue Data Catalog 中的資料表詮釋資料搭配使用。對於 Athena 工作負載，影響成本與效能的關鍵槓桿往往是每次查詢所掃描的資料量。當查詢只選取少數幾個欄位時，Parquet 與 ORC 等欄式（columnar）格式比列導向（row-oriented）的 JSON 更有效率，因為 Athena 可以略過查詢不需要的欄位。

分區（partitioning）同樣關鍵，因為它能讓 Athena 將讀取範圍限制在相關的物件子集。在本情境中，查詢會依事件日期篩選，因此將資料寫入以日期為基礎的分區可協助 Athena 跳過所查詢日期以外的資料。Glue crawler 雖有助於結構描述探索，但本身不會重新組織或轉換已儲存的資料。加密與 S3 儲存類別變更雖是合規或儲存成本的合理決策，但並不會減少 Athena 在相同 JSON 檔案上掃描的位元組數。

關於依據存取模式、成本、效能、可用性與持久性選擇 S3 儲存選項的更廣泛指引，請參閱 Choosing the right Amazon S3 storage class [https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html]。

**各選項官方回饋（中文）**：
- **A.** Glue crawler 可以探索結構描述（schemas）並更新 Glue Data Catalog 中的資料表定義。但重新爬取相同的未分區 JSON 檔案並不會將資料轉換為欄式格式，也無法減少 Athena 必須掃描的資料量。
- **B.** Athena 的計費依據是掃描的資料量，因此減少掃描位元組數能直接解決成本問題。Parquet 或 ORC 等欄式格式讓 Athena 只讀取必要欄位，而依事件日期分區則可協助查詢略過無關資料。
- **C.** 變更 S3 儲存類別可降低不常存取資料的儲存費用。但它不會讓 Athena 從相同的未分區 JSON 配置中讀取更少的位元組，因此無法解決查詢成本與效能問題。
- **D.** 使用 AWS KMS 金鑰進行伺服器端加密有助於滿足 Amazon S3 物件的靜態資料（data-at-rest）合規要求。它不會改變檔案格式或分區配置，因此無法縮小這些查詢的 Athena 掃描量。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於 Amazon Athena 搭配 S3 資料湖的查詢效能與成本最佳化（減少掃描資料量）。關鍵情境是查詢只讀取少數欄位且依日期篩選，需利用「欄式儲存格式（Columnar format）」與「分區（Partitioning）」雙管齊下。
- **🔍 各選項用途**：
  - **A.** AWS Glue Crawler 用於自動推斷資料結構並更新 Glue Data Catalog 的中繼資料；不會轉換檔案格式或建立分區，對降低 Athena 掃描量無效。
  - **B.（✅ 正解）** AWS Glue ETL 將資料轉為 Parquet/ORC（支援欄位裁剪與壓縮）並依日期分區（支援分區裁剪），能大幅縮減 Athena 掃描位元組數並加速查詢，完全符合需求。
  - **C.** S3 Standard-IA 用於降低冷資料的儲存成本（但有檢索費用）；不會改變檔案格式或減少查詢掃描量，甚至可能增加分析讀取成本。
  - **D.** S3 SSE-KMS 伺服器端加密用於強化靜態資料安全與合規控制；對查詢效能與減少資料掃描量沒有幫助。

---

## 第 11 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家運動媒體新創公司的 ML 平台團隊正在 Amazon S3 中準備 JSONL 對話紀錄，以微調文字生成模型。抽樣檢查發現存在缺少完成欄位（completion fields）、重複紀錄以及數筆已知互相矛盾的提示-完成配對（prompt-completion pairs）。該團隊已經在訓練前運行 AWS Glue ETL 工作來標準化並分區資料集。團隊需要一道自動化品質閘門（quality gate），確保只有可信賴的紀錄會被寫入精選的（curated）S3 前綴路徑。

哪個解決方案能以最少的維運負擔滿足這些需求？

<details>
<summary>查看英文原題</summary>

A sports media startup's ML platform team is preparing JSONL conversation records in Amazon S3 for fine-tuning a text generation model. Spot checks found missing completion fields, duplicate records, and several known contradictory prompt-completion pairs. The team already runs AWS Glue ETL jobs to standardize and partition the dataset before training. The team needs an automated quality gate so only trustworthy records are written to the curated S3 prefix.

Which solution will meet these requirements with the LEAST operational overhead?

</details>

### 選項
- **A.** 在推論應用程式中套用 Amazon Bedrock Guardrails，過濾不安全的生成回應，並保留原始訓練紀錄。
- **B.** 加入 AWS Glue Data Quality 檢查以驗證結構描述與必要欄位，並使用 Glue 轉換（transform）移除重複項與已知的不良配對。 ✅ **[正確答案]**
- **C.** 為訓練資料表建立 Amazon QuickSight 儀表板，檢視彙總異常，並匯出所有資料列進行微調。
- **D.** 在來源前綴上執行 AWS Glue crawler，註冊推斷的結構描述，並直接從相同的來源 S3 物件進行訓練。

### 正確答案與中文解析
**正確答案**：`B`

在準備訓練資料時，必須清楚區分詮釋資料探索、執行期防護措施與資料品質閘門。Crawler 或目錄資料表雖能讓資料變得可查詢，但無法確保紀錄可信。Guardrails 等執行期控制措施是在應用程式呼叫模型時套用，而非用於 ML 團隊準備微調範例的階段。

由於本情境中的管線已經使用 AWS Glue，因此在 Glue 中直接加入驗證與清理邏輯，能讓流程維持可重複性且緊貼轉換步驟。AWS Glue Data Quality 可用來定義並執行驗證規則，而 Glue ETL 邏輯則可移除或分流需要自訂處理的紀錄（例如重複項或已知互相矛盾的提示-完成配對）。請參閱 AWS Glue Data Quality overview [https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html] 與 Evaluate Data Quality transform in AWS Glue Studio [https://docs.aws.amazon.com/glue/latest/dg/tutorial-data-quality.html]。

核心思維在於：微調資料教導模型團隊希望它學習的行為。缺失欄位、重複範例與矛盾的完成內容不只是報表問題，它們會直接拉低訓練品質。良好的品質閘門應驗證結構、檢查必要欄位、移除格式錯誤或重複的範例，並阻止已知的不良範例升級進入精選訓練資料集。

**各選項官方回饋（中文）**：
- **A.** Amazon Bedrock Guardrails 有助於在執行期針對提示詞與模型回應強制執行安全政策。Guardrails 無法取代微調前的訓練資料集驗證，且保留原始紀錄會讓缺失欄位與矛盾資料繼續留在訓練集中。
- **B.** 此選項將品質閘門直接置於現有的 AWS Glue ETL 流程中，讓無效紀錄在產生精選資料集前即可被偵測。AWS Glue Data Quality 適合執行可重複的驗證規則，而 Glue 轉換則能處理需要管線專屬邏輯的紀錄清理。
- **C.** Amazon QuickSight 可協助分析師視覺化資料並偵測業務指標異常。透過儀表板人工檢視並非自動化 ETL 品質閘門，且匯出所有資料列也無法阻止不良紀錄進入精選資料集。
- **D.** Crawler 可以探索結構描述資訊並填入 AWS Glue Data Catalog。結構描述探索本身不會在訓練前驗證紀錄品質、移除重複項或拒絕矛盾的訓練範例。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於訓練資料前處理管線中的自動化資料品質閘門（Data Quality Gate）建置。關鍵條件是團隊已在使用 AWS Glue ETL，需要以最低維運負擔在寫入精選 S3 路徑前自動攔截缺失欄位、去重並排除矛盾樣本。
- **🔍 各選項用途**：
  - **A.** Amazon Bedrock Guardrails 是推論執行期的內容安全防護機制；無法在模型微調前清理或驗證訓練資料集。
  - **B.（✅ 正解）** AWS Glue Data Quality 可無縫整合進現有 Glue ETL 執行自動化結構與完整性驗證，搭配 Glue 轉換移除重複與矛盾資料，維運負擔最低且完全符合需求。
  - **C.** Amazon QuickSight 是商業智慧（BI）視覺化儀表板服務；適合人工觀察趨勢，無法作為自動化的 ETL 品質閘門或過濾不良紀錄。
  - **D.** AWS Glue Crawler 僅負責掃描資料以推斷結構描述並註冊至 Data Catalog；不會進行資料品質驗證、去重或資料清理。

---

## 第 12 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家市政自來水公司的分析團隊正在為管線故障預測模型準備訓練資料集。該團隊擁有來自三個服務分區的獨立月度資料集。每個資料集都具有相同的欄位與相容的資料型別，團隊需要在執行特徵工程之前，將其合併成單一資料集以包含所有分區的全部資料列。團隊希望採用視覺化、無伺服器的 ETL 準備工作流程，且可重複使用並匯出至 Amazon S3。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A municipal water utility's analytics team is preparing a training dataset for a pipe-failure prediction model. The team has separate monthly datasets from three service districts. Each dataset has the same columns and compatible data types, and the team needs a single dataset that contains all rows from every district before running feature engineering. The team wants a visual serverless ETL preparation workflow that can be reused and exported to Amazon S3.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 使用 AWS Glue Studio 建立視覺化 ETL 工作，讀取這些資料集、對資料列進行聯集（union），並將合併後的輸出寫入 Amazon S3。 ✅ **[正確答案]**
- **B.** 建立搭配 Lambda 轉換的 Amazon Data Firehose 傳送串流，將每個批次送入串流，並將合併後的輸出傳送至 Amazon S3。
- **C.** 建立 Amazon Athena 查詢來對目錄中的資料表進行交叉聯結（cross join），儲存查詢結果，並將輸出作為訓練資料集。
- **D.** 使用 AWS Glue Studio 建立視覺化 ETL 工作，讀取這些資料集、依據產生的索引鍵進行聯結（join），並將合併後的輸出寫入 Amazon S3。

### 正確答案與中文解析
**正確答案**：`A`

當多個資料集具有相同的欄位與相容的資料型別時，實務上的合併模式是逐列合併（row-wise combine），通常稱為聯集（union）或附加（append）。這與聯結（join）不同：join 是用於來自不同來源的紀錄描述相關實體，且必須透過 `customer_id`、`asset_id` 或 `transaction_id` 等索引鍵進行配對的情況。

AWS Glue Studio 在此非常適用，因為團隊需要一個可重複使用、視覺化的 ETL 工作流程，從 Amazon S3 等來源讀取資料，並將準備好的資料寫回 Amazon S3。Glue Studio 讓團隊能以視覺化方式編排在 AWS Glue Apache Spark 無伺服器 ETL 引擎上執行的工作。請參閱 AWS Glue Studio visual ETL jobs [https://docs.aws.amazon.com/glue/latest/dg/author-job-glue.html] 與 AWS Glue Union transform [https://docs.aws.amazon.com/glue/latest/dg/transforms-configure-union.html]。

Amazon Data Firehose 適合託管式的串流或近即時紀錄擷取與傳送（包含選用的 Lambda 轉換），但不是針對現有批次資料集進行視覺化準備工作流程的自然選擇。Athena 中的 cross join 也是錯誤的關聯操作，因為它會產生列組合而非單一附加後的資料集。關鍵判斷在於選擇符合資料關係的合併操作：相同結構的資料列堆疊用 union，具關聯索引鍵的紀錄合併欄位用 join。

**各選項官方回饋（中文）**：
- **A.** 此選項正確，因為這些資料集具有相同結構且需要逐列合併。當目標是將結構相容的資料集堆疊成單一資料集、而無需依索引鍵配對紀錄時，聯集（union）操作是最恰當的選擇。
- **B.** 此選項不正確，因為 Amazon Data Firehose 是為近即時（near-real-time）串流資料傳送至 Amazon S3、Amazon Redshift 與 Amazon OpenSearch Service 等目的地而設計。它不適合用來視覺化準備現有的批次資料集並合併資料列以供特徵工程使用。
- **C.** 此選項不正確，因為 cross join 會在資料表之間產生資料列的笛卡兒積組合，而非將相同結構的資料列附加在一起。該操作會使紀錄數量暴增，且無法正確呈現原始的分區觀測資料。
- **D.** 此選項不正確，因為 join 是透過比對索引鍵值來合併相關紀錄的欄位。產生人工索引鍵會造成錯誤的紀錄配對，無法保留將各分區資料集逐列合併的原意。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於批次資料合併的關聯操作選擇（Union vs Join vs Cross Join）與視覺化無伺服器 ETL 工具選型。關鍵情境是三個相同結構（same schema）的月度批次資料集需垂直堆疊成單一資料集，且要求可重複使用的視覺化無伺服器 ETL 流程。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** AWS Glue Studio 提供視覺化無伺服器 Spark ETL 介面，搭配 Union 轉換可將相同欄位的資料集垂直堆疊並匯出至 S3，完全符合需求。
  - **B.** Amazon Data Firehose 專用於近即時串流資料的擷取與傳送；不適合對現有靜態批次檔案進行視覺化 ETL 合併與特徵準備。
  - **C.** Amazon Athena 的 Cross Join 會產生資料表間所有列的笛卡兒積（Cartesian product），造成資料列爆炸與語意錯誤，完全不符合垂直合併需求。
  - **D.** Join 操作是依據共同鍵值將不同來源的欄位水平合併；在相同結構的獨立分區資料上強行使用人工鍵值做 Join 會破壞原始觀測資料結構。

---

## 第 13 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家法律出版公司的 AI 工程團隊在 Amazon Bedrock 上運行一項生成式 AI 功能，用於起草案例摘要段落。該團隊針對同一個基礎模型有兩個提示詞版本。編輯在閱讀草稿後可以核准或拒絕。該團隊希望以即時請求執行生產環境的 A/B 測試，並在決定升級其中一個版本之前，比較每個提示詞版本的編輯核准率、延遲、token 用量與錯誤率。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A legal publishing firm's AI engineering team runs a GenAI feature on Amazon Bedrock that drafts case-summary paragraphs. The team has two prompt versions for the same foundation model. Editors can approve or reject a draft after reading it. The team wants to run a production A/B test with live requests and compare editor approval rate, latency, token usage, and errors for each prompt version before promoting one version.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 在基準提示詞資料集上執行 Bedrock Model Evaluations，依提示詞版本儲存評估分數，並升級分數最高的版本。
- **B.** 為各個提示詞版本套用獨立的 Bedrock Guardrails，將被封鎖的回應儲存為提示詞失敗，並升級政策封鎖次數較少的版本。
- **C.** 將所有即時請求傳送至新的提示詞版本，監控彙總的 Bedrock 執行期指標，並在編輯核准率下降時復原。
- **D.** 在應用程式中將即時請求路由分配給兩個提示詞版本，將版本資訊與編輯回饋一併儲存，並發布按版本區分的 CloudWatch 指標。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

對於直接呼叫 Amazon Bedrock 的生成式 AI 應用程式而言，A/B 測試通常是在應用程式層實作的。應用程式會為每個請求選擇要使用的提示詞版本，將該選擇與業務結果（例如編輯核准或拒絕）一併記錄，並傳送保留提示詞版本維度（dimension）的自訂指標或結構化日誌。

Amazon Bedrock 可以將呼叫量、延遲、token 消耗與錯誤等執行期指標發送至 CloudWatch，詳見 Monitor Amazon Bedrock runtime metrics [https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html]。然而，當兩個提示詞版本使用同一個基礎模型時，應用程式仍必須將維運指標與編輯回饋和所選的提示詞版本建立關聯。這與模型 A/B 測試的監控原則相同：在升級其中一個候選版本之前，先在真實流量下比較兩者的品質與維運表現。

離線評估依然很有價值，因為它能針對固定提示詞資料集提供可重複的檢查，但無法取代生產環境監控。Guardrails 負責執行期的安全政策防護，並非實驗機制。全面切換搭配復原雖可控制風險，但無法在同一時間點針對真實使用者提供並排的實證比較。

**各選項官方回饋（中文）**：
- **A.** Bedrock Model Evaluations 適用於發布前或版本間的結構化離線評估。此選項未使用即時生產請求，也無法在測試期間捕捉真實使用者的編輯核准行為。
- **B.** Bedrock Guardrails 用於在執行期強制執行安全與政策控制。Guardrails 不提供 A/B 流量路由，且被封鎖的回應次數無法衡量編輯核准率、延遲、token 用量或整體提示詞品質。
- **C.** 將全部流量導向新提示詞版本屬於全面替換或復原策略，而非 A/B 測試。此外，彙總指標無法在同一生產期間內對兩個提示詞版本進行並排比較。
- **D.** 此選項將即時請求分流至兩個提示詞版本，構成真正的生產環境 A/B 測試。將提示詞版本與編輯回饋共同記錄可實現品質比較，而發布按版本區分的指標則能針對延遲、token 用量與錯誤進行維運比較。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於 Amazon Bedrock 相同基礎模型下，不同提示詞版本的生產環境 A/B 測試架構與可觀測性設計。關鍵需求是以真實即時流量並排比較兩個版本，並同時追蹤業務品質指標（編輯核准率）與技術維運指標（延遲、token、錯誤）。
- **🔍 各選項用途**：
  - **A.** Bedrock Model Evaluations 用於部署前在固定資料集上進行離線評估；無法以即時生產流量測試，也無法蒐集真實編輯的核准回饋。
  - **B.** Bedrock Guardrails 用於執行期內容安全過濾與合規控管；不具備 A/B 流量分配功能，且政策攔截數無法反映提示詞品質或效能指標。
  - **C.** 將 100% 流量直接切換至新版本屬於全面上線（cutover）搭配事後復原，並非 A/B 測試；且彙總指標無法區分與並排比較不同版本的表現。
  - **D.（✅ 正解）** 在應用程式層進行流量分流，將提示詞版本綁定至業務回饋記錄，並發送帶版本維度的自訂 CloudWatch 指標，即可完整實現同模型多提示詞版本的即時 A/B 比較，完全符合需求。

---

## 第 14 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某海運物流公司的 AI 平台團隊在同一個以 EC2 為底層的叢集上運行多個 Amazon ECS 服務。其中一個正式環境（production）服務會呼叫 Amazon Bedrock 來摘要船隻維護紀錄。只有這個服務應該能夠呼叫核准的基礎模型（foundation models），且團隊必須避免使用靜態憑證（static credentials）並遵循最小權限原則（least privilege）。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A maritime logistics firm's AI platform team runs several Amazon ECS services on the same EC2-backed cluster. One production service calls Amazon Bedrock to summarize vessel maintenance notes. Only this service should be able to invoke the approved foundation models, and the team must avoid static credentials while following least privilege.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 在工作定義（task definition）中設定 ECS task role，並針對核准的模型 ARN 授予最小權限的 Amazon Bedrock 呼叫權限。 ✅ **[正確答案]**
- **B.** 建立具備 Amazon Bedrock 存取金鑰（access keys）的 IAM 使用者，並從 AWS Secrets Manager 將金鑰載入至容器中。
- **C.** 產生長期的 Amazon Bedrock API 金鑰，並將承載權杖（bearer token）儲存在該服務的 ECS 工作環境變數中。
- **D.** 為 ECS 叢集的 EC2 執行個體設定檔（instance profile）設定該服務所使用之核准模型 ARN 的 Amazon Bedrock 呼叫權限。

### 正確答案與中文解析
**正確答案**：`A`

對於呼叫 Amazon Bedrock 的正式環境應用程式，應使用具備臨時憑證的 IAM 授權，而非靜態金鑰。在 Amazon ECS 中，工作角色（task role）是授予應用程式權限的正確位置，因為該角色與工作定義相關聯，能讓每個 ECS 服務僅取得其容器所需的權限。

EC2 執行個體設定檔（instance profile）的範圍過於寬泛，因為它是與容器執行個體相關聯的。雖然 ECS 代理程式通常需要該角色來執行執行個體層級的操作，但當多個服務共用同一個 EC2 底層叢集且只有單一服務應呼叫 Bedrock 時，它並非最佳控制點。API 金鑰或 IAM 使用者存取金鑰對於此類正式環境工作負載屬於反模式，因為它們會引入必須儲存、輪替與保護的承載權杖或長期憑證。

同樣的最小權限模型也適用於 Bedrock 權限：僅授予必要的動作（例如模型呼叫），並在支援的情況下將存取範圍限制於核准的模型資源。更多資訊請參閱 How Amazon Bedrock works with IAM [https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_service-with-iam.html] 與 Amazon Bedrock identity-based policy examples [https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_id-based-policy-examples.html]。

**各選項官方回饋（中文）**：
- **A.** ECS task role 會賦予特定工作（task）專屬的 IAM 權限，因此同一個叢集上的不同服務可以使用不同的權限。應用程式會取得臨時憑證，並透過標準的 IAM 授權呼叫 Amazon Bedrock，無需儲存靜態憑證。
- **B.** Secrets Manager 雖然可以保護靜態儲存的機密資訊，但此做法仍依賴供應用程式使用的長期存取金鑰。對於正式環境的 AWS 工作負載而言，使用具備臨時憑證的 IAM 角色才是更符合最小權限原則的模式。
- **C.** Amazon Bedrock API 金鑰在探索與開發階段可能很方便，但正式環境的 AWS 工作負載應使用 IAM 角色與臨時憑證。將承載權杖儲存在工作環境變數中也會增加憑證外洩的風險，且不符合避免靜態憑證的要求。
- **D.** EC2 執行個體設定檔主要用於 ECS 代理程式（ECS agent）與執行個體層級的 AWS API 呼叫，並非用來隔離不同服務之間的權限。在執行個體設定檔層級授予 Bedrock 權限，可能會將這些權限暴露給同一個容器執行個體上的其他工作。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為 Amazon ECS 上呼叫 Amazon Bedrock 的最小權限隔離與無靜態憑證身分驗證。關鍵情境限制是多個 ECS 服務共用同一個 EC2 叢集，必須僅讓單一服務呼叫指定模型 ARN，並使用臨時憑證而非長期金鑰。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** ECS task role 用於為個別工作定義授予專屬的 IAM 臨時憑證權限；它能精準隔離同叢集不同服務的存取範圍並避免靜態憑證，完全符合需求。
  - **B.** IAM 使用者存取金鑰搭配 Secrets Manager 用於安全儲存外部或長期機密；但仍屬於靜態長期憑證，違反 AWS 正式環境應避免靜態憑證的最佳實務。
  - **C.** Amazon Bedrock 長期 API 金鑰用於快速開發或非 IAM 環境的簡易驗證；存於環境變數不僅暴露風險高，也直接違背避免靜態憑證的要求。
  - **D.** EC2 instance profile 用於授予整個容器執行個體與 ECS agent 權限；會讓同叢集上的其他服務共享 Bedrock 呼叫權限，無法達成服務間的最小權限隔離。

---

## 第 15 題｜複選題（選 2 項）
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某精準農業分析廠商運行兩個 Amazon SageMaker AI 推論工作負載。第一個工作負載提供數百個作物產量預測模型，每個地區對應一個模型；這些模型使用相同的 ML 框架，流量零星，且目前運行在各自獨立、使用率偏低的端點上。第二個工作負載則必須對每個請求先套用特徵正規化（feature normalization）容器，再將轉換後的紀錄傳遞給預測容器。ML 工程師必須盡可能降低託管成本，並讓請求流程維持由 SageMaker AI 託管。

ML 工程師應該採取哪兩項動作？

<details>
<summary>查看英文原題</summary>

A precision agriculture analytics vendor runs two Amazon SageMaker AI inference workloads. The first workload serves hundreds of crop-yield forecasting models, one model for each region. These models use the same ML framework, receive sporadic traffic, and currently run on separate underutilized endpoints. The second workload must apply a feature normalization container and then pass the transformed records to a prediction container for each request. The ML engineer must reduce hosting cost where possible and keep the request flow managed by SageMaker AI.

Which TWO actions should the ML engineer take?

</details>

### 選項
- **A.** 將低複雜度的預測請求路由至較小的 Amazon Bedrock 基礎模型。
- **B.** 將地區預測模型託管在 SageMaker AI 多模型端點（multi-model endpoint）上。 ✅ **[正確答案]**
- **C.** 將每個地區預測模型分別放置於多容器端點（multi-container endpoint）上的獨立容器中。
- **D.** 在用戶端應用程式碼中編排兩個獨立的 SageMaker AI 端點。
- **E.** 將正規化與預測容器部署為 SageMaker AI 推論管線（inference pipeline）。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`B, E`

當許多模型可以共用相同的服務容器與端點叢集時，SageMaker AI 多模型端點（multi-model endpoints）非常有效。SageMaker AI 可以從共用基礎設施載入並提供多個模型，而不需要為每個地區模型支付一個幾乎閒置的獨立端點費用，這更適合大量使用相同框架且流量零星的模型。請參閱 SageMaker AI multi-model endpoints [https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html]。

推論管線（inference pipelines）則是循序請求路徑（例如先前處理再預測）的正確心智模型。SageMaker AI 會在端點內依序呼叫各個容器，因此應用程式只需發送一次請求，不需管理獨立端點之間的中間資料傳遞。請參閱 SageMaker AI inference pipelines [https://docs.aws.amazon.com/sagemaker/latest/dg/inference-pipelines.html]。

多容器端點（multi-container endpoint）雖然也能在單一端點背後放置多個容器，但針對數百個相同框架的地區模型採用「一模型一容器」並非最佳成本模式。對於簡單的循序推論工作流程，用戶端編排屬於常見反模式，因為它會增加應用程式複雜度並降低端點的獨立完整性。Amazon Bedrock 提示路由適用於基礎模型提示，但無法整合傳統的 SageMaker AI 預測模型。

**各選項官方回饋（中文）**：
- **A.** 此選項不正確，因為 Amazon Bedrock 提示路由（prompt routing）適用於基礎模型的提示工作負載。地區預測工作負載使用的是既有的 SageMaker AI 模型，因此提示路由無法整合這些已部署的模型，也無法降低其端點託管成本。
- **B.** 此選項正確，因為多模型端點專為在單一端點背後託管大量可共用服務基礎設施的模型而設計。對於跨多個相同框架模型的零星流量，此做法可提高資源使用率並降低維護獨立端點的成本。
- **C.** 此選項不正確，因為針對使用相同框架的模型，為每個地區模型建立獨立容器會增加不必要的容器管理負擔。多容器端點更適合需要不同容器或呼叫模式的情境，而非讓數百個相似模型共用單一服務容器的情境。
- **D.** 此選項不正確，因為用戶端編排會將中間結果傳送到託管端點流程之外。需求明確指出要讓正規化與預測的請求流程由 SageMaker AI 託管。
- **E.** 此選項正確，因為推論管線會將容器串聯起來，使前一個容器的輸出成為下一個容器的輸入。此做法將前處理與預測保留在受管理的 SageMaker AI 端點流程中，無需由用戶端協調中間結果。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 SageMaker AI 的端點成本最佳化與循序推論架構選型。兩個核心需求分別是：合併數百個相同框架且流量零星的模型以降低閒置成本，以及將前處理與預測容器串接為全託管的單一推論流程。
- **🔍 各選項用途**：
  - **A.** Amazon Bedrock 提示路由用於依提示複雜度將生成式 AI 請求導向不同基礎模型；不適用於既有的傳統 SageMaker AI 預測模型。
  - **B.（✅ 正解）** SageMaker AI 多模型端點（MME）可在單一端點與共用容器上動態載入數百個同框架模型；能大幅改善零星流量的資源利用率並節省成本，符合第一項需求。
  - **C.** 多容器端點（MCE）用於在單一端點部署少量不同框架或獨立呼叫的容器；為數百個同框架模型各自建立容器既不經濟也增加維運負擔。
  - **D.** 用戶端應用程式編排是由呼叫端自行串接多個獨立端點；會增加網路往返與程式複雜度，且不符合由 SageMaker AI 託管請求流程的需求。
  - **E.（✅ 正解）** SageMaker AI 推論管線（Inference Pipeline）可在單一端點內依序串接多個容器（如特徵正規化接預測）；由平台自動處理中間資料傳遞，符合第二項需求。

---

## 第 16 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某電動車製造商的 ML 平台團隊使用 AWS CodePipeline 建置自訂推論容器、將映像檔推送至 Amazon ECR，並將模型部署至 Amazon SageMaker AI。安全政策要求，只要應用程式原始碼套件或容器映像檔存在高於核准嚴重程度層級的漏洞，就必須自動停止每次發布。該團隊希望使用受管理的 AWS 功能，並避免人工安全審查關卡。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

An electric vehicle manufacturer’s ML platform team uses AWS CodePipeline to build a custom inference container, push the image to Amazon ECR, and deploy the model to Amazon SageMaker AI. Security policy requires each release to be stopped automatically if either the application source package or the container image has vulnerabilities above an approved severity level. The team wants to use a managed AWS capability and avoid manual security review gates.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 對管線資源與 ECR 儲存庫執行 AWS Config 檢查。當出現組態飄移（configuration drift）或 IAM 政策變更時阻擋發布。
- **B.** 在映像檔推送後執行 Amazon ECR 基本映像檔掃描。在部署前對原始碼與相依套件的發現結果使用人工核准。
- **C.** 在 CodePipeline 中針對原始碼套件與 ECR 映像檔執行 Amazon Inspector 掃描，並在部署前設定嚴重程度閾值。 ✅ **[正確答案]**
- **D.** 針對 CodePipeline 與 ECR 活動執行 CloudTrail 日誌查詢。當出現未經授權的 API 呼叫或失敗的建置步驟時阻擋發布。

### 正確答案與中文解析
**正確答案**：`C`

對於必須同時檢查原始碼成品與容器映像檔的 CI/CD 管線而言，Amazon Inspector 是符合發布把關需求的受管理 AWS 服務。在 CodePipeline 中，可以在部署之前放置一個 Inspector 掃描動作，讓管線在更新 SageMaker AI 端點之前評估掃描結果並套用嚴重程度閾值。

核心觀念在於 CI/CD 安全檢查應在正式環境變更之前執行，並盡可能貼近即將發布的成品。僅掃描映像檔、組態合規檢查與 API 稽核日誌雖然各自都是有用的控制措施，但解決的問題不同：ECR 映像檔掃描專注於映像檔、AWS Config 專注於資源組態狀態，而 CloudTrail 專注於誰呼叫了哪些 AWS API。

如需最新實作細節，請參閱 Amazon Inspector CI/CD 掃描指南 Integrating Amazon Inspector scans into your CI/CD pipeline [https://docs.aws.amazon.com/inspector/latest/user/scanning-cicd.html] 與 CodePipeline 動作參考 Amazon InspectorScan action reference [https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-InspectorScan.html]。容器登錄檔掃描背景資訊請參閱 Amazon ECR image scanning [https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html]。

**各選項官方回饋（中文）**：
- **A.** AWS Config 適合記錄資源組態變更並依據合規規則評估資源，但不會掃描應用程式碼、相依套件或容器映像檔內容中的軟體漏洞。
- **B.** Amazon ECR 基本掃描有助於偵測容器映像檔中的漏洞，但本身無法處理原始碼套件的掃描。此外，人工核准步驟也與自動停止發布、避免人工安全審查關卡的需求相衝突。
- **C.** Amazon Inspector 可整合至 CI/CD 工作流程中，掃描應用程式原始碼成品（artifacts）與容器映像檔。透過設定嚴重程度閾值，當發現結果超過團隊核准的層級時，管線即可在部署前自動失敗並中止。
- **D.** AWS CloudTrail 記錄 API 活動以供稽核與調查。CloudTrail 不會分析原始碼套件或容器映像檔的漏洞，因此無法滿足因漏洞阻擋發布的需求。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 ML CI/CD 管線中的自動化安全漏洞掃描與發布把關（release gating）。核心要求是同時涵蓋「原始碼套件」與「容器映像檔」的漏洞掃描，並依嚴重程度閾值全自動阻擋發布，不可使用人工審查關卡。
- **🔍 各選項用途**：
  - **A.** AWS Config 用於追蹤雲端資源組態變更與合規評估；它不具備掃描應用程式原始碼或容器映像檔內軟體漏洞的功能。
  - **B.** Amazon ECR 基本掃描僅針對推送後的容器映像檔進行基礎漏洞掃描；無法掃描原始碼套件，且加入人工核准違反了全自動把關的要求。
  - **C.（✅ 正解）** Amazon Inspector 整合至 CodePipeline（InspectorScan）可在部署前自動掃描原始碼套件與 ECR 映像檔並設定嚴重程度閾值；能直接自動阻擋不合規的發布，最符合需求。
  - **D.** AWS CloudTrail 用於記錄與稽核 AWS 帳戶的 API 呼叫歷程；無法分析原始碼或容器映像檔中的軟體漏洞。

---

## 第 17 題｜複選題（選 2 項）
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某能源交易公司的 ML 團隊在 Amazon SageMaker AI 中維護一個自訂 PyTorch 價差預測模型。訓練程式碼接受學習率（learning rate）、小批次大小（mini-batch size）、特徵正規化方法（feature-normalization method）與回顧視窗建構（lookback-window construction）等引數。基於可稽核性要求，資料準備選擇在此次重新訓練週期中必須保持不變。團隊希望由 SageMaker AI 啟動候選訓練工作，並提升在保留資料集（holdout dataset）上泛化能力最佳的試驗。

ML 工程師應採取哪兩項動作？（選擇兩項。）

<details>
<summary>查看英文原題</summary>

An energy trading firm's ML team maintains a custom PyTorch price-spread forecasting model in Amazon SageMaker AI. The training code accepts arguments for learning rate, mini-batch size, feature-normalization method, and lookback-window construction. For auditability, the data preparation choices must stay unchanged during this retraining cycle. The team wants SageMaker AI to launch candidate training jobs and promote the trial that generalizes best on a holdout dataset.

Which actions should the ML engineer take? (Select TWO.)

</details>

### 選項
- **A.** 僅在 MLflow 中追蹤候選執行，並在手動比較筆記本實驗輸出後選擇模型。
- **B.** 使用 CloudWatch 基礎設施指標作為調校目標，並依平均 GPU 使用率排序候選工作。
- **C.** 從訓練腳本輸出驗證損失（validation loss），並將調校工作設定為最小化該模型品質指標。 ✅ **[正確答案]**
- **D.** 將資料準備選擇與模型超參數皆設為可調校範圍，並選擇訓練損失（training-loss）最低的試驗。
- **E.** 將學習率與小批次大小設為可調校範圍，並將資料準備選擇作為固定超參數（fixed hyperparameters）傳遞。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`C, E`

SageMaker AI 自動模型調校（automatic model tuning）旨在以不同的超參數值執行多個訓練工作，並使用選定的目標指標比較結果。對於自訂演算法或腳本，工程師必須讓相關指標對調校工作可見，例如由訓練程式碼穩定輸出的驗證損失（validation loss）數值。

關鍵的工程判斷在於決定哪些參數應納入最佳化、哪些必須固定。影響模型學習的超參數（如學習率與小批次大小）適合列為搜尋候選；而基於稽核需求必須保持穩定的資料準備選擇，則應以固定設定傳遞，而非納入搜尋空間。

以訓練損失或基礎設施使用率作為最佳化目標是常見反模式：訓練損失容易獎勵死記硬背（過度擬合），而 GPU 使用率幾乎無法反映預測品質。MLflow 與 CloudWatch 等工具對於實驗追蹤與營運可視性依然很有價值，但無法取代調校工作中的模型品質目標指標。

更多資訊請參閱 SageMaker AI 文件：automatic model tuning [https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning.html]、defining objective metrics [https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-metrics-variables.html] 與 defining hyperparameter ranges [https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-ranges.html]。

**各選項官方回饋（中文）**：
- **A.** MLflow 適合跨實驗追蹤參數、指標、成品與比較結果。然而，僅靠手動比較筆記本無法讓 SageMaker AI 透過自動調校來啟動並管理候選訓練工作。
- **B.** 基礎設施指標有助於診斷訓練期間的瓶頸與容量問題，但不能替代模型品質目標；針對 GPU 使用率最佳化可能會選出在驗證資料上表現不佳的模型。
- **C.** 自訂訓練腳本必須公開一致的模型品質訊號，調校工作才能比較各候選工作。將驗證損失設為最小化目標指標，可使調校過程對齊保留資料集的泛化表現，而非無關的執行特徵。
- **D.** 調校特徵正規化方法與回顧視窗建構違反了保持資料準備不變的要求。此外，依據訓練損失挑選模型可能會偏袒過度擬合（overfit）的模型，無法衡量保留資料集上的泛化能力。
- **E.** 這樣既能讓涉及稽核的資料準備維持不變，又能讓 SageMaker AI 自動模型調校探索不同的模型訓練設定。固定超參數會套用於每個訓練工作，而可調校範圍則定義調校工作要搜尋的數值空間。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 SageMaker AI 自動模型調校（Automatic Model Tuning / HPO）在自訂腳本中的正確設定。核心需求包含：由 SageMaker AI 自動啟動與比較訓練工作、確保稽核相關的資料準備參數固定不變，並以保留資料集的泛化表現（而非訓練損失或硬體指標）作為最佳化目標。
- **🔍 各選項用途**：
  - **A.** MLflow 用於實驗追蹤與紀錄比較；但僅靠手動比較無法讓 SageMaker AI 自動啟動與搜尋候選訓練工作。
  - **B.** CloudWatch GPU 使用率屬於硬體資源監控指標；無法反映模型預測準確度，不能作為模型品質的調校目標。
  - **C.（✅ 正解）** 自訂腳本輸出驗證損失並設為 HPO 最小化目標，能讓 SageMaker AI 依據泛化能力自動評估並選出最佳候選模型，符合需求。
  - **D.** 將資料準備納入搜尋空間違反了稽核固定不變的限制，且以訓練損失挑模型容易選出過度擬合（overfitting）的模型。
  - **E.（✅ 正解）** 在 HPO 中區分可調校超參數（學習率、小批次大小）與固定超參數（資料準備參數），能在遵守稽核限制的前提下進行自動化超參數搜尋，符合需求。

---

## 第 18 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某博物館聯盟的 AI 工程團隊在 Amazon Bedrock 上運行一個策展人助理。每次請求都會先包含相同的安全政策、風格評分標準（style rubric）與館藏描述指示，之後才加上訪客問題與數段檢索到的目錄片段。輸出長度已設有上限，且近期的使用量分析顯示，重複的輸入上下文是主要的成本驅動因素。團隊必須在不移除共用政策文字且不改變檢索行為的情況下降低推論成本。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A museum consortium's AI engineering team runs a curator assistant on Amazon Bedrock. Each request includes the same safety policy, style rubric, and collection-description instructions before adding a visitor question and a few retrieved catalog snippets. Output length is already capped, and recent usage analysis shows that repeated input context is the main cost driver. The team must reduce inference cost without removing the shared policy text or changing retrieval behavior.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 降低每次請求的回應權杖（token）上限，並在每個提示中保持完整的政策與評分標準文字不變。
- **B.** 在每次請求時重新產生共用政策的嵌入向量（embeddings），並在每次檢索前儲存最新的向量。
- **C.** 設定僅以問題文字作為鍵值的應用程式回應快取，並在不驗證檢索上下文的情況下直接回傳快取答案。
- **D.** 使用支援的 Bedrock 模型與區域，在加入變動內容之前快取穩定的提示前綴（prompt prefix）。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

在生成式 AI 工作負載中，成本通常與權杖（token）流量直接相關：冗長的系統指示、對話歷史、檢索上下文與生成輸出都會計入用量。當大量請求重複出現相同的長前綴時，提示快取（prompt caching）是一項實用的最佳化技術，因為它聚焦於請求中穩定的部分，而不必刪除應用程式為了政策或品質所需的內容。

重要的設計細節是將可重複使用的內容集中作為穩定前綴，並將變動內容（如使用者問題與檢索片段）置於該前綴之後。如此一來既能維持助理的原有行為，又能讓支援的 Amazon Bedrock 模型受惠於快取的提示內容。請參閱 Amazon Bedrock prompt caching [https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html] 以了解服務機制，並參閱 Amazon Bedrock cost management [https://docs.aws.amazon.com/bedrock/latest/userguide/cost-management.html] 以了解 Bedrock 成本歸因分析方法。

回應快取在部分具決定性或低風險的情境下有其用途，但對 RAG 助理而言，僅依問題文字快取完整答案並不安全，因為檢索到的證據可能隨時變動。當已知輸入權杖是主要成本來源時，調降輸出長度並非正確的主要槓桿；而每次請求都重新產生嵌入向量更是會增加運算成本卻不減少提示權杖的反模式。

**各選項官方回饋（中文）**：
- **A.** 降低回應權杖上限處理的是輸出權杖，而非已確認為主要成本驅動因素的重複輸入上下文。由於輸出長度已經設有上限，進一步調低上限更有可能影響回答完整性，而無法顯著降低重複的輸入成本。
- **B.** 重複產生嵌入向量會增加嵌入運算成本，並可能造成向量資料庫的頻繁寫入異動。此做法無法減少隨提示發送的輸入權杖數量，未能解決本情境需要最佳化的成本模式。
- **C.** 回應快取雖然可以減少重複的模型呼叫，但僅以問題作為快取鍵值可能會提供過時或缺乏正確依據的答案。檢索片段、目錄更新與使用者上下文皆會影響正確回應，因此此做法有降低品質的風險。
- **D.** 此選項直接針對推升成本的重複輸入上下文進行最佳化。透過將穩定指示置於提示開頭，並將隨請求變動的內容放在後方，應用程式即可重複利用快取的提示前綴，同時維持現有的檢索流程。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 Amazon Bedrock 的推論成本最佳化機制——提示快取（Prompt Caching）。情境關鍵在於「輸入端大量重複的固定指示」是主要成本來源，且要求不可刪減政策文字、不可改變 RAG 檢索行為，輸出也已有上限。
- **🔍 各選項用途**：
  - **A.** 調降輸出 token 上限是用於控制生成長度與輸出成本；但本題瓶頸在重複輸入 token 且輸出已受限，這麼做反而會截斷回答品質。
  - **B.** Embeddings 用於將文字轉為向量以供檢索；每次請求重算固定政策的向量只會徒增運算與向量庫成本，完全無法減少 LLM 的輸入 token。
  - **C.** 應用程式層級回應快取可避免重複推論；但僅以問題文字當作快取鍵會忽略變動的 RAG 檢索片段，導致回傳過時或不準確的答案。
  - **D.（✅ 正解）** Amazon Bedrock Prompt Caching 專門針對跨請求重複出現的穩定提示前綴進行快取並降低輸入計費；既保留完整政策文字又不影響 RAG 流程，完全符合需求。

---

## 第 19 題｜複選題（選 2 項）
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某區域航空公司的收益管理團隊在 Amazon SageMaker AI 端點上託管一個需求預測模型。該模型使用航線、票價艙等、訂位視窗、季節與競爭對手價格等特徵。實際訂位結果會在預測數天後才送達，但在標籤（labels）可用之前，上游資料源可能會引入新類別、遺失值或位移的數值範圍。團隊應採取哪兩項動作來偵測可能影響模型效能的資料分布變化？

<details>
<summary>查看英文原題</summary>

A regional airline's revenue management team hosts a demand forecasting model on an Amazon SageMaker AI endpoint. The model uses features such as route, fare class, booking window, season, and competitor price. Actual booking outcomes arrive several days after prediction time, but upstream feeds can introduce new categories, missing values, or shifted numeric ranges before labels are available. Which TWO actions should the team take to detect data distribution changes that can affect model performance?

</details>

### 選項
- **A.** 等待延遲的真實標籤（ground-truth labels），僅計算準確率指標，並在預測品質下降後才調查資料飄移（data drift）。
- **B.** 監控端點呼叫次數、延遲、錯誤與 CPU 或 GPU 使用率，並在基礎設施指標超過閾值時重新訓練模型。
- **C.** 使用 CloudTrail 稽核 SageMaker API 活動，為異常的管理事件建立警示，並將這些警示作為飄移指標。
- **D.** 將飄移與資料品質分數發佈為 CloudWatch 自訂指標，建立警示（alarms），並在儀表板中檢視趨勢報告。 ✅ **[正確答案]**
- **E.** 擷取正式環境推論輸入，針對具代表性的訓練特徵建立基準線（baseline），並將即時特徵分布與基準線進行比較。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D, E`

偵測資料分布變化始於建立基準線（baseline），通常由具代表性的訓練或驗證資料衍生而來。系統應擷取正式環境的推論輸入並與該基準線比較，讓團隊能夠找出遺失值、格式錯誤的特徵、新出現的類別、非預期數值範圍，以及特徵分布的整體統計位移。

在正式環境的 ML 系統中，真實標籤（ground truth）經常具有延遲性，特別是在預測、詐欺偵測、客戶流失與推薦等工作負載中。正因存在此延遲，輸入資料監控扮演了早期預警系統的角色，而後續的準確率（accuracy）、精確率（precision）、召回率（recall）、F1 或 RMSE 指標則是在標籤送達後用來確認業務表現是否受影響。

在營運面，飄移與資料品質的發現結果應發佈為指標、於儀表板中視覺化並連接警示。Amazon CloudWatch 常用於自訂指標與警示，而 MLflow、基於 Evidently AI 的參考解決方案與 BI 儀表板則可保留報告並支援跨模型版本與部署的調查。

SageMaker 文件描述了相同的核心模式：利用擷取的正式環境資料、基準線統計與約束條件、排程監控、報告與 CloudWatch 指標來進行資料品質監控（儘管考試情境對新建專案傾向較新的 AWS 發布監控方式）。更多資訊請參閱 Data quality monitoring [https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-data-quality.html] 與 Creating a baseline [https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-create-baseline.html]。

**各選項官方回饋（中文）**：
- **A.** 當標籤可用時，準確率指標有助於模型品質監控，但本情境需要更早期的偵測。等到預測品質下降才處理，會錯失在標籤送達前就從正式環境特徵分布偵測輸入飄移的機會。
- **B.** 基礎設施指標對端點健康狀況、容量與可靠性很重要，但無法反映特徵值是否發生分布變化。延遲或使用率上升可能在沒有資料飄移時發生，而資料飄移也可能在端點運作完全健康時悄悄出現。
- **C.** CloudTrail 記錄使用者、角色與 AWS 服務發出的 API 呼叫，適用於稽核與治理。API 活動無法衡量模型輸入特徵的內容或統計分布。
- **D.** 此動作能將飄移偵測轉化為可落地的營運監控工作流程。CloudWatch 指標、警示與儀表板可協助團隊識別隨時間惡化的輸入分布變化，並在模型品質嚴重退化前做出回應。
- **E.** 此動作能直接偵測正式環境輸入在統計上是否與模型訓練或驗證時的資料有所差異。擷取即時輸入並與基準線比較，可在延遲標籤到達前就發現遺失特徵、非預期類別與數值範圍位移。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為「延遲真實標籤（delayed ground truth）」情境下的資料品質與資料飄移（data drift）早期偵測。核心要求是在真實結果送達前，就能偵測上游特徵的新類別、遺失值與數值範圍偏移，並將監控結果轉化為可追蹤的維運告警。
- **🔍 各選項用途**：
  - **A.** 依賴真實標籤的模型品質監控（如準確率）用於事後驗證預測表現；在標籤延遲數天的情境下反應太慢，無法提前預警資料飄移。
  - **B.** 端點延遲、錯誤與 CPU/GPU 指標用於監控基礎設施健康與擴展容量；無法察覺輸入特徵的統計分布或資料品質異常。
  - **C.** CloudTrail 用於稽核管理與 API 操作事件；完全不涉及推論資料內容與特徵分布分析。
  - **D.（✅ 正解）** 將資料品質與飄移分數發佈至 CloudWatch 自訂指標、警示與儀表板，能建立持續性的營運預警機制，符合監控落地需求。
  - **E.（✅ 正解）** 透過資料擷取（Data Capture）收集即時推論輸入並與訓練基準線（Baseline）比對，可在無標籤情況下直接偵測特徵分布變化與資料異常，符合核心需求。

---

## 第 20 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某健康保險理賠自動化團隊使用 Amazon Bedrock 從理賠專員的備註中擷取拒賠原因。精心撰寫的提示（prompt）已經能產生所需的 JSON 結構，但模型仍然會誤解該保險公司專屬的縮寫，並套用錯誤的拒賠代碼。團隊擁有 8,000 筆經過審查的範例，將具代表性的備註與期望的擷取輸出配對起來。團隊希望改善此任務的表現，同時維持重複的提示上下文簡短精簡。

該團隊應該採取哪項動作？

<details>
<summary>查看英文原題</summary>

A health insurance claims automation team uses Amazon Bedrock to extract denial reasons from adjuster notes. A carefully written prompt already produces the required JSON structure, but the model still misunderstands insurer-specific abbreviations and applies the wrong denial codes. The team has 8,000 reviewed examples that pair representative notes with the desired extracted output. The team wants to improve this task while keeping repeated prompt context small.

Which action should the team take?

</details>

### 選項
- **A.** 設定 Amazon Bedrock Guardrails 以阻擋包含無效拒賠代碼的回應。
- **B.** 使用經過審查的輸入輸出範例，對支援的基礎模型進行微調（fine-tune）。 ✅ **[正確答案]**
- **C.** 執行 Amazon Bedrock Model Evaluations 來為輸出評分，並保持提示不變。
- **D.** 將所有經過審查的輸入輸出範例作為少樣本示範（few-shot demonstrations）加入每個提示中。

### 正確答案與中文解析
**正確答案**：`B`

當提示已經能控制輸出格式，但模型仍反覆在特定領域模式上出錯，且手邊有足夠的高品質標記範例時，監督式微調（supervised fine-tuning）通常是較佳的模型客製化技術。微調會利用標記範例讓支援的基礎模型適應特定任務，例如將理賠備註對應至預期的拒賠代碼輸出。Amazon Bedrock 在 Fine-tune a model [https://docs.aws.amazon.com/bedrock/latest/userguide/custom-model-fine-tuning.html] 中說明了此類模型客製化方式。

提示工程（prompt engineering）對於角色指示、範例、約束條件與格式化仍然很有價值，詳見 Prompt engineering concepts [https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html]。然而，將數千筆範例塞進每次提示屬於權杖成本反模式，且可能惡化延遲與費用。Guardrails 用於執行時期的政策控管，模型評估則用於衡量模型行為，兩者都無法教會模型該保險公司的縮寫規則。實務上的流程是先以審查過的範例進行微調，再以評估資料集驗證候選模型後才正式上線。

**各選項官方回饋（中文）**：
- **A.** Guardrails 是執行時期的安全護欄，有助於對請求與回應強制實施安全與政策控制。Guardrails 不會訓練模型去理解專業縮寫，也無法提升特定領域任務的擷取準確度。
- **B.** 此選項正確，因為當團隊擁有大量標記範例且需要模型更可靠地執行特定任務時，監督式微調（supervised fine-tuning）是最合適的做法。微調可以教導模型任務模式與領域慣例，無需在每次請求中加入大量範例。
- **C.** 模型評估（Model Evaluations）有助於依據評估資料集衡量品質、安全性、偏差或任務表現。單靠評估不會客製化模型或修改提示，因此本身無法改善擷取行為。
- **D.** 當只需要少量範例時，少樣本範例確實能改善提示效果。但將數千筆範例放入每次請求並不切實際，會大幅增加權杖使用量，且不會更新模型所學得的行為。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 Amazon Bedrock 基礎模型客製化策略的選擇（Prompt Engineering vs. Fine-tuning vs. Guardrails）。關鍵線索是團隊已擁有大量高品質標記範例（8,000 筆）、模型欠缺特定領域縮寫與代碼對應能力，且必須保持每次請求的提示上下文精簡。
- **🔍 各選項用途**：
  - **A.** Amazon Bedrock Guardrails 用於執行時期的內容安全、PII 過濾與政策把關；無法教導模型理解企業專有縮寫或提升任務準確度。
  - **B.（✅ 正解）** 監督式微調（Fine-tuning）利用大量標記輸入輸出對直接調整模型權重以學會領域慣例；既能提升準確率又能保持推論提示簡短，完全符合需求。
  - **C.** Amazon Bedrock Model Evaluations 用於自動化或人工評測模型表現；僅能衡量現況，無法直接改善模型的擷取能力。
  - **D.** Few-shot prompting 適合在提示中放入少量示範；放入 8,000 筆範例不僅超出實務與成本考量，也違反保持提示上下文精簡的要求。

---

## 第 21 題｜複選題（選 2 項）
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某製藥研究實驗室的 ML 團隊在 Amazon SageMaker AI 中訓練一個臨床筆記分類模型。多位資料科學家使用不同的特徵集與超參數執行筆記本與訓練工作。團隊必須能夠並排比較各次執行、保留足夠的成品（artifacts）以重現選定的執行，並保存模型版本歷程以供審查。

團隊應該採取哪兩項動作？（選擇兩項。）

<details>
<summary>查看英文原題</summary>

A pharmaceutical research lab's ML team trains a clinical note classification model in Amazon SageMaker AI. Several data scientists run notebooks and training jobs with different feature sets and hyperparameters. The team must compare runs side by side, keep enough artifacts to reproduce the selected run, and preserve model version history for review.

Which actions should the team take? (Select TWO.)

</details>

### 選項
- **A.** 將 SageMaker AI 上的 TensorBoard 作為執行血緣（run lineage）與部署核准的權威紀錄系統（system of record）。
- **B.** 每次實驗都覆寫相同的 Amazon S3 模型成品路徑，以簡化下游的可重複部署。
- **C.** 在 MLflow 中註冊每個候選模型版本，並附上其評估結果與相關成品。 ✅ **[正確答案]**
- **D.** 在 MLflow 中追蹤每次 SageMaker AI 訓練執行，並記錄參數、指標與模型成品。 ✅ **[正確答案]**
- **E.** 依賴每個訓練工作的 CloudWatch CPU、GPU 與記憶體指標來選擇最佳模型執行。

### 正確答案與中文解析
**正確答案**：`C, D`

可重現的 ML 實驗取決於同時捕捉每次執行的組態設定與產出結果。在 SageMaker AI 中，MLflow 是追蹤執行層級細節（如參數、超參數、指標與成品）的合適工具，讓團隊得以比較實驗並稽核模型的產出過程。SageMaker AI 受管理 MLflow 文件在 SageMaker AI managed MLflow overview [https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html] 中介紹了這些實驗追蹤與比較功能，並在 Track experiments and log metrics with MLflow [https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow-track-experiments-log-metrics.html] 提供記錄指引。

模型版本歷程則是另一個相關但獨立的面向。將候選模型版本連同評估結果一同註冊，可協助審查者清楚了解測試的是哪個成品、達成的指標為何，以及核准或拒絕的原因。CloudWatch 與 TensorBoard 依然很有價值，但解決的是不同問題：此處提到的 CloudWatch 使用率指標用於監控基礎設施，而 TensorBoard 用於深入檢視訓練行為。可重現的工作流程應避免可變動的成品路徑，因為覆寫同一個 S3 路徑會破壞執行紀錄、指標與該次執行所產出確切模型成品之間的追蹤關聯。

**各選項官方回饋（中文）**：
- **A.** TensorBoard 適合檢視訓練曲線、梯度分布、權重直方圖與其他模型訓練行為。它並非用於管理實驗血緣、模型版本控制與審查歷程的最佳權威紀錄系統。
- **B.** 覆寫相同的成品位置會讓人難以辨別哪個模型檔案是由哪一次特定執行所產生。可重現的實驗需要具備可追蹤性與版本控制的成品，而非可變動的「最新」成品路徑。
- **C.** 此動作保留了候選模型的版本化紀錄，以及用於評估模型的證據。透過登錄檔或實驗追蹤系統，可避免團隊僅依賴最新的筆記本狀態或未受追蹤的模型檔案。
- **D.** 此動作支援可重現的實驗流程，因為 MLflow 能完整記錄每次訓練執行的輸入與輸出。記錄參數、純量指標與成品可為團隊提供比較各次執行與重現選定模型所需的上下文。
- **E.** CPU、GPU 與記憶體使用率指標適用於基礎設施監控與識別資源瓶頸。單靠這些使用率指標無法捕捉重現與比較模型執行所需的實驗參數、成品、血緣或版本歷程。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 SageMaker AI 上使用受管理 MLflow 進行實驗追蹤（Experiment Tracking）、可重現性（Reproducibility）與模型版本管理（Model Registry）。核心需求是多人協作時能並排比較試驗、保留完整成品以重現結果，並維護可供審查的模型版本歷程。
- **🔍 各選項用途**：
  - **A.** TensorBoard 用於視覺化訓練過程中的損失曲線、梯度與權重分布；不適合當作實驗血緣管理與模型核准歷程的權威紀錄系統。
  - **B.** 覆寫單一 S3 路徑會銷毀歷史模型成品；直接破壞可重現性與版本可追溯性，屬於嚴重的 MLOps 反模式。
  - **C.（✅ 正解）** 在 MLflow 註冊候選模型版本並關聯評估結果與成品，能建立完整的版本歷程與審查依據，符合模型治理需求。
  - **D.（✅ 正解）** 在 MLflow 記錄每次訓練的參數、指標與成品，可讓多人並排比較實驗並完整重現選定執行，符合實驗追蹤需求。
  - **E.** CloudWatch CPU/GPU/記憶體指標用於監控硬體資源使用率；無法評估模型預測表現，也無法提供實驗比較與版本歷程。

---

## 第 22 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某零售媒體聯播網的 ML 工程團隊在 Amazon SageMaker AI 即時端點（real-time endpoint）上託管一個文字分類模型。該模型負責為廣告主於夜間大量湧入的產品摘要（product feeds）進行評分。下游系統只要求在隔天營業時間開始前完成所有評分，且沒有使用者在等待即時回應。該端點白天大部分時間處於閒置狀態，卻必須依照夜間尖峰提交量來配置容量。哪個解決方案最能降低推論成本，同時維持可接受的處理效能？

<details>
<summary>查看英文原題</summary>

A retail media network's ML engineering team hosts a text classification model on an Amazon SageMaker AI real-time endpoint. The model scores advertiser-submitted product feeds that arrive in large bursts overnight. The downstream system only requires all scores by the start of the next business day, and no user is waiting for an immediate response. The endpoint is idle most of the day, but it must be sized for peak overnight submissions. Which solution will best reduce inference cost while maintaining acceptable processing performance?

</details>

### 選項
- **A.** 透過權重剪枝（pruning weights）壓縮模型，並繼續使用即時端點處理所有請求。
- **B.** 將工作負載移轉至 SageMaker AI 非同步推論端點（asynchronous inference endpoint），並針對佇列中的請求自動調整容量。 ✅ **[正確答案]**
- **C.** 將即時端點設定為最小執行個體數，讓一個執行個體全天持續運作。
- **D.** 將模型部署在較大的即時端點執行個體上，並提高自動擴展（autoscaling）的最大容量。

### 正確答案與中文解析
**正確答案**：`B`

當工作負載可以容忍延遲結果時，非同步推論（asynchronous inference）通常比即時端點（real-time endpoint）更合適。即時推論針對立即請求與回應行為進行最佳化，這往往迫使團隊即使在流量閒置或突發的情況下，也必須維持常駐容量。

在此情境中，業務需求是在下一個營業日前完成整體吞吐量，而非互動式低延遲。SageMaker AI 非同步推論端點支援正確的權衡：將突發流量排入佇列、在容量可用時依序處理請求，避免僅圍繞短暫尖峰時段來配置全天端點（且閒置時可縮減至零）。

模型壓縮技術（如剪枝、量化與知識蒸餾）固然是有價值的成本最佳化手段，但它們會改變模型部署特性，且必須評估對品質的影響。擴大即時容量或維持全天最小執行個體則著重於延遲與可用性，而非題目所述的延遲處理需求。

如需選擇推論選項的詳細資訊，請參閱 SageMaker AI deployment options for inference [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html] 與 SageMaker AI cost optimization best practices for inference [https://docs.aws.amazon.com/sagemaker/latest/dg/inference-cost-optimization.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項不正確，因為剪枝雖然能減少模型資源需求，但需要額外的品質驗證，且無法直接解決即時託管與延遲處理之間的不匹配。本情境希望在不改變模型品質特性的情況下降低託管成本。
- **B.** 此選項正確，因為非同步推論專為不需要立即回應的工作負載而設計。它讓團隊能透過受管理的佇列模式處理突發請求，而不必整天維持依尖峰配置的即時容量。
- **C.** 此選項不正確，因為保留最小即時執行個體雖然能維持端點可用性，但不適合對延遲要求寬鬆的工作負載。團隊在漫長的閒置期間仍需為全天候運作的即時容量付費。
- **D.** 此選項不正確，因為較大的即時執行個體雖增加了可用容量，但無法解決閒置時間的成本問題。該工作負載不需要低延遲回應，因此針對尖峰吞吐量最佳化即時端點並非最佳成本權衡。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 Amazon SageMaker AI 推論部署選項的成本最佳化。關鍵情境特徵是「夜間突發大量請求、白天幾乎閒置、無須即時回應（隔天營業前完成即可）」，因此應捨棄常駐的即時端點，改用具備佇列與可自動擴縮容量的非同步推論。
- **🔍 各選項用途**：
  - **A.** 模型剪枝屬於模型壓縮技術，用於減少單次推論的運算量；但無法解決白天閒置仍需維持即時端點計費的架構錯配，且可能影響準確率。
  - **B.（✅ 正解）** SageMaker AI 非同步推論端點透過內部佇列緩衝突發請求並依佇列長度自動擴縮（無流量時甚至可縮減至零）；完美契合夜間突發與容忍延遲的降本需求。
  - **C.** 即時端點設定最小執行個體數用於確保低延遲冷啟動與常駐可用性；在白天長期閒置的情境下會造成持續性的無謂開銷。
  - **D.** 改用更大即時執行個體與提高擴展上限是為了解決高併發低延遲瓶頸；無法消除閒置成本，反而會進一步推升費用。

---

## 第 23 題｜複選題（選 2 項）
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某市政府交通局正在建置停車證申請的收件工作流程。該工作流程會接收包含印刷文字、手寫項目與表格的掃描 PDF 表單，同時也會收到居民的自由格式書面意見。交通局需要從表單中擷取結構化資料，並辨識書面意見中的情緒（sentiment）與關鍵片語（key phrases）。交通局希望使用受管理的 AWS AI 服務，並將自訂 ML 開發降至最低。

哪兩項動作能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A city transportation department is building an intake workflow for parking permit applications. The workflow receives scanned PDF forms that contain printed text, handwritten entries, and tables. The workflow also receives free-form written comments from residents. The department needs to extract structured data from the forms and identify sentiment and key phrases in the comments. The department wants to use managed AWS AI services with the least custom ML development.

Which TWO actions will meet these requirements?

</details>

### 選項
- **A.** 使用 Amazon Textract 判斷居民書面意見中的關鍵片語、情緒與實體（entities）。
- **B.** 使用 Amazon Textract 從申請證件檔案中擷取印刷與手寫文字、表單欄位與表格。 ✅ **[正確答案]**
- **C.** 使用 Amazon Transcribe 將掃描的申請檔案轉換為可搜尋的結構化文字紀錄。
- **D.** 使用 Amazon Rekognition 從每個申請證件檔案中擷取印刷文字、表單欄位與表格結構。
- **E.** 使用 Amazon Comprehend 偵測居民書面意見中的關鍵片語與情緒。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`B, E`

AWS AI 服務屬於預訓練服務，能直接對應常見的業務任務。Amazon Textract 適合文件處理，因為它能從文件（包含表單與表格）中擷取文字與結構化資料。請參閱 Amazon Textract Developer Guide overview [https://docs.aws.amazon.com/textract/latest/dg/what-is.html]。

Amazon Comprehend 則更適合對既有文字進行自然語言理解，例如在居民意見中找出關鍵片語、實體、語言與情緒。Amazon Comprehend insights 文件 [https://docs.aws.amazon.com/comprehend/latest/dg/concepts-insights.html] 說明了這些 NLP 洞察類型。

干擾選項將相鄰的 AI 服務與所需業務任務混淆：Amazon Rekognition 用於分析影像與視訊，並非解析表單欄位與表格結構的文件理解服務；Amazon Transcribe 用於自動語音辨識，適用於音訊輸入而非掃描文件。實務考試的判斷方式是精準對應輸入模態與業務輸出：文件對應 Textract、文字洞察對應 Comprehend、影像或視訊對應 Rekognition、語音則對應 Transcribe。

**各選項官方回饋（中文）**：
- **A.** Amazon Textract 從表單與表格等檔案中擷取文字與文件結構，並不提供分析書面意見情緒與關鍵片語所需的自然語言處理（NLP）洞察擷取功能。
- **B.** Amazon Textract 是用於從文件擷取文字與結構化資訊的受管理 AI 服務。它非常適合處理包含文字、鍵值對（key-value）欄位與表格的掃描表單，無需自行建置 OCR 模型。
- **C.** Amazon Transcribe 是將音訊中的語音轉換為文字的服務。停車證申請書是掃描文件，因此需要的是文件擷取服務，而非自動語音辨識（ASR）服務。
- **D.** Amazon Rekognition 專為影像與視訊分析而設計，包含偵測物體、場景、人臉與影像中的文字。它並非用於從掃描文件中擷取結構化表單欄位與表格關聯的正確服務。
- **E.** Amazon Comprehend 是用於從文字擷取洞察的受管理自然語言處理（NLP）服務。它可以以最少的自訂 ML 開發，分析書面意見中的關鍵片語與情緒等洞察。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 AWS 受管理 AI 服務的模態與任務對應（以最少自訂開發完成需求）。兩個任務分別是「掃描 PDF 表單（含手寫與表格）的結構化擷取」與「自由文字的情緒與關鍵片語分析」。
- **🔍 各選項用途**：
  - **A.** Amazon Textract 專長是文件 OCR 與表單/表格結構擷取；不具備情緒分析與關鍵片語偵測等 NLP 語意分析功能。
  - **B.（✅ 正解）** Amazon Textract 能直接從掃描 PDF 擷取印刷/手寫文字、鍵值對表單欄位與表格結構，無需自訂模型，符合第一項需求。
  - **C.** Amazon Transcribe 是自動語音轉文字（ASR）服務，處理的是音訊檔而非掃描 PDF 文件。
  - **D.** Amazon Rekognition 專注於電腦視覺（影像與視訊中的物件、人臉與零星文字偵測）；不支援複雜文件表單欄位與表格結構解析。
  - **E.（✅ 正解）** Amazon Comprehend 是全託管 NLP 服務，內建情緒分析、關鍵片語與實體擷取功能，符合第二項書面意見分析需求。

---

## 第 24 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某法律科技新創公司的 AI 團隊正在建置 Amazon Bedrock Flows，用於起草例行合約審查問題的回覆。多個工作流程必須使用同一套經過嚴格測試的指示集，且提示（prompt）更新必須集中管理，而非複製貼上到每個工作流程中。團隊希望每個工作流程在編排過程中都能呼叫已核准的受管理提示。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A legal technology startup's AI team is building Amazon Bedrock Flows that draft responses to routine contract review questions. Several workflows must use the same carefully tested instruction set, and prompt updates must be managed centrally instead of copied into each workflow. The team wants each workflow to call the approved managed prompt during orchestration.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 在 Amazon Bedrock Prompt Management 中建立可重複使用的提示，建立版本，並在每個 Flow Prompt 節點中參照其 ARN。 ✅ **[正確答案]**
- **B.** 將指示文字儲存在 Amazon Bedrock 知識庫（knowledge base）中，並在每次模型呼叫前將其作為上下文檢索出來。
- **C.** 在每個 Amazon Bedrock Flow Prompt 節點中將指示文字定義為內嵌提示（inline prompt），並在修改措辭時逐一編輯每個流程。
- **D.** 將指示文字儲存在 Amazon S3 中，並在每個流程中使用 AWS Lambda 函式於推論前載入該文字。

### 正確答案與中文解析
**正確答案**：`A`

Amazon Bedrock Prompt Management 專為可測試、共享、版本控制，並供應用程式或編排元件重複使用的提示而設計。在此情境中，關鍵設計選擇是避免將相同的指示文字複製到多個流程中，因為複製的提示容易隨時間產生分歧（drift），使版本發布更難控管。

Bedrock Flow 可以包含一個 Prompt 節點，透過 ARN 直接使用來自 Prompt Management 的提示，而無需在流程中內嵌撰寫提示。建立提示版本可為團隊提供穩定的提示組態供正式流程參照，同時能獨立測試較新的草稿修訂。知識庫解決的是不同的問題（為 RAG 檢索外部上下文），而 Amazon S3 加上自訂程式碼則會重複造輪子，卻缺乏原生的提示生命週期控制功能。更多資訊請參閱 Overview of Amazon Bedrock Prompt Management [https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html] 與 Amazon Bedrock Flows node reference [https://docs.aws.amazon.com/bedrock/latest/userguide/flows-nodes.html]。

**各選項官方回饋（中文）**：
- **A.** 此解決方案將 Amazon Bedrock Prompt Management 作為可重複使用指示集的中央管理位置。Bedrock Flow 可以使用 Prompt 節點參照受管理提示，讓多個工作流程呼叫同一套已核准的提示組態，而不必重複複製提示文字。
- **B.** 知識庫是為了支援檢索增強生成（RAG），依據使用者查詢檢索相關來源內容。它並非用來管理工作流程所需的可重複使用角色指示、提示範本或已核准提示組態的正確位置。
- **C.** 內嵌提示對於簡單或一次性的工作流程邏輯可能很方便，但會在多個工作流程之間重複複製指示集。這會增加營運負擔，因為每當共用提示變更時，都必須分別更新並重新測試每個流程。
- **D.** 此做法雖然可以集中儲存原始文字，但繞過了 Amazon Bedrock 的受管理提示生命週期。它增加了自訂擷取程式碼，且無法提供原生的提示管理功能（如測試、版本控制，以及由支援提示的工作流程元件直接重複使用）。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 Amazon Bedrock Prompt Management 與 Amazon Bedrock Flows 的原生整合。核心需求是讓多個工作流程集中共用同一套經過測試與版本控管的核准提示，避免複製貼上造成的維護困難與設定分歧。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon Bedrock Prompt Management 提供提示集中建立、測試與不可變版本控管，並可透過 ARN 讓各個 Bedrock Flow Prompt 節點直接參照，完全符合需求。
  - **B.** Amazon Bedrock Knowledge Bases 用於 RAG 語意檢索外部知識文件；不適合用來存放與版本控管固定的系統提示範本。
  - **C.** 在 Flow 中使用內嵌提示（inline prompt）僅適合單一流程的獨立邏輯；多流程重複複製會違反集中管理原則並提高維護成本。
  - **D.** 使用 S3 搭配 Lambda 載入提示雖然能集中存放文字，但需自行維護程式碼，且失去了 Bedrock 原生的提示測試與版本管理功能。

---

## 第 25 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某非營利職涯發展組織正在準備存放在 Amazon S3 中的歷史聊天紀錄，以訓練一個用來分派求職者請求的文字分類模型。這些紀錄在自由文字訊息欄位中包含了電子郵件地址、電話號碼與政府核發的身分識別號碼。資料工程團隊需要一個可重複執行的低程式碼（low-code）資料準備步驟，在將整理後的訓練資料集寫回 Amazon S3 之前，將敏感數值匿名化。團隊不需要為已部署的生成式 AI 應用程式強制實施執行時期政策。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A nonprofit workforce development group is preparing historical chat transcripts in Amazon S3 to train a text classification model that routes job-seeker requests. The transcripts contain email addresses, phone numbers, and government-issued identifiers inside free-text message fields. The data engineering team needs a repeatable, low-code preparation step that anonymizes the sensitive values before the curated training dataset is written back to Amazon S3. The team does not need to enforce runtime policy for a deployed generative AI application.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 在 S3 儲存貯體上啟用 SSE-KMS 加密並更新訓練角色權限，然後直接從受保護的來源物件訓練分類器。
- **B.** 建立 Amazon Athena 檢視表（view）以在 SELECT 查詢中隱藏識別碼欄位，然後從 Amazon S3 中剩餘的文字欄位訓練分類器。
- **C.** 建立一個套用 PII 遮罩（masking）或雜湊（hashing）步驟的 AWS Glue DataBrew 配方（recipe），然後執行工作將整理後的資料集寫入 Amazon S3。 ✅ **[正確答案]**
- **D.** 為未來的應用程式設定 Amazon Bedrock Guardrails 敏感資訊過濾器，然後直接從 Amazon S3 中未變更的來源物件訓練分類器。

### 正確答案與中文解析
**正確答案**：`C`

在訓練資料準備階段，關鍵區別在於「保護資料的存取權限」與「實際轉換資料集使敏感數值不再暴露給模型」。可重複的準備工作流程應在訓練前修改紀錄內容，例如對整理後的資料集中的 PII 數值進行遮罩、雜湊、替換或刪除。

AWS Glue DataBrew 是一項視覺化資料準備服務，可建立可重複使用的配方（recipes）並執行工作，從 Amazon S3 等來源讀取資料，再將轉換後的資料寫回 Amazon S3。其專為 PII 設計的配方動作適用於遮罩與雜湊敏感數值等資料準備場景，相較於仰賴推論時期的控制，更適合 ML 訓練管線。請參閱 AWS Glue DataBrew PII protection overview [https://docs.aws.amazon.com/databrew/latest/dg/personal-information-protection.html] 與 AWS Glue DataBrew PII recipe steps [https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.pii.html]。

Amazon Bedrock Guardrails 雖然可以在提示與回應中遮罩或阻擋敏感資訊，但這些防護機制運作於應用程式執行流程中，適用於執行時期的負責任 AI 控制，不能替代訓練分類器前的資料清理工作。良好的 ML 實務同樣區分這兩者：資料集完整性與隱私清理發生在訓練之前，而 Guardrails 則在使用期間強制執行政策。請參閱 Amazon Bedrock Guardrails sensitive information filters [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html]。

使用 SSE-KMS 加密與存取控制雖然依然重要，但無法將內容匿名化。同樣地，用 Athena 隱藏識別碼欄位無法處理嵌入在自由文字中的 PII，而刪除整個文字欄位則會破壞訓練路由模型所需的關鍵訊號。

**各選項官方回饋（中文）**：
- **A.** 使用 AWS KMS 進行伺服器端加密有助於保護靜態資料，並可搭配 IAM 權限進行存取控制。但加密並不會對仍存在於訓練紀錄中的個人識別資訊（PII）數值進行編修、遮罩或匿名化。
- **B.** Athena 檢視表雖然可以在查詢中隱藏整個欄位，但本情境中的敏感數值是嵌入在自由文字欄位內的。僅靠欄位篩選無法遮罩出現在模型訓練所需文字中的 PII。
- **C.** 此選項利用受管理的視覺化資料準備工作流程，在資料用於訓練之前套用可重複的轉換步驟。在準備好的資料集中遮罩或雜湊敏感數值，直接滿足了將自由文字訓練資料中 PII 匿名化的需求。
- **D.** Amazon Bedrock Guardrails 旨在於應用程式請求與回應期間套用安全性與敏感資訊控制。它不會在模型訓練開始前清理或匿名化歷史訓練資料集。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為訓練前（pre-training）的低程式碼 PII 匿名化資料準備。核心需求是在寫回 S3 供訓練前，針對「自由文字欄位內嵌的 PII」進行可重複的遮罩或雜湊處理，而非僅做靜態加密、欄位隱藏或推論時期防護。
- **🔍 各選項用途**：
  - **A.** S3 SSE-KMS 用於保護靜態儲存的資料加密與金鑰權限控管；讀取解密後 PII 仍明文存在於訓練文字中，未達成匿名化。
  - **B.** Amazon Athena 檢視表用於查詢時篩選或隱藏整個結構化欄位；無法偵測並遮罩嵌在自由文字內容裡的 PII。
  - **C.（✅ 正解）** AWS Glue DataBrew 提供視覺化低程式碼配方（recipes）與內建 PII 偵測、遮罩與雜湊轉換，可重複執行並將匿名化資料寫回 S3，完全符合需求。
  - **D.** Amazon Bedrock Guardrails 是生成式 AI 應用程式執行時期的輸入/輸出過濾護欄；無法在訓練前清理歷史 S3 訓練資料集。

---

## 第 26 題｜複選題（選 2 項）
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某農業分析合作社的 ML 工程團隊運行 Amazon SageMaker AI Studio 筆記本與訓練工作，從 Amazon S3 讀取作物影像。團隊正在同一工作負載中加入 Amazon Bedrock 摘要功能。安全團隊要求資料存取與模型推論流量不得經過公有網際網路、筆記本與訓練資源不得置於公開可路由子網路（publicly routable subnets），且網路控制必須遵循最小權限原則。

ML 工程師應採取哪兩項動作？

<details>
<summary>查看英文原題</summary>

An agricultural analytics cooperative's ML engineering team runs Amazon SageMaker AI Studio notebooks and training jobs that read crop imagery from Amazon S3. The team is adding an Amazon Bedrock summarization feature to the same workload. The security team requires that data access and model inference traffic must not traverse the public internet, notebook and training resources must not be placed in publicly routable subnets, and network controls must follow least privilege.

Which TWO actions should the ML engineer take?

</details>

### 選項
- **A.** 將 SageMaker AI 網域（domain）與訓練工作設定為使用 VPC 中的私有子網路（private subnets）與安全群組（security groups）。 ✅ **[正確答案]**
- **B.** 為 Amazon S3 與 Amazon Bedrock 建立 VPC 端點（VPC endpoints），並透過 IAM 政策限制端點存取。 ✅ **[正確答案]**
- **C.** 連結網際網路閘道（internet gateway），並對所有模型、筆記本與資料來源流量使用 NAT 閘道（NAT gateways）。
- **D.** 允許對外流量連線至任何目的地，並仰賴 KMS 加密保護所有訓練成品。
- **E.** 將筆記本應用程式放置在公有子網路中，並僅允許來自辦公室 CIDR 範圍的 HTTPS 輸入存取。

### 正確答案與中文解析
**正確答案**：`A, B`

針對隔離的 ML 環境，實務模式是將運算資源（如 SageMaker AI Studio 應用程式與訓練工作）放置於私有子網路中，接著針對所需的 AWS API 使用嚴格限縮的安全群組與私有服務連線。如果工作負載在存取資料、呼叫模型或下載相依套件時仍仰賴寬鬆的對外網際網路存取，光有私有子網路並不足夠。

VPC 端點（VPC endpoints）是關鍵的配套控制措施。S3 端點讓工作負載能私密存取 S3，而透過 AWS PrivateLink 建立的 Amazon Bedrock 介面端點（interface endpoint）則讓應用程式在不經由公有網際網路路由的情況下呼叫支援的 Bedrock API。端點政策與 IAM 政策接著能在網路配置之外再提供授權控制。

當需求是網路隔離時，公有子網路、網際網路閘道與無限制的對外規則皆屬於常見反模式。KMS 對靜態資料保護至關重要，但不會改變請求所走的網路路徑。NAT 閘道適合受控的對外網際網路存取，但當工作負載必須避免經過公有網際網路時，並不能取代特定服務的 VPC 端點。

請參閱 AWS 文件：SageMaker AI domain onboarding with VPC settings [https://docs.aws.amazon.com/sagemaker/latest/dg/onboard-vpc.html]、running SageMaker AI training jobs in a VPC [https://docs.aws.amazon.com/sagemaker/latest/dg/train-vpc.html]、Amazon Bedrock interface VPC endpoints [https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html] 與 security groups for your VPC [https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html]。

**各選項官方回饋（中文）**：
- **A.** 此動作將 SageMaker AI 資源置於受控的 VPC 網路內，而非公開可路由子網路。安全群組可以限制允許的流量路徑，使筆記本與訓練工作負載僅與必要的服務及資源通訊。
- **B.** VPC 端點提供從 VPC 到支援的 AWS 服務之私有連線，無需將流量導向公有網際網路。端點政策與 IAM 權限有助於為服務存取強制實施最小權限原則。
- **C.** NAT 閘道雖然可支援私有子網路的對外連線，但經過 NAT 閘道與網際網路閘道的流量仍然走公有網際網路路徑。此動作無法滿足私有存取 S3 與 Bedrock 的需求。
- **D.** KMS 加密可保護靜態資料並支援加密工作流程，但加密無法提供網路隔離。允許對外流量連線至任何目的地也與最小權限的網路控制需求相衝突。
- **E.** 依 CIDR 限制輸入存取雖可降低暴露面，但公有子網路仍具備公開可路由的網路路徑。此動作不符合將筆記本與訓練資源排除於公開可路由子網路之外的需求。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 SageMaker AI 與 Amazon Bedrock 的 VPC 私有網路隔離與最小權限控制。核心限制包含三點：運算資源不可放在公有子網路、存取 S3 與 Bedrock 不可經過公有網際網路，以及網路與存取控制皆須遵循最小權限原則。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 將 SageMaker AI 網域與訓練工作部署在 VPC 私有子網路並搭配安全群組，能確保運算資源不暴露於公開可路由網路並限縮允許的流量路徑，符合需求。
  - **B.（✅ 正解）** 建立 S3 與 Bedrock 的 VPC 端點（含 AWS PrivateLink）並搭配 IAM/端點政策，讓資料讀取與模型推論完全走 AWS 內部私有骨幹網路並落實最小權限，符合需求。
  - **C.** NAT 閘道搭配網際網路閘道用於讓私有子網路存取公有網際網路；流量仍會行經公網，違反不可經過公有網際網路的要求。
  - **D.** KMS 加密僅保護靜態資料內容而不提供網路隔離，且開放所有對外目的地違背了最小權限網路控制原則。
  - **E.** 即使以辦公室 CIDR 限制輸入，將筆記本放在公有子網路仍直接違反資源不得置於公開可路由子網路的規定。

---

## 第 27 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家海運貨物保險公司的 ML 團隊正在 Amazon SageMaker Data Wrangler 中準備表格式理賠資料集。該團隊將訓練一個在學習過程中會使用資料列之間距離的模型。資料集包含 `claim_amount`、`vessel_age_years` 和 `route_distance_nm`。`claim_amount` 呈現長尾分佈（long tail），包含少數極大值，且各數值欄位的單位與數值範圍差異很大。

在訓練之前，ML 工程師應該採用哪種特徵工程（feature engineering）方法？

<details>
<summary>查看英文原題</summary>

A marine cargo insurer's ML team is preparing a tabular claims dataset in Amazon SageMaker Data Wrangler. The team will train a model that uses distances between rows during learning. The dataset contains claim_amount, vessel_age_years, and route_distance_nm. claim_amount has a long tail with a few very large values, and the numeric columns use very different units and ranges.

Which feature engineering approach should the ML engineer use before training?

</details>

### 選項
- **A.** 使用 SageMaker Data Wrangler 對 `claim_amount` 進行獨熱編碼（one-hot encoding），並保持數值欄位的範圍不變。
- **B.** 使用 SageMaker Data Wrangler 刪除高 `claim_amount` 的資料列，並保留其餘的原始數值欄位。
- **C.** 使用 SageMaker Data Wrangler 對 `claim_amount` 套用對數轉換（log transform），並將數值欄位進行標準化（standardize）。 ✅ **[正確答案]**
- **D.** 使用 SageMaker Data Wrangler 對每個數值欄位進行分箱（binning），並使用類別指標進行訓練。

### 正確答案與中文解析
**正確答案**：`C`

特徵工程應該在保留資料原意的同時，讓特徵表示方式對模型更有幫助。對於單位差異很大的數值特徵，標準化（standardization）或正規化（normalization）能防止對距離敏感的演算法僅因數值範圍較大就賦予某特徵過高權重。對於呈長尾分佈的正值特徵，對數轉換（log transformation）能壓縮極端值，避免模型過度受少數大額觀測值主導。

除非確定離群值屬於錯誤資料、機器人活動或超出模型目標母體範圍，否則直接移除離群值是具風險的捷徑。分箱（binning）與獨熱編碼（one-hot encoding）在其他情境下可以是有效的特徵工程技術，但當模型仍需要連續距離資訊時並不適用。Amazon SageMaker Data Wrangler 專為訓練前的資料準備與特徵轉換而設計，詳見 Amazon SageMaker Data Wrangler 文件 [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler.html]。實務上的思考原則是：轉換特徵是為了讓模型獲得更好的資料表示，而不是因為異常值難以處理就將其捨棄。

**各選項官方回饋（中文）**：
- **A.** 獨熱編碼通常用於類別型數值，而非具有大量可能值的連續金額數值。若讓數值欄位維持差異懸殊的尺度，會導致基於距離的學習演算法過度重視數值範圍較大的特徵。
- **B.** 只有在團隊確認極端值屬於無效資料或不具建模問題代表性時，才適合將其移除。刪除有效的高額理賠紀錄會造成訓練資料偏差，而且其餘原始欄位仍存在尺度不相容的問題。
- **C.** 此方法同時解決了情境中的兩個關鍵資料準備問題。對數轉換能降低正值長尾特徵極端值的影響力，而標準化能讓數值特徵在依賴資料列距離的模型中更具可比性。
- **D.** 分箱在某些情況下很有用，但對所有數值特徵都進行分箱會遺失有用的順序與量級資訊。這種做法也無法直接讓跨不同單位與範圍的連續數值距離變得可比較。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為距離型模型（distance-based model）在訓練前的數值特徵前處理。情境關鍵在於 `claim_amount` 具正偏態長尾極端值，且多數值欄位單位與尺度差異極大，因此必須同時處理偏態分佈與特徵尺度不一致的問題，且不能隨意刪除有效高額理賠樣本。
- **🔍 各選項用途**：
  - **A.** 獨熱編碼（one-hot encoding）用於將離散類別特徵轉為二元向量，不適用於連續金額數值，且未解決多欄位尺度差異過大的問題。
  - **B.** 刪除高理賠金額資料列屬於移除離群值做法，但在海運保險中高額理賠通常是有效關鍵樣本，刪除會引入偏差且未標準化其餘欄位。
  - **C.（✅ 正解）** 對數轉換（log transform）可壓縮正值長尾分佈的極端值，標準化（standardization）則統一各數值特徵尺度，完全符合距離型模型需求，為正解。
  - **D.** 分箱（binning）可將連續變數離散化以捕捉非線性或降低雜訊，但套用於所有欄位會喪失精確的連續距離與量級資訊，不適合本題模型。

---

## 第 28 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一所大學圖書館的 AI 工程團隊在 Amazon Bedrock 上運行一個基於 RAG 的研究助理。該助理在生成回答前會先從知識庫（knowledge base）檢索段落。在每週的文件擷取（ingestion）作業之後，圖書館員有時會發現回答所依據的是過時或不相關的段落。圖書館員可以檢視抽樣後的生產環境問題，但無法標註每一筆請求。該團隊需要持續監控機制，以偵測檢索品質問題並協助工程師調查實際使用了哪些來源段落。

哪個解決方案最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A university library's AI engineering team runs a RAG-based research assistant on Amazon Bedrock. The assistant retrieves passages from a knowledge base before generating answers. After weekly document ingestion jobs, librarians sometimes find that answers are based on outdated or irrelevant passages. The librarians can review a sampled set of production questions, but they cannot label every request. The team needs ongoing monitoring that detects retrieval-quality problems and helps engineers investigate which source passages were used.

Which solution will best meet these requirements?

</details>

### 選項
- **A.** 針對抽樣的生產環境請求擷取被檢索到的文件 ID 與段落，將其與經審查的預期來源進行比對，並將檢索品質指標與警示發布至 CloudWatch。 ✅ **[正確答案]**
- **B.** 執行 CI/CD 提示詞（prompt）測試，針對每個候選版本將最終回答與標準答案進行完全字串比對（exact golden strings），若字串不符則阻擋發布，並將部署品質警示發布至 CloudWatch。
- **C.** 每次語料庫更新後使用 ROUGE 與 BERTScore 為最終回答評分，但不儲存檢索到的上下文；比對每週的回答分數，並將生成品質警示發布至 CloudWatch。
- **D.** 僅監控生產環境請求的模型調用延遲、token 數量與錯誤率，檢視異常的服務指標，並將服務健康狀態警示發布至 CloudWatch。

### 正確答案與中文解析
**正確答案**：`A`

在 RAG 應用程式中，檢索品質（retrieval quality）與生成品質（generation quality）彼此相關但屬於不同層面的議題。僅監控最終回答可能會掩蓋根本原因，因為模型即使在薄弱上下文下也可能生成看似合理的回答，或在上下文正確時仍生成錯誤結果。為了評估檢索準確度，監控設計應保留抽樣請求所檢索到的文件識別碼、段落或中繼資料（metadata），讓工程師能將回傳的上下文與審查人員認定相關的來源進行比對。

在生產環境系統中，抽樣通常是務實的權衡做法。人工審查每一筆請求的成本通常過高，但透過抽樣審查可產出客製化品質指標，例如檢索命中率（retrieval hit rate）、過時來源比率（stale-source rate）或審查接受率（reviewer acceptance rate）。這些指標可與延遲及錯誤指標一同發布至 Amazon CloudWatch 建立儀表板與警示，協助團隊在資料擷取作業或語料庫變動後偵測品質退化。

Amazon Bedrock 亦提供更結構化的 RAG 評估功能，包含以檢索為重點的評估作業與檢索指標。請參閱 Amazon Bedrock RAG 評估概觀 [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html] 與 Amazon Bedrock RAG 評估指標 [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html]。若需託管知識庫的營運可觀測性，請參閱 Amazon Bedrock Knowledge Bases 可觀測性 [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-managed-observability.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項透過記錄 RAG 系統為真實請求回傳的上下文內容，直接監控檢索階段。將抽樣檢索結果與經審查的預期來源比對可建立實用的檢索品質訊號，而 CloudWatch 指標與警示能在文件擷取變更後及時揭露品質退化。
- **B.** 提示詞回歸測試在上線前很有幫助，但完全字串比對對生成式 AI 輸出過於脆弱。此外，此選項側重於部署時測試，而非知識庫內容更新後的持續生產環境檢索監控。
- **C.** ROUGE 與 BERTScore 可用於將生成文字與參考答案進行比對評估，但無法識別提供給模型的具體檢索段落。若不儲存檢索上下文，工程師就無法區分檢索失敗與生成失敗，也無法調查過時來源的使用情況。
- **D.** 營運指標對可用性、效能與成本監控很有用，但無法顯示檢索到的段落是否相關。即使延遲、token 數量與錯誤率皆在正常範圍內，RAG 系統仍可能回傳不相關的文件。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為生產環境中 RAG 系統的檢索品質監控與可觀測性設計。關鍵需求包括：每週知識庫更新後的持續監控、無法全量標註需採抽樣審查，以及必須能追查具體檢索了哪些來源段落以定位過時或不相關內容。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 結合抽樣記錄檢索文件 ID/段落、人工審查基準比對與 Amazon CloudWatch 自訂指標告警，直接監控檢索階段並具可追溯性，完全符合需求。
  - **B.** CI/CD 提示詞測試用於版本發布前的回歸檢查，但精確字串比對不適合生成式 AI，且無法持續監控生產環境資料更新後的檢索品質。
  - **C.** ROUGE 與 BERTScore 用於評估生成文本與參考答案的相似度，但未保留檢索上下文就無法區分檢索錯誤與生成錯誤，也無法追查過時段落。
  - **D.** 延遲、token 數與錯誤率屬於系統基礎設施與服務健康指標，無法反映語意檢索是否準確或是否引用了過時文件。

---

## 第 29 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家線上遊戲工作室的反作弊團隊在 Amazon SageMaker AI 中訓練一個二元分類器。目前在將已標註的對戰資料複製到 Amazon S3 後，團隊會從筆記本（notebook）手動重新執行前處理、訓練與離線評估。部署流程已經會從 SageMaker Model Registry 讀取已核准的模型版本。團隊需要每當新資料送達時自動啟動重新訓練，並且只讓通過離線門檻的模型成為可部署版本。

哪個解決方案能以最少的（LEAST）手動工作量滿足這些需求？

<details>
<summary>查看英文原題</summary>

An online gaming studio's anti-cheat team trains a binary classifier in Amazon SageMaker AI. The team currently reruns preprocessing, training, and offline evaluation from a notebook after labeled match data is copied to Amazon S3. The deployment process already reads approved model versions from SageMaker Model Registry. The team needs retraining to start automatically when new data is delivered and needs only models that pass the offline threshold to become deployable.

Which solution will meet these requirements with the LEAST manual effort?

</details>

### 選項
- **A.** 定義一個包含前處理、訓練、評估以及用於模型註冊之條件步驟（condition step）的 SageMaker Pipeline，並在新 S3 資料送達時透過 EventBridge 啟動該管線。 ✅ **[正確答案]**
- **B.** 設定 SageMaker Model Registry 以監控 S3 前綴、啟動訓練作業、執行評估，並在每次資料送達事件後核准模型套件（model packages）。
- **C.** 每當程式碼儲存庫變更時使用 AWS CodePipeline 部署現有的應用程式容器，並在之後透過筆記本作業執行模型重新訓練。
- **D.** 建立一個 EventBridge 規則以直接調用 SageMaker 端點（endpoint）、擷取即時預測結果，並在每次資料送達事件後直接替換模型成品（model artifact）。

### 正確答案與中文解析
**正確答案**：`A`

設計重新訓練機制時，應將模型建置工作流程與正在運行的推論端點分離。Amazon SageMaker Pipeline 可將前處理、訓練、評估與模型註冊定義為可重複執行的有向無環圖（DAG），讓每次執行都可重現且更易於稽核。

當需要根據營運訊號（例如新資料送達 Amazon S3）觸發重新訓練時，Amazon EventBridge 是非常合適的選擇。管線中可納入條件步驟（condition step），確保只有評估指標達到要求門檻的候選模型才會被註冊或標記以供下游部署。

SageMaker Model Registry 雖然很重要，但其職責在於編目與治理模型版本，而非執行重新訓練步驟。同樣地，調用推論端點或重新部署應用程式容器都不會產出經過驗證的替代模型。

請參閱 AWS 文件：定義 SageMaker Pipelines [https://docs.aws.amazon.com/sagemaker/latest/dg/define-pipeline.html] 以及透過 EventBridge 啟動 SageMaker Pipeline 執行 [https://docs.aws.amazon.com/sagemaker/latest/dg/pipeline-eventbridge.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項能自動化可重複執行的重新訓練工作流程，並確保每次執行的模型建置步驟一致。EventBridge 可在新資料到達時觸發管線，而條件步驟能防止未達標候選模型被註冊以供部署。
- **B.** SageMaker Model Registry 用於編目模型版本、中繼資料與核准狀態，但它並非用來監控 S3 並啟動訓練的工作流程編排器（workflow orchestrator）。重新訓練邏輯需要管線或其他編排機制來執行前處理、訓練與評估步驟。
- **C.** 此選項自動化的是程式碼變更觸發的應用程式部署，而非新標註資料抵達 Amazon S3 時的重新訓練。將重新訓練保留在筆記本作業中並未消除團隊想要移除的手動流程。
- **D.** 調用端點只會產生推論結果，並不會重新訓練底層模型。直接替換模型成品也會繞過題目要求的離線評估門檻與 Model Registry 核准流程。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 MLOps 自動化重訓管線編排與事件驅動觸發。核心需求是當新標註資料寫入 S3 時自動執行前處理、訓練與評估，僅將達標模型註冊至既有的 SageMaker Model Registry，且需最少手動介入。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** SageMaker Pipelines 負責編排端到端 ML 步驟並以條件步驟把關評估門檻，搭配 EventBridge 監聽 S3 事件自動觸發，是標準且最少人力的做法。
  - **B.** SageMaker Model Registry 僅用於模型版本管理、中繼資料記錄與核准狀態治理，不具備監控 S3 與編排訓練作業的功能。
  - **C.** AWS CodePipeline 用於軟體程式碼變更的 CI/CD 部署，搭配筆記本手動重訓無法實現資料驅動自動化。
  - **D.** 直接調用 SageMaker 端點只會進行推論而非訓練，且直接替換模型成品違反了離線評估與 Model Registry 核准機制。

---

## 第 30 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家再生能源營運商的 ML 團隊正在準備無人機巡檢影像，以訓練偵測風力發電機葉片損壞的分類器。細微裂痕（hairline cracks）類別的樣本數遠少於無損壞類別。抽樣檢查顯示，由於標註人員對標註說明的理解不一致，有數張細微裂痕影像被誤標為無損壞。團隊需要在訓練前降低實質上的類別不平衡（class imbalance），同時避免讓模型學到錯誤的標籤。

ML 工程師應該採取哪項行動？

<details>
<summary>查看英文原題</summary>

A renewable energy operator's ML team is preparing drone inspection images to train a classifier that detects wind-turbine blade damage. The class for hairline cracks is much smaller than the no-damage class. Spot checks show that several hairline-crack images were labeled as no damage because annotators interpreted the labeling instructions differently. The team needs to reduce the effective class imbalance before training without teaching the model incorrect labels.

Which action should the ML engineer take?

</details>

### 選項
- **A.** 對目前已標註為裂痕的影像套用旋轉與亮度調整，維持現有標籤不變，並使用擴增後的資料集重新訓練分類器。
- **B.** 隨機對目前已標註為無損壞的影像進行欠採樣（undersample）以平衡類別數量，維持標註工作流程不變，並重新訓練分類器。
- **C.** 修訂標註指南並附上範例，將有爭議的葉片影像發送給多位標註人員，對分歧結果進行仲裁（adjudicate），並重新標註受影響的資料列。 ✅ **[正確答案]**
- **D.** 複製目前已標註為裂痕的影像直到兩類別數量相等，維持現有標籤不變，並使用過採樣後的資料集重新訓練分類器。

### 正確答案與中文解析
**正確答案**：`C`

處理類別不平衡（class imbalance）時，應視其成因而採取不同策略。如果少數類別樣本少是因為資料本身稀缺，則過採樣（oversampling）、欠採樣（undersampling）或保留標籤語意的資料擴增（augmentation）可能會有所幫助。但如果少數類別偏小是因為樣本被錯誤標註，首要任務就是修復標註流程與受影響的標籤。

在監督式學習中，每一筆標註樣本都是訓練訊號。模糊的指示、標註人員標準不一以及未經審查的分歧，會產生看起來像類別不平衡的標籤雜訊（label noise），但對帶有雜訊的資料集進行重新採樣並不會讓標籤變得更可信。明確的標註規則、具體範例、針對不確定樣本指派多位標註人員並進行仲裁，能直接提升資料集的語意完整性。

過採樣與資料擴增本身並非錯誤做法，但它們的前提是現有標籤必須正確。在修正誤標樣本之前就套用這些技術，會導致模型學到真正的裂痕屬於無損壞類別。AWS 針對 ML 工作負載的指引強調理解並提升資料品質 [https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/data-quality.html]，因為模型表現高度取決於訓練資料的正確性與代表性。

**各選項官方回饋（中文）**：
- **A.** 影像資料擴增（image augmentation）只有在來源標籤可靠且轉換保留類別原意時才有效。在本案例中存在裂痕影像被誤標的問題，因此單靠擴增反而可能放大錯誤標籤的影響。
- **B.** 欠採樣可降低多數類別的主導性，但無法修復模糊的標註流程或已存在的錯誤標籤。它還可能丟棄有用的多數類別樣本，同時將標籤雜訊留在資料集中。
- **C.** 此選項從根本解決了不平衡的部分成因，即不一致且錯誤的標註。清晰的指南、多位標註人員與仲裁機制能在進行任何模型訓練或重新採樣之前提升標籤品質。
- **D.** 複製少數類別資料可以增加表面的樣本數，但無法修正被誤標的紀錄。如果裂痕影像仍然標為無損壞，模型會在兩個類別中都學到錯誤的視覺特徵。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為區分「真實資料稀缺造成的類別不平衡」與「標註錯誤（label noise）造成的不平衡」。情境明確指出有裂痕影像因指南不清被誤標為無損壞，因此必須先從源頭修正標註指南與錯誤標籤，再考慮後續採樣或擴增。
- **🔍 各選項用途**：
  - **A.** 影像資料擴增（rotation/brightness）用於在標籤正確的前提下增加少數類多樣性，但在本題中無法修正無損壞類裡混入的誤標裂痕影像。
  - **B.** 隨機欠採樣（undersampling）用於縮減多數類數量以平衡分佈，但保留了錯誤標籤雜訊且浪費正常的無損壞樣本。
  - **C.（✅ 正解）** 修訂標註指南、多人標註與分歧仲裁（adjudication）直接提升資料標籤品質並將誤標裂痕歸回少數類，從根本改善不平衡與誤學問題，為正解。
  - **D.** 重複複製少數類（oversampling）雖能湊齊數量，但未處理標註錯誤且容易導致過擬合，模型仍會從誤標樣本學到錯誤特徵。

---

## 第 31 題｜複選題（選 2 項）
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家市政自來水公司的現場維運團隊在 Amazon Bedrock 上運行一個 RAG 應用程式，用以回答技術人員關於設備維護的問題。成本報告顯示，向量儲存（vector store）的儲存空間與輸入 token 使用量是最大的成本驅動因素。品質審查顯示，可靠的回答依賴於最新的維護程序，而歷史草稿與無關的設備手冊很少有幫助。

該團隊應該進行哪兩項變更以降低成本同時維持回答品質？（選擇兩項。）

<details>
<summary>查看英文原題</summary>

A municipal water utility's field operations team runs a RAG application on Amazon Bedrock to answer technician questions about equipment maintenance. Cost reports show that vector store storage and input token usage are the largest cost drivers. Quality reviews show that reliable answers depend on current maintenance procedures, while historical drafts and unrelated equipment manuals rarely help.

Which changes should the team make to reduce cost while preserving answer quality? (Select TWO.)

</details>

### 選項
- **A.** 在每次請求生成回答之前，重新為整個語料庫建立嵌入向量（embeddings）。
- **B.** 將提示詞增強（prompt augmentation）限制為最相關的區塊（chunks）與精簡的對話上下文。 ✅ **[正確答案]**
- **C.** 在每個提示詞中納入完整的來源文件，並降低所選模型的溫度（temperature）。
- **D.** 將已封存的手冊加入向量索引，並在生成之後過濾過時的段落。
- **E.** 將向量索引限制為技術人員檢索所需的最新維護程序章節。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`B, E`

在 RAG 系統中，成本與品質深受「哪些內容被建立索引」以及「哪些內容被放入模型提示詞」所影響。Amazon Bedrock Knowledge Bases 採用典型的 RAG 流程：準備來源資料、分段（chunking）、建立嵌入向量（embedding）、存入向量索引、於執行階段檢索並增強提示詞，詳見 Amazon Bedrock Knowledge Bases 運作方式 [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html]。

正確的設計是讓檢索語料庫聚焦於應用程式實際需要的內容，並僅將高價值的檢索區塊傳遞給模型。這能在不流失最新維護資訊的前提下，同時控制向量儲存膨脹與輸入 token 消耗。加入更多封存資料、傳送完整文件，或在每次請求時重新為整個語料庫建立嵌入，只會墊高成本並降低檢索精準度。AWS 關於 RAG 架構選型的更廣泛指引也強調依應用限制匹配架構，詳見選擇檢索增強生成選項 [https://docs.aws.amazon.com/prescriptive-guidance/latest/retrieval-augmented-generation-options/choosing-option.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項錯誤，因為重複為整個語料庫建立嵌入向量是昂貴的反模式（anti-pattern）。RAG 系統通常是在資料擷取或更新時建立嵌入，並在執行階段檢索已索引的相關內容。
- **B.** 此選項正確，因為檢索到的上下文、提示詞文字與對話歷史都會增加輸入 token。僅保留相關上下文不僅能降低 token 成本，還能減少干擾資訊進而提升回答品質。
- **C.** 此選項錯誤，因為納入完整文件會大幅增加輸入 token 使用量並稀釋有用上下文。降低 temperature 會影響輸出的多樣性，但無法解決向量儲存大小或提示詞 token 成本問題。
- **D.** 此選項錯誤，因為索引更多低價值內容會增加向量儲存成本並使檢索充滿雜訊。在生成之後才過濾為時已晚，無法減少已經傳送給模型的輸入 token。
- **E.** 此選項正確，因為向量儲存成本會隨索引內容成長而增加。僅索引對檢索有價值的內容可降低儲存與查詢負擔，同時保留工作負載所需的關鍵上下文。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為 RAG 系統的兩大成本最佳化面向：降低向量儲存空間（vector store storage）與減少輸入 token 使用量，同時維持維護問答的品質。既然歷史草稿與無關手冊無助於回答，應從索引範圍與提示詞上下文長度兩端同步精簡。
- **🔍 各選項用途**：
  - **A.** 每次請求重算全語料庫 embeddings 會造成極高的運算成本與延遲，違背 RAG 預先索引的設計原則。
  - **B.（✅ 正解）** 精簡 prompt augmentation 僅帶入最相關區塊與精簡對話歷史，能直接減少輸入 token 成本並避免雜訊干擾回答，為正解之一。
  - **C.** 放進完整來源文件會讓輸入 token 暴增；調整 temperature 僅控制生成隨機性，與儲存及輸入 token 成本無關。
  - **D.** 將封存手冊加入索引會擴大向量儲存成本並引入過時雜訊，且生成後過濾無法節省已消耗的輸入 token。
  - **E.（✅ 正解）** 將向量索引範圍限縮於最新的維護程序章節，能直接減少向量儲存與查詢成本，並提升檢索準確度，為正解之一。

---

## 第 32 題｜複選題（選 2 項）
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家醫學診斷實驗室運作多台基於 Linux 的分析儀，會將量測事件寫入本機日誌檔。ML 工程團隊需要以最少的自訂生產者（producer）程式碼，將這些檔案擷取至 AWS 串流服務。不同的日誌目錄必須路由至不同的串流，且擷取元件必須處理檔案輪替（file rotation）、檢查點（checkpointing）與重試（retries）。團隊還需要一種託管方式，在進行輕量級轉換後，近即時地將串流紀錄傳送至 Amazon S3。

該團隊應該採取哪兩項行動？

<details>
<summary>查看英文原題</summary>

A medical diagnostics lab operates Linux-based analyzers that write measurement events to local log files. The ML engineering team needs to ingest the files into AWS streaming services with minimal custom producer code. Different log directories must be routed to different streams, and the ingestion component must handle file rotation, checkpointing, and retries. The team also needs a managed way to deliver the streaming records to Amazon S3 in near real time after a lightweight transformation.

Which TWO actions should the team take?

</details>

### 選項
- **A.** 建置 Spark 消費者直接從 Amazon Data Firehose 讀取資料，並將轉換後的紀錄寫入 Amazon S3。
- **B.** 建立一個 Amazon Data Firehose 傳送串流（delivery stream），調用 AWS Lambda 並將轉換後的紀錄傳送至 Amazon S3。 ✅ **[正確答案]**
- **C.** 使用 Amazon QuickSight 資料準備功能持續讀取伺服器日誌，並將轉換後的事件發布至串流。
- **D.** 建立 Amazon MSK 叢集，並依賴 Kafka brokers 監控本機日誌目錄與輪替檔案。
- **E.** 在 Linux 分析儀上安裝 Kinesis Agent，並為各日誌目錄設定檔案對串流（file-to-stream）的對應關係。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`B, E`

Kinesis Agent 非常符合此情境的擷取端需求，因為它是專為 Linux 伺服器日誌收集所打造的工具。該代理程式可監控檔案、將紀錄傳送至 Kinesis Data Streams、依據檔案或目錄設定進行路由，並自動處理檔案輪替、檢查點與重試等維運細節，無需團隊自行撰寫客製化生產者應用程式。

當需求是以託管方式近即時載入至 Amazon S3 並搭配可選轉換時，Amazon Data Firehose 則完美符合傳送端需求。Firehose 會緩衝紀錄、可調用 AWS Lambda 轉換紀錄，然後寫入 S3 等設定好的目的地。這與 Kinesis Data Streams 的定位不同：Firehose 著重於最小化資料傳送維運負擔，而 Kinesis Data Streams 則適合需要自訂消費者、資料重播或多個獨立消費者的應用。

Amazon MSK 適用於組織已需要 Apache Kafka 語意或相容 Kafka 生產者／消費者的情境，但 Kafka brokers 本身不會收集本機日誌檔。Spark 適合大規模資料處理，但 Data Firehose 並非供 Spark 或 KCL 直接讀取的串流。QuickSight 屬於分析與視覺化服務，其資料準備功能無法取代串流擷取管線。

相關服務說明請參閱 Amazon Kinesis Data Streams [https://docs.aws.amazon.com/streams/latest/dev/introduction.html] 與 Amazon Data Firehose [https://docs.aws.amazon.com/firehose/latest/dev/] 官方文件。

**各選項官方回饋（中文）**：
- **A.** Spark 應用程式並非直接讀取 Amazon Data Firehose 的正確消費者模型。Data Firehose 是將資料傳送至已設定目的地的傳送服務，而非供 Spark 消費者讀取的可重播串流。
- **B.** Amazon Data Firehose 是用於將串流資料傳送至 Amazon S3 等目的地的託管服務。它支援近即時緩衝，並可使用 AWS Lambda 在傳送前執行輕量級轉換。
- **C.** Amazon QuickSight 資料準備功能僅提供分析與視覺化資料集的有限準備能力。它不是串流日誌擷取代理程式，也無法將持續的伺服器日誌事件發布至串流服務。
- **D.** Amazon MSK 為使用 Kafka 生產者與消費者的應用程式提供託管 Apache Kafka 叢集。Kafka brokers 不會監控本機 Linux 日誌目錄，也不會提供伺服器日誌擷取的檔案輪替處理。
- **E.** Kinesis Agent 專為監控 Linux 伺服器環境中的日誌檔並將紀錄傳送至 Kinesis Data Streams 而設計。它可從多個目錄讀取、將紀錄路由至多個串流，並內建處理檔案輪替、檢查點與重試行為。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為 AWS 串流資料擷取與近即時落地 S3 的託管元件選型。情境包含兩大需求：一是以最少客製程式碼從 Linux 本機日誌目錄路由至串流並處理輪替/檢查點/重試；二是託管式輕量轉換並近即時傳送至 S3。
- **🔍 各選項用途**：
  - **A.** Amazon Data Firehose 是推送型託管傳送服務而非可讓 Spark 消費者拉取讀取的串流緩衝層，架構觀念錯誤。
  - **B.（✅ 正解）** Amazon Data Firehose 搭配 AWS Lambda 可提供免維護的近即時串流輕量轉換並自動落地至 S3，完全滿足傳送端需求，為正解之一。
  - **C.** Amazon QuickSight 是 BI 視覺化與分析工具，不具備監控伺服器日誌並持續發布串流事件的能力。
  - **D.** Amazon MSK 提供託管 Kafka 叢集，但 Kafka brokers 本身不負責收集主機本機檔案或處理日誌輪替，仍需額外代理程式。
  - **E.（✅ 正解）** Kinesis Agent 專為 Linux 伺服器日誌擷取設計，支援多目錄對應多串流及內建檔案輪替、檢查點與重試，幾乎免寫程式碼，為正解之一。

---

## 第 33 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家製藥研究機構的 AI 團隊正在為內部文獻助理選擇基礎模型（foundation model）。該助理透過摘要研究摘要（research abstracts）來回答科學家的問題。評估資料集包含提示詞以及領域專家（subject matter expert）撰寫的參考答案。有幾個候選模型使用了正確的術語，但措辭方式與參考答案不同。團隊希望在人工審查之前，採用一種自動化初篩指標，且該指標優先重視「語意保留」而非「完全字詞重疊」。

該團隊應該使用哪種方法？

<details>
<summary>查看英文原題</summary>

A pharmaceutical research group's AI team is selecting a foundation model for an internal literature assistant. The assistant answers scientist questions by summarizing research abstracts. The evaluation dataset contains prompts and subject matter expert reference answers. Several candidate models use correct terminology but phrase answers differently from the references. The team wants an automated first-pass metric that favors preservation of meaning over exact word overlap before human review.

Which approach should the team use?

</details>

### 選項
- **A.** 使用 BERTScore 作為自動化語意相似度指標，執行 Amazon Bedrock 模型評估（model evaluation）。 ✅ **[正確答案]**
- **B.** 在提示詞評估資料集上，選擇總 token 數量最低的模型。
- **C.** 執行 CI 品質把關（quality gate），要求每個生成的字串必須與參考答案完全一致。
- **D.** 使用外部腳本針對參考答案計算 ROUGE-2，作為主要的品質把關指標。

### 正確答案與中文解析
**正確答案**：`A`

當生成文字即便措辭不同於參考答案仍屬正確時，像 BERTScore 這類基於嵌入向量的指標（embedding-based metric）比精確字詞比對更適合當作自動化初篩訊號。BERTScore 利用上下文嵌入（contextual embeddings）比較候選回答與參考回答之間的語意相似度，因此對於合理的改寫與同義詞較具包容性。

ROUGE 指標在許多摘要任務中仍然有用，但它計算的是重疊的字詞、n-gram 或子序列。這讓 ROUGE 較易於解釋，但在「保留語意比符合參考措辭更重要」的情境下較不契合。token 計數則屬於性價比決策中的成本面，而非主要品質指標。

Amazon Bedrock 模型評估支援依據工作負載與評估目標，使用自動化指標、LLM-as-a-judge 或人工評估來比較模型表現。在導入生產環境的實務模式中，通常會先將候選模型或提示詞跑過評估資料集、計算各品質維度分數並設定門檻，再針對高風險或不確定性高的部分加入人工審查。詳見 Amazon Bedrock 模型與 RAG 評估 [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html]。

**各選項官方回饋（中文）**：
- **A.** 此方法正確，因為 BERTScore 使用上下文嵌入向量（contextual embeddings）來比對生成文字與參考文字。這讓該指標對保留原意的同義詞與改寫較不敏感。
- **B.** token 數量有助於估算推論成本，但無法衡量生成的回答是否保留了原本的語意。僅依 token 用量選型可能會選出較便宜但無法勝任科學摘要任務的模型。
- **C.** 完全字串比對不適用於生成式 AI 輸出，因為多種有效回答都能以不同措辭表達相同意思。品質把關應將評估分數與門檻比較，而非要求完全相同的生成文字。
- **D.** ROUGE-2 衡量生成文字與參考文字之間雙字組（two-word sequences）的重疊度。這對摘要分析雖有幫助，但與基於嵌入的相似度指標相比，它對措辭差異與改寫更為敏感。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為生成式 AI 自動化評估指標的選擇，特別是語意相似度指標與字面重疊指標的差異。情境要求在人工審查前進行自動化初篩，且候選模型會用不同措辭表達正確語意，因此需要對改寫與同義詞不敏感的語意指標。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** BERTScore 利用上下文嵌入計算語意相似度，能容忍合理改寫與同義詞，搭配 Amazon Bedrock 模型評估正好滿足自動化初篩需求，為正解。
  - **B.** Token 數量僅能反映推論成本與輸出長度，無法評估科學摘要的正確性或語意保留程度。
  - **C.** 完全字串比對（exact string match）對開放式文本生成過於嚴苛，會誤殺措辭不同但語意正確的優質回答。
  - **D.** ROUGE-2 屬於基於 bigram 字面重疊的評估指標，對同義詞替換與改寫非常敏感，不如 BERTScore 貼合語意保留需求。

---

## 第 34 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一個城市交通局的電腦視覺團隊正在準備公車行車記錄器拍攝的影像，以訓練一個偵測交通錐與臨時道路標誌的模型。模型必須學習影像中每個物件的大致位置與物件類別。團隊不需要像素層級（pixel-level）的物件輪廓。

哪種標註（annotation）方法能以最少的標註工作量最妥善地滿足這些需求？

<details>
<summary>查看英文原題</summary>

A city transit authority's computer vision team is preparing images from bus-mounted cameras to train a model that finds traffic cones and temporary road signs. The model must learn the approximate position and object category for each item in an image. The team does not need pixel-level object outlines.

Which annotation approach will best meet these requirements with the least labeling effort?

</details>

### 選項
- **A.** 使用物件偵測（object detection）標註，為每個可見物件標記邊界框（bounding box）與類別。 ✅ **[正確答案]**
- **B.** 使用語意分割（semantic segmentation）標註，為每個可見物件標記像素層級的類別遮罩（class mask）。
- **C.** 使用多標籤分類（multi-label classification）標註，標記每張影像中出現的所有物件類別。
- **D.** 使用影像分類（image classification）標註，為整張影像指定單一類別標籤。

### 正確答案與中文解析
**正確答案**：`A`

針對視覺資料集，標註格式應與學習任務相符。當模型需要學習某個類別的物件存在於特定的大致位置時，物件偵測（object detection）是最合適的，通常以邊界框（bounding box）加上類別標籤來表示。這不同於將整張影像賦予一個或多個標籤的影像層級分類，也不同於為每個像素分配類別的語意分割（semantic segmentation）。

實務上的權衡在於標註成本與監督細節。當應用需要精確的物件邊界時，像素級遮罩很有用，但若只需大致定位，這會增加不必要的人力負擔。AWS 關於人機協作（human-in-the-loop）標註工作流程的文件說明了標註作業如何運用任務專用介面並整合標註者結果，詳見 SageMaker Ground Truth 人機協作標註概觀 [https://docs.aws.amazon.com/sagemaker/latest/dg/sms.html] 與標註整合概念 [https://docs.aws.amazon.com/sagemaker/latest/dg/sms-annotation-consolidation.html]。考試的關鍵判斷原則是：選擇能捕捉模型所需資訊的「最簡單」標註結構。

**各選項官方回饋（中文）**：
- **A.** 此方法為每個目標物件同時標註位置與類別。邊界框能為模型提供足夠的空間資訊，同時無需標註人員描繪每一個像素。
- **B.** 語意分割可標記屬於每個類別的確切像素。這提供的細節超出了題目需求，且與邊界框相比通常會大幅增加標註時間。
- **C.** 多標籤分類可指出一張影像中存在多個類別，但無法記錄物件位置，也無法為每個可見物件建立個別標註。
- **D.** 影像分類是將單一標籤賦予整張影像。它無法辨識每個交通錐或路標出現在哪裡，也無法妥善處理多個物件實例。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為電腦視覺任務與資料標註格式的對應關係，以及標註成本與資訊粒度的權衡。題目明確要求辨識每個物件的「類別」與「大致位置」，且「不需要像素層級輪廓」，同時追求最少標註工作量。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 物件偵測（object detection）以邊界框加類別標註每個物件的大致位置與類型，精準符合需求且標註成本遠低於像素級標註，為正解。
  - **B.** 語意分割（semantic segmentation）提供像素層級類別遮罩，細節過度且標註耗時耗力，不符合最少工作量原則。
  - **C.** 多標籤分類（multi-label classification）只指出整張圖包含哪些類別，缺少物件空間位置與多實例定位資訊。
  - **D.** 單標籤影像分類（image classification）僅給整張圖一個類別，無法定位且無法處理畫面中同時出現多個目標物件。

---

## 第 35 題｜複選題（選 2 項）
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家專業保險經紀公司的 ML 平台團隊運行兩個推論工作負載。其客戶理賠助理使用受支援的 Amazon Bedrock 基礎模型，在續保季的營業時間具有可預測的高流量，並需要穩定的回應延遲。另一個自訂的 Amazon SageMaker AI 模型僅在夜間檔案送達時對掃描表單進行分類，平時有很長的閒置期，且可以容忍冷啟動（cold starts）。團隊希望在滿足這些效能需求的同時最佳化成本。

該團隊應該採取哪兩項行動？（選擇兩項。）

<details>
<summary>查看英文原題</summary>

A specialty insurance broker's ML platform team runs two inference workloads. Its customer claims assistant uses a supported Amazon Bedrock foundation model, has predictable high business-hours traffic during renewal season, and needs stable response latency. A custom Amazon SageMaker AI model classifies scanned forms only when nightly files arrive, has long idle periods, and can tolerate cold starts. The team wants to optimize cost while meeting these performance requirements.

Which actions should the team take? (Select TWO.)

</details>

### 選項
- **A.** 根據夜間尖峰流量，為掃描表單分類器設定 Bedrock Provisioned Throughput。
- **B.** 將掃描表單模型託管在依預期夜間尖峰批次規模配置的常駐（always-on）即時端點上。
- **C.** 根據觀測到的流量估算容量後，為理賠助理設定 Bedrock Provisioned Throughput。 ✅ **[正確答案]**
- **D.** 在驗證冷啟動容忍度後，使用 SageMaker Serverless Inference 部署掃描表單模型。 ✅ **[正確答案]**
- **E.** 僅使用隨需（on-demand）Bedrock 調用執行理賠助理，並避免針對續保期間進行容量規劃。

### 正確答案與中文解析
**正確答案**：`C, D`

對於推論工作負載，實務上的決策核心是讓容量模式與流量特徵相匹配。可預測且持續的高需求適合使用預置容量（provisioned capacity），因為團隊可以規劃吞吐量並維持高資源利用率。至於具長時間閒置的間歇性工作負載，通常更適合按用量計費（pay-per-use）或非同步模式，特別是當應用程式能容忍冷啟動或延遲處理時。

Amazon Bedrock Provisioned Throughput 專為需要專用模型容量的工作負載設計，而隨需（on-demand）調用則較適合難以預測的流量。在 SageMaker AI 方面，Serverless Inference 無需管理執行個體，專為間歇性或不可預測且可容忍冷啟動的流量而打造。整體的思考原則是先量測流量，再選擇能滿足延遲與吞吐量需求的最經濟配置方式，而非對所有工作負載一律過度配置。

更多資訊請參閱 Amazon Bedrock Provisioned Throughput [https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html]、Amazon SageMaker Serverless Inference [https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html] 以及 SageMaker AI 推論成本最佳化指引 [https://docs.aws.amazon.com/sagemaker/latest/dg/inference-cost-optimization.html]。

**各選項官方回饋（中文）**：
- **A.** Provisioned Throughput 是為 Bedrock 模型容量規劃所設計，並非用於預設由 SageMaker 託管的間歇性分類器。即使針對符合資格的 Bedrock 工作負載，當流量有長時間閒置時，固定專用容量在成本上也不划算。
- **B.** 常駐即時端點雖能提供低延遲請求服務，但掃描表單工作負載有很長的閒置期。依夜間尖峰需求配置常駐端點會使大部分時間的預置資源處於閒置浪費狀態。
- **C.** 對於具有可預測、持續性需求且需要穩定容量的 Bedrock 工作負載，Provisioned Throughput 是很合適的選擇。依據觀測流量來規劃容量也能避免盲目猜測，使容量配置貼合實際使用率。
- **D.** Serverless Inference 適合流量不均且具長時間閒置的工作負載，因為它避免了持續運行執行個體的成本。題目明確指出可容忍冷啟動，這使它成為掃描表單分類器非常務實的成本最佳化方案。
- **E.** 隨需調用適合變動性高的流量，但在已知的可預測高流量與延遲要求下，放棄容量規劃並不恰當。團隊應該比較容量與成本選項，而不是在已知尖峰期僅依賴隨需用量。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為依據流量模式選擇最佳推論計費與部署選項（Bedrock 與 SageMaker）。題目包含兩種典型工作負載：一是 Bedrock 上「可預測高流量、需穩定延遲」的理賠助理；二是 SageMaker 上「間歇性、長閒置、可容忍冷啟動」的表單分類器。
- **🔍 各選項用途**：
  - **A.** Bedrock Provisioned Throughput 僅適用於 Bedrock 模型且適合持續高流量，不適用於 SageMaker 自訂模型，也不適合長閒置負載。
  - **B.** SageMaker 常駐即時端點適合持續低延遲流量，若依夜間尖峰常駐配置，白天長時間閒置會造成嚴重成本浪費。
  - **C.（✅ 正解）** Bedrock Provisioned Throughput 提供專用穩定吞吐量與一致延遲，依觀測流量規劃最契合續保季可預測高流量的理賠助理，為正解之一。
  - **D.（✅ 正解）** SageMaker Serverless Inference 按實際推論用量計費、閒置時不收費，非常適合長閒置且可容忍冷啟動的掃描表單分類器，為正解之一。
  - **E.** Bedrock On-Demand 適合不可預測或低量流量，在已知續保季高流量且要求穩定延遲的情境下不做容量規劃易面臨限流或延遲波動。

---

## 第 36 題｜複選題（選 2 項）
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家串流音樂服務的推薦團隊在 Amazon SageMaker AI 即時端點上託管了一個播放清單排序模型。團隊訓練了一個使用新音訊特徵的候選模型。在正式升級（promotion）之前，團隊必須將受控比例的即時推論請求導向候選模型，同時確保聽眾看到的回應仍完全來自現有模型，並比較延遲、錯誤、資源使用量與預測行為。

該團隊應該採取哪兩項行動？

<details>
<summary>查看英文原題</summary>

A streaming music service's recommendations team hosts a playlist ranking model on an Amazon SageMaker AI real-time endpoint. The team has trained a candidate model that uses new audio features. Before promotion, the team must send a controlled portion of live inference requests through the candidate model, keep responses from the current model visible to listeners, and compare latency, errors, resource usage, and prediction behavior.

Which TWO actions should the team take?

</details>

### 選項
- **A.** 從應用程式調用另一個獨立的候選端點，並將延遲較低的預測結果回傳給使用者。
- **B.** 將一小部分流量權重轉移至候選生產變體（production variant），並比較面向使用者的回應與錯誤。
- **C.** 使用 SageMaker Model Monitor 建置新的監控，並在漂移（drift）報告相符時升級候選模型。
- **D.** 執行 SageMaker AI 影子測試（shadow test），將抽樣的即時請求複本傳送至候選變體。 ✅ **[正確答案]**
- **E.** 檢視影子測試儀表板與擷取的紀錄，以比較延遲、錯誤、使用率與輸出結果。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D, E`

影子測試（shadow testing）專為 ML 團隊希望從真實生產流量取得驗證證據、卻又不想讓候選模型影響使用者回應的情境而設計。在 SageMaker AI 中，生產變體（production variant）會持續回傳預測結果給呼叫端，同時系統會將複製的請求傳送至影子變體（shadow variant）以進行比較。詳見 SageMaker AI 影子測試概觀 [https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html] 與使用生產與影子變體進行模型驗證 [https://docs.aws.amazon.com/sagemaker/latest/dg/model-validation.html]。

實務比較應同時涵蓋營運效能與模型行為。調用次數、延遲、錯誤率與資源利用率等指標能協助判斷候選模型是否能在真實負載下安全運作，而擷取的輸入與輸出資料則支援離線品質分析。影子測試儀表板與 CloudWatch 指標提供了託管方式來進行這些對比，詳見監控影子測試 [https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests-view-monitor-edit-dashboard.html] 與 SageMaker AI CloudWatch 指標 [https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html]。

加權生產變體適用於 A/B 測試，但它會刻意將部分使用者可見流量導向候選模型，這與影子模式的權衡不同。自行在應用程式端建立重複呼叫到另一端點雖然理論上可行，但會提高應用程式複雜度，且容易意外改動使用者回應路徑。基於 SageMaker Model Monitor 建立新監控亦非建議的未來方案，且單靠漂移報告無法驗證候選影子變體是否符合延遲、錯誤與預測品質預期。

**各選項官方回饋（中文）**：
- **A.** 從應用程式呼叫第二個端點會增加自訂路由邏輯並改變面向使用者的決策路徑。將較低延遲的預測回傳可能會讓候選模型的回應暴露給使用者，違反題目的評估限制。
- **B.** 加權流量路由（weighted traffic routing）適用於候選模型可直接服務真實使用者的 A/B 測試。此方法不符合讓聽眾看到的回應僅來自現有模型的需求。
- **C.** 漂移報告無法取代在即時請求複本上比較生產變體與影子變體（shadow variant）。此外，SageMaker Model Monitor 已進入維護模式（maintenance mode），不應被選為新實作的未來監控方案。
- **D.** 影子測試可將一定比例的生產流量複製到影子變體，同時由生產變體持續向呼叫端回傳結果。此做法支援即時比較，且不會將候選預測暴露給聽眾。
- **E.** 團隊需要營運訊號與預測證據才能全面評估候選模型。影子測試儀表板與 CloudWatch 指標有助於比較延遲、錯誤與資源利用率，而擷取的紀錄則支援對預測行為進行離線分析。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為 SageMaker AI 模型上線前的零風險即時流量驗證（Shadow Testing）。關鍵限制為：必須使用受控比例的真實流量測試候選模型，但絕對不能將候選模型輸出暴露給終端聽眾，且需同時評估營運指標與預測輸出。
- **🔍 各選項用途**：
  - **A.** 應用程式端雙發並回傳低延遲結果會增加客製化複雜度，且可能把候選模型預測直接回傳給聽眾，違反不影響使用者的限制。
  - **B.** 調整生產變體流量權重屬於 A/B 測試或金絲雀部署，會讓部分真實使用者收到候選模型結果，不符合本題零暴露要求。
  - **C.** SageMaker Model Monitor 用於資料與模型品質漂移監控（且已進入維護模式），無法執行即時請求複製的雙版本對照驗證。
  - **D.（✅ 正解）** SageMaker AI Shadow Test 原生支援將受控比例的即時流量複製到影子變體，同時保持僅由生產變體回應使用者，為正解之一。
  - **E.（✅ 正解）** 影子測試儀表板（整合 CloudWatch 指標）可對比延遲、錯誤與資源使用率，搭配資料擷取紀錄則能離線比對預測輸出行為，為正解之一。

---

## 第 37 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家國家博物館的數位典藏團隊正在為 Amazon Bedrock 上的檢索增強生成（Retrieval Augmented Generation, RAG）應用程式準備策展人筆記、展覽導覽與修復報告。來源檔案很長，且常在同一份文件中混雜不相關的文物、引文與程序。使用者通常只針對特定展品提出具體狹窄的問題，應用程式需要檢索足夠的鄰近上下文以準確作答，同時避免將整份報告傳送給基礎模型。

ML 工程師應該採用哪種文件準備方法？

<details>
<summary>查看英文原題</summary>

A national museum's digital archives team is preparing curator notes, exhibit guides, and restoration reports for a Retrieval Augmented Generation application on Amazon Bedrock. The source files are long and often mix unrelated artifacts, citations, and procedures in the same document. Users usually ask narrow questions about a specific exhibit, and the application should retrieve enough nearby text to answer accurately without sending entire reports to the foundation model.

Which document preparation approach should the ML engineer use?

</details>

### 選項
- **A.** 在資料擷取（ingestion）之前將來源文件切分為語意連貫的段落，並選擇能讓每個嵌入向量具備聚焦上下文的區塊大小（chunk size）。 ✅ **[正確答案]**
- **B.** 為每份來源檔案建立一份簡短摘要，並僅使用這些摘要作為所有展品問題的可搜尋檢索語料庫。
- **C.** 將每份來源檔案拆分為個別 token，並在每個使用者問題中檢索大量 token 比對結果以重建上下文。
- **D.** 將每份完整的來源檔案作為單一檢索單位建立索引，並仰賴基礎模型在生成回答時自行忽略無關章節。

### 正確答案與中文解析
**正確答案**：`A`

在 RAG 系統中，檢索單位（retrieval unit）應小到足以維持主題聚焦，同時又大到足以保留有用的上下文。Amazon Bedrock Knowledge Bases 擷取來源資料的流程包含解析文件、將文字切分為區塊（chunks）、建立嵌入向量（embeddings）並存入向量索引，詳見 Amazon Bedrock Knowledge Bases 如何將非結構化文件轉換為知識庫概觀 [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-data.html]。

分段（chunking）是本情境中最關鍵的資料準備決策。若區塊過大，單一向量會涵蓋數個不相關主題，進而降低檢索精準度並將大量無關上下文送入模型；若區塊過小，檢索出的文字則可能遺失模型正確作答所需的周遭語境。Bedrock Knowledge Bases 支援在擷取階段設定分段策略，詳見 Amazon Bedrock Knowledge Bases 分段策略 [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html]。

將整份長篇且混雜多主題的文件作為單一檢索單位是典型的反模式，因為這會把篩選負擔轉嫁給基礎模型並增加 token 消耗。僅索引摘要雖可用於瀏覽或路由，但當使用者需要精確的來源細節時並不適用。將文件拆分為單一 token 則是混淆了文字前處理與檢索設計，因為嵌入向量最適合表示具完整意義的段落，而非孤立的片段。

**各選項官方回饋（中文）**：
- **A.** 此方法讓檢索單位與應用程式需要產出的答案類型對齊。每個嵌入向量代表一個大小適中的段落，既能保留完整語意，又能聚焦內容以避免混入無關章節。
- **B.** 摘要可能會刪除使用者可能詢問的細節、引文與程序事實。此做法雖提升了精簡度，卻犧牲了 RAG 原本要提供的詳細來源依據（source grounding）。
- **C.** 分詞（tokenization）是文字前處理步驟，但單一 token 通常不足以承載語意檢索所需的意義。檢索大量零散 token 並無法妥善取代具完整語意的文件區塊。
- **D.** 將整份長檔案建立為單一索引會使每個嵌入向量混雜多個無關主題。此做法會增加檢索上下文的大小，並讓相關段落更難獲得精準排序。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為 RAG 知識庫建置中的文件分段（chunking）策略。面對長篇且混雜多主題的來源檔案與高度聚焦的查詢問題，必須將文件切分為語意連貫、粒度適中的段落再做嵌入，以兼顧檢索精準度、上下文完整度與 token 成本。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 擷取前將文件切分為連貫段落並選擇合適 chunk size，能讓每個向量聚焦單一主題又保留鄰近語境，完全符合 RAG 最佳實踐，為正解。
  - **B.** 僅索引文件摘要會遺失大量特定展品細節、引文與修復步驟，無法回答具體狹窄的細節問題。
  - **C.** 拆成單一 token 並檢索重組缺乏完整語意，嵌入模型無法對孤立 token 有效進行語意檢索。
  - **D.** 整份長文件作為單一檢索單位會稀釋向量語意精準度，且會將大量無關內容送入基礎模型，違反題目要求。

---

## 第 38 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家區域性生鮮雜貨外送服務的個人化團隊持續擷取客戶點擊流（clickstream）事件與購物車更新。團隊希望最新的客戶特徵能立即用於低延遲的推薦請求，同時也希望在 Amazon S3 中保留歷史副本，以便日後使用 Athena 或 SageMaker Data Wrangler 進行模型訓練與分析。

該團隊應該使用哪種方法來擷取（ingest）特徵資料？

<details>
<summary>查看英文原題</summary>

A regional grocery delivery service's personalization team captures customer clickstream events and cart updates continuously. The team wants the newest customer features to be available for low-latency recommendation requests, and also wants a historical copy in Amazon S3 for later model training and analysis with Athena or SageMaker Data Wrangler.

Which approach should the team use to ingest the feature data?

</details>

### 選項
- **A.** 建立同時啟用線上儲存（online store）與離線儲存（offline store）的特徵群組（feature group），並針對每個到達的事件調用 `PutRecord`。 ✅ **[正確答案]**
- **B.** 建立一個傳送至 Amazon S3 的傳送串流，並讓推論程式碼直接從 S3 讀取最新的特徵檔案。
- **C.** 建立僅限離線儲存（offline-only）且由 Amazon S3 支援的特徵群組，並在每次推論請求時調用 `GetRecord`。
- **D.** 為 S3 資料建立 AWS Glue Data Catalog 資料表，並使用 Athena 查詢來更新線上特徵。

### 正確答案與中文解析
**正確答案**：`A`

Amazon SageMaker Feature Store 旨在讓特徵資料在訓練與推論工作負載之間保持有條理且可重複使用。特徵群組（feature group）可同時使用線上儲存（online store）以低延遲存取最新特徵值，以及位於 Amazon S3 的離線儲存（offline store）以保存歷史資料供日後查詢或轉換。

針對持續到達的串流事件，應用程式應使用 `PutRecord` API 寫入特徵紀錄。這種模式符合串流擷取需求，因為每筆新事件都能即時更新線上推論所依賴的特徵值，同時離線儲存會自動保留訓練所需的歷史紀錄。離線儲存可透過 S3 中的資料與 Athena 及 SageMaker Data Wrangler 等分析與資料準備工具整合。

其他選項皆混淆了分析型儲存與線上特徵服務。Glue 與 Athena 適合編目及查詢 S3 資料，但無法為推論更新線上特徵值；僅將事件送往 S3 雖能建置資料湖，但繞過了推薦系統所需的託管線上特徵儲存。

更多資訊請參閱 Amazon SageMaker Feature Store [https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html] 與將資料擷取至 Feature Store [https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-ingest-data.html]。

**各選項官方回饋（中文）**：
- **A.** 此方法支援在應用程式接收事件時以串流方式擷取特徵紀錄。線上儲存可為推論提供最新的特徵值，而離線儲存則在 Amazon S3 中保留歷史紀錄以供後續訓練與分析。
- **B.** Amazon Data Firehose 可將串流資料傳送至 Amazon S3，這對資料湖擷取很有幫助。但在推論期間直接從 S3 讀取特徵檔案，無法提供 Feature Store 專為低延遲設計的託管線上特徵存取模式。
- **C.** 僅限離線的特徵群組適合批次訓練資料與分析查詢，但不具備低延遲特徵檢索所需的線上儲存。`GetRecord` 是從線上儲存讀取紀錄的 API，因此此做法與僅限離線的設定不相符。
- **D.** AWS Glue Data Catalog 與 Athena 適用於探索與查詢儲存在 Amazon S3 中的資料。它們並未提供用於更新 SageMaker Feature Store 線上儲存以供即時推論的串流擷取路徑。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為 Amazon SageMaker Feature Store 的雙儲存架構（Online Store + Offline Store）與串流寫入 API。情境同時要求低延遲即時推論存取最新特徵，以及在 S3 保留歷史副本供 Athena/Data Wrangler 訓練分析，且事件為持續到達。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 同時啟用 Online 與 Offline Store 的 Feature Group 搭配 `PutRecord` 串流寫入，能一次滿足毫秒級線上推論讀取與 S3 歷史離線分析，為正解。
  - **B.** 傳送串流寫入 S3 適合資料湖落地，但推論時直接讀 S3 無法提供低延遲、單筆鍵值查詢的線上特徵服務能力。
  - **C.** Offline-only Feature Group 沒有啟用 Online Store，無法支援即時低延遲讀取，且 `GetRecord` API 僅能查詢 Online Store。
  - **D.** AWS Glue Data Catalog 與 Amazon Athena 用於 S3 靜態資料的編目與 SQL 分析查詢，無法作為串流更新線上特徵的管線。

---

## 第 39 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家航太維護供應商的 AI 工程團隊正在建置一個用於飛機維護程序的檢索增強生成（RAG）應用程式。每個段落都必須透過語意相似度進行檢索，但檢索同時必須受到機型（aircraft model）、手冊章節（manual section）與修訂版本（revision）的條件限制。這些屬性必須維持可用於過濾與排序，且不可混入或拆入被嵌入的段落文字中。團隊預期語料庫與查詢量將會成長，並希望使用託管的向量搜尋後端。

哪個解決方案最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

An aerospace maintenance vendor's AI engineering team is building a retrieval augmented generation application for aircraft maintenance procedures. Each passage must be retrieved by semantic similarity, but retrieval must also be constrained by aircraft model, manual section, and revision. These attributes must remain available for filtering and ranking, and they must not be split into the embedded passage text. The team expects the corpus and query volume to grow and wants a managed vector search backend.

Which solution will best meet these requirements?

</details>

### 選項
- **A.** 使用 Amazon OpenSearch Service 作為向量儲存來設定 Bedrock 知識庫。儲存段落嵌入向量，並將機型、章節與修訂版本建立索引為中繼資料（metadata）欄位。 ✅ **[正確答案]**
- **B.** 為語料庫設定啟用 pgvector 的 Aurora PostgreSQL 資料庫，並將機型、章節與修訂版本僅儲存在未建立索引的文字欄位中以進行檢索過濾。
- **C.** 設定一個僅包含段落嵌入向量的向量儲存，並在向量檢索完成後從 S3 載入機型、章節與修訂版本以進行過濾與排序。
- **D.** 使用 Amazon S3 作為來源文件儲存來設定 Bedrock 知識庫，並在分段與嵌入前將機型、章節與修訂版本附加到每個段落文字中以供檢索。

### 正確答案與中文解析
**正確答案**：`A`

可擴展的 RAG 檢索層通常應為每個區塊儲存兩類資訊：用於語意相似度的嵌入向量（embedding vector），以及用於過濾、存取控制、排序或混合搜尋（hybrid search）的中繼資料欄位（metadata fields）。在本情境中，機型、手冊章節與修訂版本與維護操作說明的語意性質不同，不應被當作一般文字一起進行分段與嵌入。

Amazon Bedrock Knowledge Bases 支援多種向量儲存，而當應用程式需要向量搜尋加上已索引的中繼資料來支援檢索工作流程時，Amazon OpenSearch Service 是常見的託管選擇。OpenSearch 的設計思維不同於原始文件湖：向量索引負責最近鄰（nearest-neighbor）語意檢索，而中繼資料欄位則讓應用程式能在上下文送交模型前進行精確篩選或排序。詳見 Bedrock 知識庫向量索引設定文件 [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html] 與 Amazon OpenSearch Service 向量搜尋文件 [https://docs.aws.amazon.com/opensearch-service/latest/developerguide/vector-search.html]。

將中繼資料附加至段落是此需求的反模式，因為這會讓中繼資料混入嵌入內容而非成為可精確控制的檢索屬性。啟用 pgvector 的 Aurora PostgreSQL 適合語料與關聯資料及 SQL 條件緊密結合的場景，但題目所述「未建立索引的文字欄位」無法提供所需的可擴展中繼資料過濾。將中繼資料放在向量儲存之外並於檢索後才過濾同樣不足，因為過濾發生得太晚，無法防止搜尋階段選出不相關的候選段落。

**各選項官方回饋（中文）**：
- **A.** 此方法將段落內容與檢索中繼資料分開存放。OpenSearch 支援基於向量的語意檢索，同時已建立索引的中繼資料欄位可用於過濾、排序與混合檢索（hybrid retrieval）模式。
- **B.** 當向量需要與結構化關聯資料及 SQL 邏輯共存時，啟用 pgvector 的 Aurora PostgreSQL 可以是好選擇。但將過濾屬性僅存放在未建立索引的文字欄位中，無法滿足檢索期間可擴展的中繼資料過濾與排序需求。
- **C.** 僅在向量檢索之後才載入中繼資料，會使中繼資料無法在搜尋期間限制候選集合。應用程式可能會先檢索出錯誤機型或錯誤版本的語意相似段落，之後才取得資訊來過濾掉它們。
- **D.** Amazon S3 常作為文件來源位置，但將中繼資料附加進正文並不會在向量索引中建立可靠的可過濾欄位。此做法還可能扭曲嵌入向量的語意表示，因為營運中繼資料變成了段落文字的一部分。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為可擴展 RAG 向量儲存的「向量語意檢索 + 結構化中繼資料過濾（metadata filtering）」。關鍵限制包括：機型/章節/版本必須可用於檢索階段的過濾與排序、不可併入嵌入文本中，且需託管可擴展的向量搜尋後端。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Bedrock Knowledge Base 搭配 Amazon OpenSearch Service 可將段落向量與結構化 metadata 分開索引，原生支援高擴展性的語意檢索與前置過濾排序，為正解。
  - **B.** Aurora PostgreSQL + pgvector 雖支援向量檢索，但將過濾屬性放在「未建立索引的文字欄位」會造成效能瓶頸，無法支撐可擴展過濾排序。
  - **C.** 向量檢索完成後才從 S3 載入 metadata 屬於後置過濾，會導致候選集被錯誤機型或過時版本佔滿，遺漏真正符合條件的段落。
  - **D.** 將 metadata 直接附加到段落正文再切分與嵌入，違反題目「不可混入嵌入文字」的限制，既無法精確過濾又會污染語意向量。

---

## 第 40 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某售票平台的分析工程團隊從 Amazon Kinesis 接收點擊流事件，並透過 JDBC 連線接收客戶紀錄。團隊必須建置一個可重複執行的轉換工作流程，以對紀錄進行抽樣、關聯多個來源、對整理後的輸出進行分區，並將檔案寫入 Amazon S3，同時更新可供 Athena 查詢的中繼資料。工程師偏好使用視覺化作業編輯器，且不希望佈建 Amazon EMR 叢集。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A ticketing platform's analytics engineering team receives clickstream events from Amazon Kinesis and customer records through a JDBC connection. The team must build a repeatable transformation workflow that samples records, joins sources, partitions curated output, and writes files to Amazon S3 while updating metadata that Athena can query. The engineers prefer a visual job editor and do not want to provision Amazon EMR clusters.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 建立 SageMaker Data Wrangler 流程，從 Amazon S3 與 JDBC 來源讀取資料，套用 ML 資料準備轉換，並將轉換後的資料集匯出至 Amazon S3。
- **B.** 建立 AWS Glue DataBrew 配方作業，從 Amazon S3 與資料庫來源讀取批次資料，套用配方轉換，並將清理後的輸出寫入 Amazon S3。
- **C.** 建立 AWS Glue Studio 視覺化作業，從 Kinesis 與 JDBC 來源讀取資料，套用關聯與分區轉換，並寫入 Amazon S3 與 AWS Glue Data Catalog。 ✅ **[正確答案]**
- **D.** 啟動搭配 Spark Streaming 的 Amazon EMR 叢集，從 Kinesis 與 JDBC 來源讀取資料，套用關聯與分區邏輯，並寫入 Amazon S3 與 AWS Glue Data Catalog。

### 正確答案與中文解析
**正確答案**：`C`

AWS Glue Studio 專為視覺化 ETL 作業編寫而設計。它能讓工程師將來源、轉換與目標組合成工作流程，並在 AWS Glue 上執行作業，而無需直接管理 Amazon EMR 叢集。在本情境中，最關鍵的契合點在於結合了 Kinesis 與 JDBC 來源、關聯與分區等視覺化轉換步驟，以及可將整理後的輸出登錄至 AWS Glue Data Catalog 供 Athena 查詢。

當資料管理員需要互動式、配方導向的批次資料清理工具時，AWS Glue DataBrew 非常有價值，但它不適合用於以 Kinesis 為基礎的 ETL DAG。SageMaker Data Wrangler 則較適合在 SageMaker 工作流程中進行 ML 資料準備與特徵工程。搭配 Spark 的 Amazon EMR 提供最高度的控制權，但隨之而來的是更多的營運維護工作與自訂程式碼，這正是團隊明確希望避免的。如需更多資訊，請參閱 Creating jobs in AWS Glue Studio [https://docs.aws.amazon.com/glue/latest/dg/author-job-glue.html] 與 Using AWS Glue Studio transforms [https://docs.aws.amazon.com/glue/latest/dg/edit-jobs-transforms.html]。

**各選項官方回饋（中文）**：
- **A.** SageMaker Data Wrangler 支援從 Amazon S3、Athena、Redshift、Feature Store 與 JDBC 等來源進行以 ML 為導向的資料準備與特徵化。此選項無法直接滿足 Kinesis 點擊流擷取需求，也未涵蓋題目所述的 Athena 目錄中繼資料工作流程。
- **B.** AWS Glue DataBrew 支援針對批次資料集（例如 Amazon S3 中的檔案與資料庫資料）進行視覺化、配方式的資料準備。此選項無法滿足在同一個可重複視覺化 ETL 工作流程中納入 Kinesis 點擊流事件，或更新可供 Athena 查詢的目錄中繼資料的需求。
- **C.** AWS Glue Studio 提供視覺化介面來建置 ETL 工作流程，並支援 Kinesis 與 JDBC 等來源。它可以套用抽樣、關聯與分區等轉換，並將整理後的資料寫入 Amazon S3，同時將中繼資料寫入 AWS Glue Data Catalog 供 Athena 查詢。
- **D.** Amazon EMR 上的 Apache Spark 可處理大規模資料與串流工作負載，包括自訂轉換邏輯。然而，此方法需要佈建 EMR 叢集並維護 Spark 程式碼，違反了題目中所述的營運偏好。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 AWS 視覺化無伺服器 ETL 工具的選型。關鍵需求包含：整合 Kinesis 串流與 JDBC 來源、執行抽樣／關聯／分區轉換、輸出至 S3 並更新 AWS Glue Data Catalog 供 Athena 查詢，且限制使用視覺化編輯器、不自行佈建 EMR 叢集。
- **🔍 各選項用途**：
  - **A.** SageMaker Data Wrangler 用於 ML 特徵工程與資料準備，不直接支援 Kinesis 串流擷取與 Athena 目錄中繼資料更新工作流程，因此不適用。
  - **B.** AWS Glue DataBrew 提供無程式碼的配方式批次資料清理，但不支援將 Kinesis 串流納入視覺化 ETL 管線或直接更新 Athena 目錄中繼資料，因此不適用。
  - **C.（✅ 正解）** AWS Glue Studio 提供無伺服器視覺化 ETL 編輯器，原生支援 Kinesis 與 JDBC 來源、關聯與分區轉換，並可寫入 S3 與 AWS Glue Data Catalog，完全符合所有需求。
  - **D.** Amazon EMR 搭配 Spark Streaming 雖具備完整串流與 ETL 處理能力，但需要佈建叢集並維護 Spark 程式碼，違反不佈建 EMR 且偏好視覺化編輯器的限制。

---

## 第 41 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某再生能源預測團隊在 Amazon SageMaker AI 中訓練一個神經網路，根據天氣與渦輪機遙測資料預測隔日發電量。經過多次重複執行後，在許多個 epoch 之後，訓練損失（training loss）與驗證損失（validation loss）仍然都很高且彼此非常接近。團隊已經確認輸入資料的縮放正確且標籤皆有效。

ML 工程師應採取哪項行動來改善模型的擬合度？

<details>
<summary>查看英文原題</summary>

A renewable energy forecasting team trains a neural network in Amazon SageMaker AI to predict next-day power output from weather and turbine telemetry. Across repeated runs, both the training loss and validation loss remain high and stay close together after many epochs. The team has already confirmed that the input data is correctly scaled and that the labels are valid.

Which action should the ML engineer take to improve the model's fit?

</details>

### 選項
- **A.** 加入 dropout 與更強的權重衰減（weight decay），然後重新訓練相同的架構。
- **B.** 提高模型容量並放寬正規化，然後重新訓練模型。 ✅ **[正確答案]**
- **C.** 縮短訓練時間，並保留第一個讓驗證損失有任何下降的檢查點（checkpoint）。
- **D.** 僅使用較簡單的樣本進行訓練，並維持目前的模型容量不變。

### 正確答案與中文解析
**正確答案**：`B`

當訓練損失與驗證損失同時偏高且數值相近時，學習曲線通常指向欠擬合（underfitting）而非過擬合（overfitting）。這表示模型未能充分學習訓練資料，因此務實的補救措施包括提高模型容量、改用更合適的架構，或放寬過強的正規化限制。

Dropout 與權重衰減等正規化技術是透過犧牲部分訓練擬合度來換取更好的泛化能力，適用於驗證表現明顯差於訓練表現的情境。提早停止（Early stopping）也主要是過擬合控制手段，用於在驗證指標開始退化時終止訓練。在 SageMaker AI 工作流程中，工程師應依據訓練與驗證曲線來決定調整容量、正規化或訓練時長，而非預設套用過擬合控制措施。如需更多背景說明，請參閱 SageMaker AI 文件中關於使用訓練與驗證曲線的說明 [https://docs.aws.amazon.com/sagemaker/latest/dg/train-valid-curve.html]。

**各選項官方回饋（中文）**：
- **A.** Dropout 與權重衰減屬於正規化技術，最適用於模型過度擬合訓練資料且泛化能力不佳的情況。在本情境中，訓練損失同樣偏高，因此加入更多正規化反而可能使擬合不足的問題惡化。
- **B.** 這種學習曲線型態顯示模型未能良好擬合訓練資料，因此模型很可能具有過高的偏差（bias）。提高模型容量或降低過強的正規化，有助於模型學習訓練資料中更多的訊號，同時可透過驗證指標確認泛化能力是否提升。
- **C.** 提早停止訓練適用於模型已學會訓練資料後、驗證損失開始惡化的情況。此處兩項損失皆維持偏高且接近，因此縮短訓練時間無法解決模型學習能力不足的問題。
- **D.** 移除較困難的樣本會降低評估的代表性，並減少模型接觸重要真實世界模式的機會。維持原本受限的模型容量也無法解決學習曲線中可見的高訓練損失問題。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查透過訓練與驗證損失曲線診斷模型欠擬合（underfitting／高 bias）與過擬合（overfitting／高 variance）的能力。關鍵線索為訓練與驗證損失皆偏高且接近，且已排除資料縮放與標籤錯誤，因此應提升模型表現能力而非加強正規化。
- **🔍 各選項用途**：
  - **A.** Dropout 與權重衰減是用於抑制過擬合的正規化手段，在模型已欠擬合時套用只會讓訓練與驗證損失更差。
  - **B.（✅ 正解）** 提高模型容量並放寬正規化能降低模型偏差（bias），讓神經網路有足夠能力捕捉資料中的複雜模式，是解決欠擬合的正確做法。
  - **C.** 提早停止（early stopping）用於防止訓練後期驗證損失上升的過擬合現象，對本題模型根本尚未學好特徵的欠擬合狀態沒有幫助。
  - **D.** 只用簡單樣本訓練會破壞資料分佈代表性並削弱真實情境泛化能力，且未解決模型容量不足的根本問題。

---

## 第 42 題｜複選題（選 2 項）
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某法律電子證據開示（e-discovery）供應商的 ML 營運團隊每晚會執行一個 Amazon SageMaker Pipeline，負責準備文件批次並更新 Amazon S3 中的特徵檔案。在營業時間內，則由 SageMaker AI 端點對文件進行分類以供律師審查。在新版本發布後，使用者回報間歇性失敗與推論變慢的問題。團隊需要以最少的營運開銷偵測工作流程錯誤與推論異常。

團隊應採取哪兩項行動？（選擇兩項）

<details>
<summary>查看英文原題</summary>

A legal e-discovery provider's ML operations team runs a nightly Amazon SageMaker Pipeline that prepares document batches and updates feature files in Amazon S3. During business hours, a SageMaker AI endpoint classifies documents for attorney review. After a new release, users report intermittent failures and slower inference. The team needs to detect workflow errors and inference anomalies with minimal operational overhead.

Which TWO actions should the team take?

</details>

### 選項
- **A.** 為端點呼叫次數、延遲、錯誤、資源使用率、容量與節流（throttling）設定 CloudWatch 儀表板與警示。 ✅ **[正確答案]**
- **B.** 檢視 SageMaker Pipelines 執行詳細資訊與處理作業的 CloudWatch Logs，以找出失敗的步驟、錯誤與瓶頸。 ✅ **[正確答案]**
- **C.** 將 CloudTrail 管理事件作為端點延遲、節流、處理失敗與容器日誌的主要來源。
- **D.** 使用 AWS Config 規則檢查管線步驟輸出、特徵分佈、端點回應與預測品質指標。
- **E.** 建立新的 SageMaker Model Monitor 排程，作為所有漂移、品質、偏差、工作流程與版本發布錯誤的主要監控框架。

### 正確答案與中文解析
**正確答案**：`A, B`

在正式環境的 ML 營運中，監控必須同時涵蓋工作流程層與推論層。SageMaker Pipelines 的執行詳細資訊可協助營運人員查看哪個步驟失敗、產生了哪些輸出，以及執行在哪裡變慢；而 CloudWatch Logs 則提供除錯所需的處理作業與容器訊息。

針對 SageMaker AI 端點，實務上應關注的遙測指標包括呼叫次數、延遲、錯誤、資源使用率、容量與節流。這些訊號本身雖不足以證明模型品質，卻是偵測營運異常（如執行個體過載、容器故障、請求暴增或回應緩慢）的正確第一道防線。

CloudTrail 與 AWS Config 各有不同的用途。CloudTrail 用於稽核 API 呼叫，AWS Config 則用於記錄組態歷史與合規狀態，因此兩者皆不應被當作資料處理作業或模型推論的主要執行期監控系統。

針對新專案，當 AWS 原生觀測工具與官方建議方法就能滿足需求時，應避免圍繞已進入維護模式的服務建置監控策略。應結合 CloudWatch、管線執行檢查、儀表板、警示與符合工作負載特性的品質檢查，而非依賴單一萬用的漂移或健康指標。

相關文件包含 SageMaker Pipelines 執行詳細資訊 [https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines-studio-view-execution.html] 與 SageMaker AI 的 CloudWatch Logs [https://docs.aws.amazon.com/sagemaker/latest/dg/logging-cloudwatch.html]。

**各選項官方回饋（中文）**：
- **A.** 此行動使用了 SageMaker AI 端點的標準營運遙測指標。監控流量、延遲、錯誤、資源飽和度與節流狀況，能幫助團隊快速偵測推論異常，並在使用者影響擴大前做出回應。
- **B.** 此行動直接滿足夜間資料準備管線的工作流程監控需求。Pipeline 執行詳細資訊可顯示步驟狀態與輸出，而 CloudWatch Logs 則提供作業層級的日誌訊息，有助於隔離處理失敗原因。
- **C.** CloudTrail 記錄來自使用者、角色與 AWS 服務的 API 活動，適合用於稽核追蹤。它並非執行期延遲、資源飽和度、推論錯誤或處理作業日誌輸出的主要來源。
- **D.** AWS Config 負責記錄資源組態變更並依據合規規則評估資源。它並非設計用來檢查 ML 負載內容、驗證特徵分佈或從推論回應衡量模型品質。
- **E.** SageMaker Model Monitor 目前處於維護模式（maintenance mode），因此不適合用於建立新的監控框架。此外，它也無法取代針對管線與端點失敗的工作流程執行檢查、CloudWatch 日誌與營運警示。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查生產環境 ML 系統的雙層可觀測性（工作流程層與推論端點層）設計，並要求低營運開銷。團隊需要分別掌握夜間 SageMaker Pipeline 的步驟失敗／瓶頸，以及日間 SageMaker 端點的間歇性錯誤與延遲問題。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** CloudWatch 指標儀表板與警示用於即時監控 SageMaker 端點的呼叫、延遲、錯誤、資源使用率與節流，能直接偵測推論層異常，因此正確。
  - **B.（✅ 正解）** SageMaker Pipelines 執行檢視與 CloudWatch Logs 用於追蹤管線步驟狀態與處理作業容器日誌，能直接定位工作流程層錯誤與瓶頸，因此正確。
  - **C.** AWS CloudTrail 用於稽核 AWS API 呼叫紀錄，不提供端點延遲、節流或容器執行期日誌，不適合做為效能與錯誤監控來源。
  - **D.** AWS Config 用於追蹤資源組態變更與合規檢查，無法檢視 ML 推論內容、特徵分佈或管線輸出品質。
  - **E.** SageMaker Model Monitor 已處於維護模式，不建議用於新建監控架構，且無法取代管線與端點的營運日誌與警示。

---

## 第 43 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某職業運動聯盟的球迷分析團隊每晚會從購票紀錄、應用程式活動與電子郵件互動建立批次特徵。資料科學家需要一個集中式平台，以便在流失預測與追加銷售模型之間探索與重複使用這些特徵。他們還需要使用相容 SQL 的工具，針對 Amazon S3 中的資料建置歷史訓練資料集。該應用程式在推論期間不需要毫秒級的特徵查詢。

哪個解決方案能以最少的營運開銷滿足這些需求？

<details>
<summary>查看英文原題</summary>

A professional sports league's fan analytics team creates nightly batch features from ticket purchases, app activity, and email engagement. Data scientists need a central place to discover and reuse these features across churn and upsell models. They also need to build historical training datasets by using SQL-compatible tools against data in Amazon S3. The application does not need millisecond feature lookups during inference.

Which solution will meet these requirements with the LEAST operational overhead?

</details>

### 選項
- **A.** 建立僅包含離線儲存區（offline store）的 SageMaker Feature Store 特徵群組，擷取批次特徵，並使用 Athena 進行查詢。 ✅ **[正確答案]**
- **B.** 將每晚的特徵檔案串流至 Kinesis Data Streams，以 Lambda 消費並將彙總結果儲存至 DynamoDB。
- **C.** 使用 AWS Glue 編目程式（crawler）對 S3 特徵檔案進行編目，透過 Athena 查詢，並在獨立的筆記本中管理特徵的重複使用。
- **D.** 建立僅包含線上儲存區（online store）的 SageMaker Feature Store 特徵群組，擷取批次特徵，並使用 GetRecord 進行查詢。

### 正確答案與中文解析
**正確答案**：`A`

Amazon SageMaker Feature Store 旨在協助團隊跨 ML 工作流程儲存、共享、探索與重複使用特徵。特徵群組（feature group）可使用以 Amazon S3 為基礎的離線儲存區來保存歷史特徵資料，當資料科學家需要從批次產生的特徵組裝訓練資料集時，這是最自然的選擇。請參閱 Amazon SageMaker AI 開發人員指南中的 SageMaker Feature Store 概觀 [https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html]。

線上儲存區與離線儲存區解決的是不同的存取模式。線上儲存區適用於即時特徵值的低延遲存取，而離線儲存區則支援用於訓練與分析的批次存取。由於團隊不需要毫秒級推論查詢，因此僅使用離線儲存區既能避免不必要的線上儲存開銷，同時又能透過 Athena 對 S3 資料進行分析。關於如何選擇線上與離線儲存組態，請參閱 Feature Store storage configurations [https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-storage-configurations.html]。

AWS Glue 與 Athena 適合查詢資料湖檔案，但無法取代 Feature Store 的特徵管理能力。Kinesis Data Streams 與 DynamoDB 適合即時事件處理或應用程式狀態儲存，但無法提供可重複 ML 訓練資料集所需的受管離線特徵歷史與探索工作流程。

**各選項官方回饋（中文）**：
- **A.** 此選項正確，因為離線儲存區專為 Amazon S3 中特徵資料的批次存取而設計。SageMaker Feature Store 提供受管儲存庫來共享與探索特徵，且離線儲存區可搭配 Athena 等相容 SQL 的分析工具使用。
- **B.** 此選項不正確，因為 Kinesis Data Streams 是針對自訂即時串流應用程式進行最佳化，並不適合用來集中管理可供訓練重複使用的批次特徵。DynamoDB 雖可儲存彙總值，但此架構未提供團隊所需的 S3 離線特徵歷史紀錄與 Athena 查詢路徑。
- **C.** 此選項不正確，因為 Glue 與 Athena 雖可支援 S3 資料的結構描述探索與 SQL 查詢，但無法提供 SageMaker Feature Store 的受管特徵儲存庫能力。在獨立筆記本中管理特徵重複使用會增加營運開銷，並提高特徵定義不一致的風險。
- **D.** 此選項不正確，因為線上儲存區是專為低延遲特徵存取（例如推論時期查詢）而設計。本題需求是使用相容 SQL 的工具從 Amazon S3 建立歷史訓練資料集，而非透過線上 API 擷取單筆紀錄。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 SageMaker Feature Store 線上（online）與離線（offline）儲存區的適用情境。核心需求為集中探索與重用跨模型的批次特徵、透過 SQL 查詢 S3 歷史資料建立訓練集，且明確不需要毫秒級線上推論查詢，因此選用僅含離線儲存區的 Feature Store 搭配 Athena 最符合低營運開銷原則。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** SageMaker Feature Store 離線儲存區以 S3 為底層，專為批次歷史特徵儲存、集中探索與重用設計，且原生支援 Athena SQL 查詢，完全契合需求。
  - **B.** Kinesis Data Streams、Lambda 與 DynamoDB 適用於即時串流與低延遲鍵值存取，缺乏特徵集中管理與 S3 歷史 SQL 查詢能力，且架構過於複雜。
  - **C.** AWS Glue Crawler 搭配 Athena 僅提供資料湖編目與 SQL 查詢，沒有受管特徵儲存庫機制，靠筆記本手動共享會增加維護成本與不一致風險。
  - **D.** SageMaker Feature Store 線上儲存區與 GetRecord API 用於毫秒級單筆推論查詢，不保存歷史訓練集也不支援 SQL 批次查詢，與需求相反。

---

## 第 44 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某海運物流公司的 ML 平台團隊在 Amazon SageMaker AI 中訓練一個 XGBoost 延誤預測模型。每次訓練管線成功執行後，會將候選模型版本登錄至 SageMaker Model Registry，並由審查人員核准可上線至正式環境的版本。正式環境應用程式會向一個具名的 SageMaker 即時端點（real-time endpoint）發送低延遲同步請求，且端點名稱必須對用戶端保持穩定。團隊應使用哪個解決方案來自動化正式環境的部署升級？

<details>
<summary>查看英文原題</summary>

A maritime logistics firm's ML platform team trains an XGBoost delay prediction model in Amazon SageMaker AI. Each successful training pipeline run registers a candidate model version in SageMaker Model Registry, and a reviewer approves the version that is ready for production. The production application sends low-latency synchronous requests to a named SageMaker real-time endpoint, and the endpoint name must remain stable for clients. Which solution should the team use to automate production promotion?

</details>

### 選項
- **A.** 使用 Amazon Bedrock Custom Model Import 透過 Bedrock 公開 XGBoost 模型成品，並停止更新 SageMaker 端點。
- **B.** 在每次核准後，於主控台中使用 SageMaker JumpStart 將已核准的模型版本啟動至新的預先設定正式環境端點。
- **C.** 使用搭配 SageMaker Python SDK 的 CI/CD 指令碼，將已核准的模型版本部署至既有的即時 SageMaker 端點。 ✅ **[正確答案]**
- **D.** 使用 SageMaker Serverless Inference 在每次發布時重新建立端點，並接受週期性流量尖峰期間的冷啟動。

### 正確答案與中文解析
**正確答案**：`C`

SageMaker Model Registry 提供集中管理模型版本、追蹤中繼資料以及在正式部署前管理核准狀態的機制。版本獲准後，CI/CD 步驟即可使用 SageMaker Python SDK 或 API 工具來建立或更新部署，透過 SageMaker 端點提供已核准的模型版本。

對於已經呼叫特定名稱即時端點的應用程式而言，實務目標是在不強迫每個用戶端更改端點名稱的情況下實現自動化升級。SageMaker 即時端點專為具有低延遲需求的同步推論而設計，且端點部署流程應由程式碼驅動，而非手動在主控台操作。請參閱 Deploy a Model from the Model Registry [https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-deploy.html] 與 Deploy models to real-time endpoints [https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html]。

SageMaker JumpStart 並不適合此情境，因為團隊已有自訂訓練與 Model Registry 工作流程，且需求是針對已核准模型版本進行自動化升級。Amazon Bedrock Custom Model Import 僅與透過 Bedrock 部署受支援的自訂基礎模型有關，不適用於必須繼續在 SageMaker 即時端點上執行的 XGBoost 模型。Serverless Inference 雖適用於不規則流量與降低維運負擔，但在需要保留既有即時端點模式並避免冷啟動影響的情境下並非合適的取捨。

**各選項官方回饋（中文）**：
- **A.** Amazon Bedrock Custom Model Import 適用於受支援的自訂基礎模型（FM）工作流程，而非用來取代託管於 SageMaker 的 XGBoost 正式環境端點。此作法也違反了持續透過既有 SageMaker 即時端點提供服務的需求。
- **B.** SageMaker JumpStart 適合將預訓練模型部署至預先設定的端點，但透過主控台手動操作並不符合自動化需求。此外，啟動新端點也無法為用戶端應用程式保留既有的正式環境端點名稱。
- **C.** 此方法直接使用已登錄且經核准的模型版本，與 Model Registry 工作流程完全一致。透過在自動化發布步驟中使用 SageMaker Python SDK，可將模型部署至既有 SageMaker 端點，同時為用戶端應用程式維持穩定的正式環境端點抽象層。
- **D.** SageMaker Serverless Inference 可降低具有閒置期或不規則流量之工作負載的基礎設施管理成本，但這會改變託管模式。本情境要求既有的低延遲即時端點名稱必須對同步用戶端流量保持穩定。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查如何將 SageMaker Model Registry 的核准流程與自動化 CI/CD 部署整合至既有即時端點。關鍵限制包含：模型為傳統 XGBoost、需要低延遲同步推論、自動化上線，且既有端點名稱不可變動以維持用戶端相容性。
- **🔍 各選項用途**：
  - **A.** Amazon Bedrock Custom Model Import 僅用於匯入受支援架構的自訂基礎模型（FM），不支援 XGBoost，也無法保留原本的 SageMaker 端點。
  - **B.** 透過主控台使用 SageMaker JumpStart 屬於手動流程且會建立新端點，同時違反自動化部署與維持原端點名稱兩項需求。
  - **C.（✅ 正解）** 以 CI/CD 指令碼搭配 SageMaker Python SDK 更新既有即時端點，可無縫銜接 Model Registry 核准狀態並維持端點名稱與低延遲特性，為最佳解。
  - **D.** SageMaker Serverless Inference 適合間歇性流量且可接受冷啟動的場景，重建端點且容忍冷啟動不符合本題低延遲與穩定端點名稱的要求。

---

## 第 45 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某生醫文獻出版商的 AI 工程團隊使用 Amazon Bedrock 基礎模型（FM），為新取得授權的期刊文章產生中繼資料摘要。每天傍晚，團隊必須處理數十萬筆獨立的提示詞（prompts）。只要在隔天早上前完成即可接受，沒有終端使用者在等待單一回應。團隊希望達到最低營運開銷，且不希望維護 SageMaker AI 端點或預留專用的 Bedrock 容量。

團隊應選擇哪個部署選項？

<details>
<summary>查看英文原題</summary>

A biomedical literature publisher's AI engineering team uses an Amazon Bedrock foundation model (FM) to create metadata summaries for newly licensed journal articles. Each evening, the team must process several hundred thousand independent prompts. Completion by morning is acceptable, and no end user is waiting for an individual response. The team wants the lowest operational overhead and does not want to maintain a SageMaker AI endpoint or reserve dedicated Bedrock capacity.

Which deployment option should the team select?

</details>

### 選項
- **A.** 提交 Amazon Bedrock 批次推論（batch inference）作業，從 Amazon S3 讀取提示詞紀錄並將結果寫入 Amazon S3。 ✅ **[正確答案]**
- **B.** 購買 Amazon Bedrock Provisioned Throughput，並從 Amazon SQS 工作者機群同步呼叫模型。
- **C.** 將 SageMaker JumpStart 基礎模型部署至即時端點，並將每篇文章作為線上請求進行路由。
- **D.** 將 FM 部署在 SageMaker AI 非同步推論（asynchronous inference）端點上，並將每篇文章作為非同步請求提交。

### 正確答案與中文解析
**正確答案**：`A`

針對大規模離線基礎模型工作負載，Amazon Bedrock 批次推論（batch inference）是最佳選擇，因為它能非同步處理大量獨立提示詞，並以 Amazon S3 作為輸入與輸出的交換點。其運作思維與互動式即時呼叫不同：應用程式先準備好提示詞資料集、啟動作業，待作業完成後再讀取產生的結果。這種取捨以吞吐量與營運簡化為優先，而非追求單筆請求的即時延遲。

Provisioned Throughput 是一種容量規劃選擇，適用於需要專用吞吐量或可預測效能表現的工作負載，但它會帶來團隊希望避免的容量承諾。SageMaker AI 即時端點針對低延遲線上推論進行最佳化，而 SageMaker AI 非同步端點則適用於可接受端點託管、但無需立即回應的情境。在本情境中，兩個 SageMaker 選項都會增加團隊明確想避免的端點管理負擔。

選擇 FM 部署選項時，應依據工作負載特性搭配對應的服務模式：互動式呼叫用即時端點、流量變動大用無伺服器或隨選模式、需要穩定專用吞吐量用佈建容量、大量可離線處理的提示詞則用批次推論。請參閱 Amazon Bedrock Batch inference 文件 [https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html]、Provisioned Throughput 指南 [https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html] 以及 SageMaker AI 模型部署選項概觀 [https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-deployment.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項正確，因為該工作負載屬於離線、大規模且可容忍延遲完成的任務。Amazon Bedrock 批次推論專為非同步處理大量提示詞而設計，使用 Amazon S3 作為輸入與輸出位置，且無需維護 SageMaker AI 端點或預留專用 Bedrock 容量。
- **B.** 當應用程式需要專用模型容量或可預測的吞吐量時，Provisioned Throughput 才適用。本工作負載明確避免預留專用 Bedrock 容量，且自建工作者機群相較於受管批次作業會增加編排開銷。
- **C.** 即時端點適用於需要低延遲回應的互動式工作負載。本情境不需要逐筆即時互動，且團隊明確不希望維護 SageMaker AI 端點。
- **D.** SageMaker AI 非同步推論可處理負載較大或處理時間比一般即時呼叫更長的請求。然而，此方法仍需部署與維運 SageMaker AI 端點，與題目中的營運需求相衝突。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查基礎模型（FM）推論部署模式的選擇。情境特徵為每日離線處理數十萬筆獨立提示詞、可容忍隔日完成，且限制不維護 SageMaker 端點、不預留專用 Bedrock 容量，因此受管批次推論為最理想方案。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon Bedrock 批次推論專為離線大規模非同步提示詞處理而設計，直接以 S3 讀寫資料且無需端點管理或容量預留，完全符合需求。
  - **B.** Amazon Bedrock Provisioned Throughput 用於預留固定吞吐量，搭配 SQS 工作者機群不僅違反不預留容量的限制，還增加額外維運成本。
  - **C.** SageMaker JumpStart 即時端點用於低延遲互動推論，會產生不必要的端點維護成本，違反不維護 SageMaker 端點的條件。
  - **D.** SageMaker AI 非同步推論雖適合長時或大負載的非即時請求，但仍屬於需自行管理的 SageMaker 端點，不符合最低營運開銷要求。

---

## 第 46 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某大學入學分析團隊使用 Amazon SageMaker AI 訓練作業與端點來對申請審查工作負載進行評分。團隊已經使用 Amazon CloudWatch 儀表板來監控端點延遲、呼叫次數與執行個體使用率。某個部署指令碼最近在維護時段內突然發出了異常大量的資源佈建與權限變更操作。營運經理希望在不自行建置自訂異常偵測器的情況下，針對異常的 API 寫入活動模式取得自動化警示。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A university admissions analytics team uses Amazon SageMaker AI training jobs and endpoints to score application review workloads. The team already uses Amazon CloudWatch dashboards for endpoint latency, invocation counts, and instance utilization. A deployment script recently made an unusual burst of resource provisioning and permission changes during a maintenance window. The operations manager wants automated alerts for abnormal API write activity patterns without building a custom anomaly detector.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 在 SageMaker 端點呼叫指標上設定 CloudWatch 異常偵測（anomaly detection），並透過 SNS 發送警示通知。
- **B.** 為追蹤（trail）啟用 CloudTrail Insights，並將產生的洞察事件路由至 EventBridge 規則以發送通知。 ✅ **[正確答案]**
- **C.** 針對訓練作業所使用的 S3 物件啟用 CloudTrail 資料事件，並在 Amazon S3 中檢視送達的稽核日誌。
- **D.** 為已核准的端點設定建立 AWS Config 規則，並針對不合規資源呼叫 SSM Automation 文件。

### 正確答案與中文解析
**正確答案**：`B`

CloudTrail 是 AWS 用於稽核 API 活動的服務，涵蓋使用者、角色與 AWS 服務所執行的動作。對於使用 SageMaker AI 的 ML 平台而言，這類稽核紀錄與聚焦於呼叫次數、延遲、錯誤及資源使用率等營運遙測的 CloudWatch 指標相輔相成。

CloudTrail Insights 解決的是與一般日誌收集不同的監控問題。它會分析平常的管理事件模式，並偵測異常的寫入活動，例如非預期的資源佈建激增或 IAM 相關權限變更。當產生洞察事件（insight event）時，即可搭配 EventBridge 觸發通知或自動化處理。

CloudWatch 異常偵測雖適合分析指標行為，但端點指標無法回答「是誰或什麼程式正在進行異常 API 變更」的問題。AWS Config 規則有助於持續評估資源是否符合已核准的組態，但並非設計用來偵測異常 API 活動模式。S3 的 CloudTrail 資料事件適用於物件層級稽核，但本情境的核心是管理寫入活動與自動化異常警示。

如需 SageMaker AI 相關 AWS 監控背景資訊，請參閱 SageMaker AI 監控概觀 [https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-overview.html] 與 SageMaker AI CloudTrail 稽核 [https://docs.aws.amazon.com/sagemaker/latest/dg/logging-using-cloudtrail.html]。

**各選項官方回饋（中文）**：
- **A.** CloudWatch 異常偵測適用於延遲、呼叫次數與使用率等營運指標。本題需求是偵測異常的 API 寫入活動模式，而非端點流量或執行期效能的變化。
- **B.** CloudTrail Insights 會分析管理寫入事件，並與帳戶的正常行為基準進行比較，以識別異常的 API 活動模式。將產生的事件透過 EventBridge 路由，即可在不建置自訂異常偵測邏輯的情況下實現自動化警示。
- **C.** CloudTrail 資料事件經設定後可記錄高流量的 S3 物件層級操作。然而本問題涉及資源佈建與權限變更的異常管理寫入活動，且僅在 S3 中人工檢視日誌本身並無法提供自動化異常警示。
- **D.** AWS Config 適合用於記錄組態變更並依據合規規則評估資源。它無法作為異常偵測機制來識別 API 寫入活動的突增或異常模式。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 AWS 安全與治理監控工具的區別，聚焦於自動化偵測異常的管理層 API 寫入活動（如資源佈建與權限變更突增），且要求無需自建異常偵測邏輯。
- **🔍 各選項用途**：
  - **A.** CloudWatch 異常偵測針對效能與流量指標（如端點呼叫量）進行統計異常分析，無法監測帳戶層級的 API 寫入活動突增。
  - **B.（✅ 正解）** CloudTrail Insights 原生分析管理事件中的異常寫入活動模式，搭配 EventBridge 規則即可免自建模型實現自動化異常通知，為正確解法。
  - **C.** CloudTrail 資料事件僅記錄 S3 物件讀寫等資料面操作，不含管理面佈建與權限變更，且手動檢視日誌不符合自動化警示需求。
  - **D.** AWS Config 規則搭配 SSM Automation 用於檢查資源組態合規性與自動修復，並不具備偵測 API 寫入行為異常激增的能力。

---

## 第 47 題｜複選題（選 2 項）
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某汽車保險公司的 ML 工程團隊正在為理賠分流模型準備多模態訓練資料集。每筆紀錄包含數值維修估價、理賠員文字說明與車損照片。團隊有一個受保護的「客戶年齡」面向（facet）以及一個「車型」子群組（subgroup）。目標標籤包含多個類別：理賠（pay）、拒賠（deny）、調查（investigate）與要求補件（request information）。團隊必須識別不同面向值之間在結果上的分佈偏差，包含僅在特定車型子群組內出現的差異。同時，團隊也希望避免僅因紀錄筆數不同就將其視為結果分佈偏差的充分證據。

在訓練之前，團隊應採取哪兩項行動？（選擇兩項）

<details>
<summary>查看英文原題</summary>

An auto insurance carrier's ML engineering team is preparing a multimodal training set for a claim triage model. Each record contains numeric repair estimates, adjuster text, and damage photographs. The team has a protected customer-age facet and a vehicle-type subgroup. The target label has several classes: pay, deny, investigate, and request information. The team must identify distributional bias in outcomes across facet values, including disparities that appear only within vehicle-type subgroups. The team also wants to avoid treating a simple difference in record counts as sufficient evidence of outcome distribution bias.

Which TWO actions should the team take before training?

</details>

### 選項
- **A.** 從文字與影像模態中移除紀錄，直到每個面向都擁有相同數量的樣本為止。
- **B.** 針對每個面向值計算類別不平衡（Class Imbalance），並在紀錄筆數相等後即停止分析。
- **C.** 計算每個面向值之間結果分佈的 Jensen-Shannon 散度或 Kullback-Leibler 散度。 ✅ **[正確答案]**
- **D.** 將所有目標類別合併為單一正向類別後，計算標籤比例差異（Difference in Proportions of Labels）。
- **E.** 在每個車型子群組內，跨面向值計算條件人口統計差異（Conditional Demographic Disparity）。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`C, E`

多模態訓練資料的偏差分析應區分「樣本代表性不平衡」與「結果分佈差異」。一個資料集即使在每個面向值上擁有相同數量的樣本，仍可能對這些面向值指派截然不同的目標結果。針對多類別目標，Jensen-Shannon divergence 與 Kullback-Leibler divergence 等指標更為合適，因為它們比較的是完整的結果分佈，而不僅僅是每個群組的資料量。

當整體視角可能掩蓋子群組效應時，Conditional Demographic Disparity（CDD）非常有用。例如，理賠分流資料集在整體上可能看似平衡，但在特定車型上卻呈現明顯不同的拒賠或調查模式。檢查子群組切面能幫助團隊在不誤信全域平均值的情況下最佳化多模態資料集。

Class Imbalance 與 Difference in Proportions of Labels（DPL）依然是有效的偏差概念，但它們回答的是不同問題：Class Imbalance 關注各面向的筆數比例，而 DPL 則著重於正向結果比率。當目標包含多個具實務意義的類別時，過早將類別合併或僅為了平衡筆數而刪除資料，反而會降低資料品質並掩蓋真正的偏差訊號。

關於這些偏差指標的 AWS 指南，請參閱 SageMaker 訓練前偏差衡量文件 [https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html]。

**各選項官方回饋（中文）**：
- **A.** 此行動不正確，因為在未釐清紀錄代表意義的情況下，單純為了讓筆數相等而刪除多模態紀錄屬於反模式（anti-pattern）。這可能破壞對真實理賠型態的覆蓋度，且依然無法偵測子群組內的結果差異。
- **B.** 此行動不正確，因為 Class Imbalance 僅衡量某個面向的紀錄筆數是否多於或少於另一個面向。紀錄筆數相等並無法證明多類別結果在不同面向值之間的分佈是公平的。
- **C.** 此行動正確，因為 Jensen-Shannon divergence 與 Kullback-Leibler divergence 能比較不同面向之間結果分佈的差異程度。當目標具有多個類別且關注點在於分佈差異時，這些指標比單純計算筆數更為合適。
- **D.** 此行動不正確，因為 Difference in Proportions of Labels 適用於比較不同面向值之間有利結果的比例。將數個在業務上截然不同的目標類別強行合併為單一正向類別，可能會掩蓋原始各類別之間的分佈偏差。
- **E.** 此行動正確，因為 Conditional Demographic Disparity 會同時評估整體面向與各子群組內的差異。這有助於找出在整體資料集中可能被隱藏、但在特定車型切面中顯現出來的偏差。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查訓練前資料偏差指標（SageMaker Clarify 指標概念）在多類別標籤與子群組分析中的選用。關鍵需求為比較多類別結果的「分佈差異」（非單純樣本筆數），以及偵測隱藏在「車型」子群組內的偏差（辛普森悖論現象）。
- **🔍 各選項用途**：
  - **A.** 盲目刪除紀錄來拉平各面向筆數會損失真實資料分佈與代表性，也無法揭露結果分佈或子群組偏差。
  - **B.** Class Imbalance（CI）僅衡量各面向樣本數量是否失衡，無法衡量多類別目標標籤的分佈差異，不符合題目排除單純筆數差異的要求。
  - **C.（✅ 正解）** Jensen-Shannon（JS）與 Kullback-Leibler（KL）散度專用於比較多類別結果的完整機率分佈差異，能精準量測不同年齡面向的結果分佈偏差，因此正確。
  - **D.** Difference in Proportions of Labels（DPL）主要用於二元有利結果比例比較，將四個業務意義不同的類別強行合併會掩蓋各類別的真實偏差。
  - **E.（✅ 正解）** Conditional Demographic Disparity（CDD）專門評估在特定子群組條件下各面向的差異，能揭露整體平均下被隱藏的車型子群組偏差，因此正確。

---

## 第 48 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某公共廣播電視網的 AI 工程團隊使用 Amazon Bedrock 基礎模型，在現場廣播結束後產生節目摘要。當重大新聞爆發時，請求量會出現不可預測的尖峰。該團隊獲准在支援該模型的任何 AWS 區域處理請求，且希望由 AWS 跨區域路由推論請求，而無需自行建置區域路由邏輯。

ML 工程師應使用哪種部署組態？

<details>
<summary>查看英文原題</summary>

A public radio network's AI engineering team uses an Amazon Bedrock foundation model to generate show summaries after live broadcasts. Request volume spikes unpredictably when major news breaks. The team is permitted to process requests in any supported AWS Region for the model, and the team wants AWS to route inference requests across Regions without building regional routing logic.

Which deployment configuration should the ML engineer use?

</details>

### 選項
- **A.** 在主要 AWS 區域為該模型購買 Amazon Bedrock Provisioned Throughput。
- **B.** 在多個區域中部署獨立的 SageMaker AI 端點，並在其前方放置負載平衡器。
- **C.** 將模型部署至具有共用託管資源的 SageMaker AI 多模型端點（multi-model endpoint）。
- **D.** 使用 Amazon Bedrock 跨區域推論設定檔（cross-Region inference profile）呼叫基礎模型。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

對於 Amazon Bedrock 基礎模型推論而言，跨區域推論設定檔（cross-Region inference profile）是將受支援的模型呼叫請求跨一或多個 AWS 區域進行路由的受管機制。實用的理解方式是：應用程式只需呼叫該設定檔，Bedrock 就會在設定檔支援的範圍內自動處理區域路由決策，無需在應用程式中撰寫自訂的區域選擇邏輯。

Provisioned Throughput 解決的是不同的資源配置問題：當流量穩定或容量規劃足以支持預留承諾時，它可為模型保留固定吞吐容量，但這與跨區域分散隨選請求壓力不同。面對不規則的突發尖峰，只要組織允許在這些區域處理資料，推論設定檔的跨區域路由能力便是更佳選擇。

即時端點與多模型端點等 SageMaker AI 託管選項適用於團隊自行託管於 SageMaker AI 的模型，但會帶來本情境未要求的基礎設施維運責任。如需了解這些部署模式的差異，請參閱 Amazon Bedrock inference profiles 文件 [https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html] 與更廣泛的 SageMaker AI 模型部署與推論選項 [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html]。

**各選項官方回饋（中文）**：
- **A.** Provisioned Throughput 用於為可預測的工作負載預留模型容量，本身並不提供自動跨區域請求路由功能。此選項也會將工作負載集中在主要區域，不符合題目所述的跨區域分佈需求。
- **B.** 使用多個獨立 SageMaker AI 端點搭配負載平衡器的架構，需要團隊自行託管與管理各區域端點。題目要求使用 AWS 受管路由來呼叫 Amazon Bedrock 模型，而非自行建置與維運該路由層。
- **C.** SageMaker AI 多模型端點適用於在共用端點基礎設施上託管多個模型。本情境使用的是 Amazon Bedrock 基礎模型，且需要受管跨區域路由，因此此託管模式與需求不符。
- **D.** 此選項正確，因為 Amazon Bedrock 推論設定檔可將受支援的模型呼叫請求跨區域進行路由。這種方法有助於吸收突發需求，且不需要團隊維運獨立的區域路由程式碼。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon Bedrock 應對不可預測流量尖峰時的跨區域受管路由機制。關鍵需求包含：使用 Bedrock FM、允許跨區域處理、由 AWS 自動路由請求而不自建路由邏輯。
- **🔍 各選項用途**：
  - **A.** Amazon Bedrock Provisioned Throughput 用於單一區域內預留可預測的固定吞吐量，無法應對跨區域自動路由與突發尖峰分流。
  - **B.** 跨區域 SageMaker 端點搭配負載平衡器屬於自建多區域基礎設施與路由層，既偏離 Bedrock 也大幅增加維運負擔。
  - **C.** SageMaker AI 多模型端點用於在單一端點共用資源託管大量模型，與 Bedrock 跨區域路由無關。
  - **D.（✅ 正解）** Amazon Bedrock 跨區域推論設定檔提供原生受管跨區域請求路由，能自動分散突發流量且免寫路由程式碼，為正確答案。

---

## 第 49 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某數位語言家教平台使用 Amazon Bedrock 基礎模型，根據使用者上傳的課程筆記產生練習題。部分請求包含冗長的對話歷史與檢索到的上下文，導致 token 使用量難以預測。該平台使用的 Amazon Bedrock 模型支援 CountTokens API。產品團隊希望 ML 工程師在呼叫模型之前，先限制單一請求可消耗的 token 上限，同時仍能持續監控長期的實際使用趨勢。

哪個解決方案能以最少的營運開銷滿足這些需求？

<details>
<summary>查看英文原題</summary>

A digital language tutoring platform uses Amazon Bedrock foundation models to generate practice exercises from user-uploaded lesson notes. Some requests include long conversation history and retrieved context, which makes token usage unpredictable. The platform uses Amazon Bedrock models that support the CountTokens API. The product team wants the ML engineer to cap the tokens that any single request can consume before the model call and still monitor actual usage trends over time.

Which solution will meet these requirements with the LEAST operational overhead?

</details>

### 選項
- **A.** 在推論後使用 AWS Cost Explorer 每小時報告，預測每月支出，並手動將高成本專案切換至較小的模型。
- **B.** 呼叫 Amazon Bedrock CountTokens，修剪或拒絕過長的提示詞，設定最大輸出 token 上限，並在 CloudWatch 中追蹤 token 指標。 ✅ **[正確答案]**
- **C.** 為 Bedrock 費用建立 AWS Budgets 成本預算，向產品負責人發送警示，並在收到警示後要求使用者縮短提示詞。
- **D.** 在 Service Quotas 中監控 Amazon Bedrock 配額使用率，申請配額提升，並在尖峰流量期間重試遭節流的請求。

### 正確答案與中文解析
**正確答案**：`B`

對於生成式 AI 工作負載而言，token 是直接的成本驅動因素：冗長的提示詞、對話歷史、檢索上下文與過長的回應都會推高推論成本。控制請求層級成本的務實作法，是在呼叫模型前先估算 token 使用量，接著套用應用程式策略（例如修剪上下文、拒絕請求、限制回應長度或將請求導向較便宜的模型）。

對於受支援的模型，Amazon Bedrock CountTokens 能在不執行完整推論的情況下估算請求的 token 數，正好支援這類推論前的決策。由於實際輸出長度在生成前無法確定，因此搭配最大輸出 token 設定即可補齊回應端的控制。接著透過 CloudWatch 監控，就能掌握長期的實際 token 使用模式（包含輸出端行為）。

Cost Explorer 與 AWS Budgets 仍是重要的財務管理工具，但它們運作於支出分析與事後警示層，而非單一提示詞的前置閘門。Service Quotas 用於檢視配額與申請容量提升，屬於容量管理控制，而非針對單一 Bedrock 請求的精確成本控管。相關文件請參閱 Amazon Bedrock quotas [https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html]、AWS Cost Explorer [https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html] 與 AWS Budgets [https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html]。

**各選項官方回饋（中文）**：
- **A.** Cost Explorer 適用於分析成本與使用趨勢、將支出分組以及預測未來成本。它無法在推論前檢查單一提示詞，也無法強制執行單次請求的 token 上限。
- **B.** 對於受支援的 Bedrock 模型，CountTokens 可在執行推論前估算請求的 token 數量，讓應用程式得以強制執行請求層級的 token 預算。設定最大輸出 token 上限可控制回應端的 token 增長，而 CloudWatch token 指標則提供請求完成後的實際使用趨勢可視性。
- **C.** AWS Budgets 可針對實際或預測支出發出警示並支援成本治理流程。然而，預算警示無法在模型呼叫發生前攔截昂貴的單一請求。
- **D.** Service Quotas 可協助團隊檢視服務上限並在需要更多容量時申請提升。它不提供精確的應用程式層級 token 預算控制，而且重試遭節流的呼叫若未在推論前修剪大型提示詞，反而可能增加營運風險。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查生成式 AI 推論的細粒度 token 成本控管與觀測策略。核心需求分為兩部分：在「推論前」限制單一請求的輸入與輸出 token 上限，以及在「推論後」持續追蹤實際 token 使用趨勢。
- **🔍 各選項用途**：
  - **A.** AWS Cost Explorer 用於事後費用分析與支出預測，無法在呼叫模型前攔截或限制單筆過長的提示詞。
  - **B.（✅ 正解）** 結合 CountTokens API 事前估算並修剪／拒絕超額提示詞、設定 max output tokens 控管回應長度，並以 CloudWatch 監控長期趨勢，完整涵蓋事前控制與事後觀測，為正確答案。
  - **C.** AWS Budgets 用於帳單層級的預算警示，屬於事後／聚合層級治理，無法針對單次請求進行即時 token 上限控管。
  - **D.** Service Quotas 用於管理帳戶 API 吞吐量配額而非成本控管，申請提高配額與重試請求無法防止單筆請求消耗過多 token。

---

## 第 50 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某線上旅遊市集的 AI 工程團隊使用 Amazon Bedrock 基礎模型，根據檢索到的目的地內容產生行程摘要。團隊擁有一組版本化的提示詞，以及來自已核准版本的領域專家（SME）參考答案。即使摘要的用字與參考答案不同，只要語意正確仍可接受。團隊需要建立可重複執行的效能基準線（baseline），並在提示詞、模型或檢索內容變更時，偵測品質、相關性與安全性的退化（regression）。

哪個解決方案能以最少的自訂程式碼滿足這些需求？

<details>
<summary>查看英文原題</summary>

An online travel marketplace's AI engineering team uses an Amazon Bedrock foundation model to generate itinerary summaries from retrieved destination content. The team has a versioned set of prompts and subject matter expert reference answers from the approved release. The summaries can be acceptable even when the wording differs from the reference answers. The team needs to establish a repeatable performance baseline and detect quality, relevance, and safety regressions when prompts, models, or retrieved content change.

Which solution will meet these requirements with the LEAST custom code?

</details>

### 選項
- **A.** 在版本化提示詞資料集上，使用 Amazon Bedrock Model Evaluations 作為發布閘門與排程檢查，並將指標分數與基準線閾值進行比較。 ✅ **[正確答案]**
- **B.** 對每個產生的回應執行精確字串比對（exact string comparisons）作為發布閘門與排程檢查，逐字比對標點符號與用詞是否與參考答案一致。
- **C.** 僅以 token 數量報告作為發布閘門與排程檢查，將輸入與輸出 token 總數與最低成本的已核准版本進行比較。
- **D.** 僅使用 Amazon Bedrock Guardrails 作為發布閘門與排程檢查，將遭封鎖的主題與敏感資料偵測結果與零違規目標進行比較。

### 正確答案與中文解析
**正確答案**：`A`

對於生成式 AI 工作負載而言，有效的基準線通常建立在評估資料集上，而非單一標準輸出字串。團隊可以透過 Amazon Bedrock Model Evaluations 執行已核准的提示詞資料集，針對品質、相關性與安全性等維度評分，並將這些分數作為未來提示詞、模型或檢索內容變更時的基準線。

此方法契合生成式 AI 的特性，因為其輸出具有機率性，往往存在多種同樣正確的表達方式。CI/CD 品質閘門應將評估分數與閾值進行比較，使管線既能偵測有意義的退化，又不會因為無害的同義改寫而判定失敗。發布後亦可定期執行同一套評估套件，以偵測因提示詞、檢索內容、模型行為或使用者情境變化所引起的漂移。

Guardrails 與 token 追蹤同樣具有價值，但解決的是不同層面的問題：Guardrails 在執行期對請求與回應套用安全政策，token 數量則用於成本控管，兩者皆無法提供針對正確性與相關性的完整效能基準線。如需更多資訊，請參閱 Amazon Bedrock evaluations [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html]。

**各選項官方回饋（中文）**：
- **A.** Amazon Bedrock Model Evaluations 可利用提示詞資料集與系統計算或人工評估的指標來評估基礎模型行為。將評估分數與基準線閾值比較，即可在不需要精確字串完全相符的情況下，支援可重複的退化檢查。
- **B.** 精確字串比對對於生成式 AI 而言過於脆弱，因為語意正確的答案可能採用不同的措辭。這種方法會誤判有效的改寫，無法提供可靠的品質、相關性或安全性基準線。
- **C.** Token 數量適合用來估算或控制基礎模型的推論成本，但無法衡量產生的摘要是否仍然正確、相關、安全或符合任務目標。
- **D.** Amazon Bedrock Guardrails 屬於執行期防護機制，用於強制執行安全性與政策控管。Guardrails 無法取代模型評估，因為它不會針對評估資料集衡量整體的正確性、相關性或任務品質。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查生成式 AI 應用的自動化評估基準線與 CI/CD 退化偵測機制。關鍵需求為使用版本化提示詞與 SME 參考答案，在容許不同措辭（非精確字串比對）的前提下，以最少自訂程式碼持續評估品質、相關性與安全性。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon Bedrock Model Evaluations 支援基於版本化提示詞資料集進行受管自動化／人工／LLM-as-a-judge 評估，並與基準閾值比對以攔截品質、相關性與安全性退化，完全符合需求。
  - **B.** 精確字串比對無法處理生成式 AI 的合理同義改寫，會造成大量誤報，且無法衡量語意品質與安全性。
  - **C.** Token 數量報告僅能反映推論成本與長度，與摘要的品質、相關性或安全性無關。
  - **D.** Amazon Bedrock Guardrails 屬於執行期安全護欄（攔截敏感內容與禁止主題），無法評估摘要的任務正確性與相關性基準。

---

## 第 51 題｜複選題（選 2 項）
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某消費性電子製造商的 ML 平台團隊正將兩個在外部訓練完成的模型遷移至 AWS。其中一個是 scikit-learn 表格模型，必須提供低延遲的線上推薦服務，且依賴自訂的 Python 前處理邏輯。另一個是經過客製化的開源基礎模型（FM），其架構與成品格式受 AWS 受管部署支援。團隊可將這兩組模型成品匯出至 Amazon S3，並希望盡量減少基礎設施管理，同時避免重新訓練任何一個模型。

團隊應採取哪兩項行動來滿足這些需求？（選擇兩項）

<details>
<summary>查看英文原題</summary>

A consumer electronics manufacturer's ML platform team is moving two externally trained models into AWS. One model is a scikit-learn tabular model that must serve low-latency online recommendations and depends on custom Python preprocessing. The other model is a customized open-source foundation model with a supported architecture and artifact format for managed AWS deployment. The team can export both sets of model artifacts to Amazon S3. The team wants to minimize infrastructure management and avoid retraining either model.

Which TWO actions should the team take to meet these requirements?

</details>

### 選項
- **A.** 針對 Amazon S3 中客製化 FM 成品啟動 Amazon Bedrock Custom Model Import 作業，並透過 Bedrock 呼叫匯入後的模型。 ✅ **[正確答案]**
- **B.** 將外部模型檔案儲存為 Amazon Bedrock Prompt Management 版本，並將這些提示詞版本部署至 Amazon Bedrock Flow 進行推論。
- **C.** 將客製化 FM 部署在搭配相容容器的 SageMaker AI 多模型端點上，並使用 Amazon Bedrock InvokeModel API 呼叫該端點。
- **D.** 使用 SageMaker AI 內建演算法重新訓練該表格模型，並將新的訓練輸出部署至 SageMaker AI 即時端點。
- **E.** 將表格模型成品儲存至 Amazon S3，使用相容的推論映像檔（inference image），並部署 SageMaker AI 即時端點。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`A, E`

SageMaker AI 託管服務支援外部訓練之傳統 ML 模型的常見部署模式：將模型成品放入 Amazon S3、提供服務容器或相容的推論映像檔、建立 SageMaker 模型與端點組態，並部署用於 HTTPS 推論的端點。當應用程式需要低延遲預測且推論邏輯必須包含自訂前處理時，此模式非常適用。請參閱 SageMaker AI 部署概觀 [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-get-started.html] 與 SageMaker AI 自訂推論容器指南 [https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html]。

針對客製化開源基礎模型，當模型架構與成品受支援時，Amazon Bedrock Custom Model Import 是受管部署的最佳路徑。匯入作業可直接取用 Amazon S3 中的模型成品，完成後即可透過 Bedrock 呼叫該模型，而無需自行管理 SageMaker AI 端點。這與團隊避免重新訓練及降低基礎設施管理的目標完全一致。提示詞版本適用於 GenAI 應用程式資產，而 SageMaker 多模型端點適用於特定的共用託管模式，但兩者皆無法讓外部 FM 成為可透過 Bedrock 呼叫的匯入模型。請參閱 Amazon Bedrock Custom Model Import [https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html] 與 Amazon Bedrock model import jobs [https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model-job.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項正確，因為 Amazon Bedrock Custom Model Import 專為將受支援的客製化開源基礎模型匯入 Amazon Bedrock 而設計。匯入後即可透過 Bedrock API 呼叫模型，無需在 AWS 中重新訓練該基礎模型。
- **B.** 此選項不正確，因為 Prompt Management 儲存的是可重複使用的提示詞範本與版本，而非模型權重或序列化的模型成品。Flow 可編排提示詞與模型互動，但無法將外部模型檔案轉換為可部署的模型。
- **C.** 此選項不正確，因為 Amazon Bedrock 的模型呼叫 API 無法作為 SageMaker AI 端點的代理（proxy）。SageMaker AI 多模型端點雖適合跨多個模型共用基礎設施，但不會讓模型成為可透過 Bedrock 呼叫的匯入模型。
- **D.** 此選項不正確，因為題目要求避免重新訓練外部已訓練好的模型。此外，改用內建演算法也可能無法保留第三方訓練環境中原有的自訂前處理與模型行為。
- **E.** 此選項正確，因為只要將模型成品與推論容器封裝好以供託管，SageMaker AI 即可託管在 SageMaker AI 外部訓練的模型。即時端點適合低延遲線上推論，且自訂前處理邏輯可直接包含在推論映像檔中。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查將「外部已訓練模型」無須重訓遷移至 AWS 的雙軌部署策略：含自訂 Python 前處理的低延遲 scikit-learn 傳統模型，適合以 BYOM（自帶模型／推論映像檔）部署至 SageMaker 即時端點；受支援架構的客製化開源 FM 則適合透過 Amazon Bedrock Custom Model Import 以全受管方式部署。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon Bedrock Custom Model Import 支援將 S3 中受支援架構的客製化開源 FM 匯入 Bedrock 並透過 API 呼叫，免重訓且大幅降低基礎設施管理，因此正確。
  - **B.** Bedrock Prompt Management 與 Flow 用於管理提示詞範本與編排 GenAI 工作流，無法儲存或部署模型權重檔案。
  - **C.** Bedrock InvokeModel API 無法直接呼叫 SageMaker 端點，且自行管理 SageMaker 多模型端點託管 FM 也增加了不必要的維運成本。
  - **D.** 使用 SageMaker 內建演算法重訓表格模型直接違反「避免重新訓練」的限制，也可能破壞既有自訂前處理邏輯。
  - **E.（✅ 正解）** 將外部 scikit-learn 模型成品放上 S3 並搭配含自訂前處理的相容推論映像檔部署為 SageMaker 即時端點，免重訓且滿足低延遲線上推薦需求，因此正確。

---

## 第 52 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某區域外送平台的 AI 可靠性團隊在 Amazon Bedrock 上維運一個負責草擬商家客服回覆的生成式 AI 助理。該應用程式已使用 CloudWatch 生成式 AI 可觀測性（generative AI observability）來監控呼叫次數、延遲、token 使用量與錯誤，並對請求與回應套用 Amazon Bedrock Guardrails。在政策變更後，管理層需要持續的證據，證明隨著真實商家提問不斷變化，回覆的相關性、安全性與偏差並未出現退化。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A regional food delivery platform's AI reliability team operates a GenAI assistant on Amazon Bedrock that drafts merchant support replies. The application already uses CloudWatch generative AI observability for invocation count, latency, token usage, and errors. The application also applies Amazon Bedrock Guardrails to requests and responses. After a policy change, leaders need ongoing evidence that answer relevance, safety, and bias have not degraded as real merchant questions change.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 針對抽樣的正式環境提示詞與保留測試提示詞集，定期執行 Amazon Bedrock Model Evaluations，檢視品質、安全性與偏差指標，並發布趨勢摘要。 ✅ **[正確答案]**
- **B.** 為 Bedrock API 活動啟用 CloudTrail Insights，將異常管理事件路由至 EventBridge，並將這些事件作為模型行為審查訊號。
- **C.** 依賴 CloudWatch GenAI 可觀測性儀表板中的呼叫次數、延遲、token 數、節流與錯誤指標，並將穩定的營運指標視為回覆品質的證明。
- **D.** 擴充 Amazon Bedrock Guardrails 的禁止主題與敏感資訊規則，在執行期封鎖更多回應，並將攔截次數作為品質分數。

### 正確答案與中文解析
**正確答案**：`A`

營運可觀測性與模型行為評估回答的是截然不同的問題。CloudWatch 生成式 AI 可觀測性可以顯示工作負載是否被呼叫、請求耗時多久、使用了多少 token，以及是否發生錯誤或節流。這些訊號對正式環境維運不可或缺，但無法判斷生成的回覆是否準確、相關、安全或公平。

為了取得回覆品質與負責任 AI 行為的持續證據，團隊需要針對具代表性的提示詞定期執行評估。Amazon Bedrock Model Evaluations 可搭配提示詞資料集與多種評估方式（如自動化評估、人工評估或 LLM-as-a-judge），來衡量工作負載的表現與有效性。關於評估能力請參閱 Amazon Bedrock evaluations [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html]，關於 GenAI 營運監控請參閱 CloudWatch generative AI observability [https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/GenAI-observability.html]。

Guardrails 與模型評估應相輔相成，而不應互相替代。Guardrails 負責執行期安全防護，而評估則用來衡量系統在整個資料集以及不同版本或時間區段中的表現。將評估趨勢發布至儀表板，能協助團隊在應用程式營運看似健康時，及早察覺品質、安全性或偏差的漂移。

**各選項官方回饋（中文）**：
- **A.** 此解決方案會依據評估資料與貼近正式環境的提示詞來衡量模型行為，而非僅依賴基礎設施訊號。Amazon Bedrock Model Evaluations 可評估品質與負責任 AI 維度，且彙總結果可在監控儀表板中長期追蹤。
- **B.** CloudTrail 與 CloudTrail Insights 適用於稽核 API 活動及偵測異常管理事件模式。這些事件無法評估生成內容，也無法衡量模型輸出品質、安全性或偏差是否發生漂移。
- **C.** CloudWatch 生成式 AI 可觀測性適合用於監控營運健康狀況、使用量、延遲、錯誤與 token 消耗。穩定的營運指標並無法證明當提示詞與業務情境改變時，產生的回覆仍然相關、安全且無偏差。
- **D.** Guardrails 在執行期對每筆請求與回應強制執行安全性與政策控管。Guardrail 攔截次數雖是有用的營運訊號，但無法取代以代表性資料集對回覆相關性、偏差與整體模型行為進行的系統性評估。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查生成式 AI 生產環境中「營運可觀測性」、「執行期護欄」與「模型行為評估」三者的職責界線。即使 CloudWatch 指標穩定且已套用 Guardrails，仍須透過定期的模型評估來持續驗證回覆相關性、安全性與偏差是否退化。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 定期使用 Amazon Bedrock Model Evaluations 針對抽樣正式提示詞與保留集評量品質、安全性與偏差並追蹤趨勢，能直接提供模型行為未退化的持續證據，為正確答案。
  - **B.** CloudTrail Insights 用於偵測異常的管理層 API 活動，與生成文字的相關性、安全性或偏差評估毫無關聯。
  - **C.** CloudWatch GenAI 可觀測性僅能監控延遲、流量、token 與錯誤等營運健康指標，無法驗證生成內容本身是否正確、相關或無偏差。
  - **D.** Amazon Bedrock Guardrails 負責執行期安全攔截，其攔截次數無法衡量回覆的語意相關性、公平性偏差或整體生成品質。

---

## 第 53 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某博物館文物修復部門正在建置一個 Amazon Bedrock 檢索應用程式，用於查詢儲存在 Amazon S3 中的長篇文字修復紀錄。策展人需要應用程式能依據語意找出相關段落，即使使用者的用詞與原始文件不完全相符。團隊希望採用託管方式，並將自訂資料準備程式碼降至最低。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A museum conservation department is building an Amazon Bedrock retrieval application for restoration notes that are stored as long text files in Amazon S3. Curators need the application to find relevant passages by meaning, even when the user’s wording does not exactly match the source documents. The team wants to use a managed approach and minimize custom data preparation code.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 對每份紀錄執行 Amazon Comprehend 自訂分類，指派文物類別，並透過 Amazon Athena 檢視表查詢類別標籤。
- **B.** 使用文字生成模型設定 Amazon Bedrock 知識庫，摘要每份完整紀錄，並將產生的摘要儲存在 S3 資料湖中。
- **C.** 使用已啟用的嵌入模型（embeddings model）設定 Amazon Bedrock 知識庫，將紀錄文字進行分塊（chunking），並將產生的向量儲存在支援的向量資料庫（vector store）中。 ✅ **[正確答案]**
- **D.** 從原始紀錄文字建立 Amazon OpenSearch 關鍵字索引，將所有文物欄位新增為文字，並依詞頻（term frequency）排序檢索結果。

### 正確答案與中文解析
**正確答案**：`C`

在語意檢索（semantic retrieval）中，核心的資料準備步驟是將原始內容轉換為嵌入向量（embedding vectors）。在 Amazon Bedrock 知識庫（Knowledge Bases）中，文件會經過擷取（ingestion）、分塊（chunking），由嵌入模型轉換為向量，並儲存至支援的向量資料庫中，使系統能依據語意而非完全相符的關鍵字來比對使用者查詢。

分塊之所以重要，是因為長篇文件通常涵蓋多個主題，檢索品質取決於能否找出最相關的段落，而非傳回整份檔案。此外，嵌入模型與負責生成最終回答的基礎模型（foundation model）各自獨立：嵌入模型負責產生數值表示法，而生成模型則利用檢索到的上下文來回答使用者問題。

摘要、文件分類與關鍵字索引雖然都能支援有用的搜尋或整理模式，但都無法取代向量嵌入在語意相似度比對中的角色。更多資訊請參閱 How Amazon Bedrock Knowledge Bases works [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html] 與 Create a knowledge base in Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-create.html]。

**各選項官方回饋（中文）**：
- **A.** 自訂分類會為文件指派預先定義的類別，這對分類工作流程很有用。然而，類別標籤無法在向量空間中保留段落層級的語意，因此此選項不足以支援以語意為基礎的檢索。
- **B.** 文字生成模型雖然能產生摘要，但摘要並不等同於用於語意檢索的向量表示法。將摘要儲存在 Amazon S3 並不會建立檢索工作流程所需的向量索引，無法將查詢語意與文件段落進行比對。
- **C.** 此選項採用託管檢索工作流程，將原始文字的分塊轉換為數值向量以進行語意搜尋。嵌入模型必須處於可用狀態，產生的向量則會儲存在向量資料庫中，供知識庫在檢索階段使用。
- **D.** 關鍵字索引有助於找出完全相符或高度相近的詞彙，但與使用嵌入向量進行語意相似度比對不同。當策展人使用與原始文件不同的用詞時，依詞頻排序可能會遺漏相關段落。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於建置語意檢索（Semantic Search / RAG）的託管資料準備流程。關鍵需求是針對 S3 中的長篇文字檔進行「依語意查詢段落」（非精確關鍵字比對），同時盡量減少自訂程式碼，因此應採用 Amazon Bedrock Knowledge Bases 搭配嵌入模型、文字分塊與向量資料庫。
- **🔍 各選項用途**：
  - **A.** Amazon Comprehend 自訂分類搭配 Athena 用於為文件貼上預定義類別標籤並進行結構化查詢；此方式無法保留段落級語意向量，不適合語意檢索。
  - **B.** 文字生成模型（Text Generation Model）用於產生摘要或回答，而非建立語意搜尋用的向量索引；將摘要存回 S3 無法支援語意相似度檢索。
  - **C.（✅ 正解）** Amazon Bedrock Knowledge Bases 結合嵌入模型、分塊與向量資料庫，是 AWS 託管的語意檢索資料準備與索引方案，完全符合低維運與語意查詢需求。
  - **D.** Amazon OpenSearch 關鍵字索引與詞頻排序屬於傳統詞法搜尋（lexical search），當查詢用詞與原文不同時容易漏找，無法滿足語意搜尋需求。

---

## 第 54 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某臨床轉錄軟體供應商在 Amazon SageMaker AI 即時端點（real-time endpoint）上提供一個基於 Transformer 的實體擷取模型。目前的 CPU 執行個體只能透過大幅水平擴展（scale out）來滿足吞吐量。效能分析顯示，大部分請求時間都耗費在密集張量運算（dense tensor operations）上，且現有容器映像檔已包含可在具備加速器硬體時使用 NVIDIA 函式庫的框架建置版本。該端點必須繼續滿足應用程式目前對互動式請求的 p95 延遲目標，且團隊在此版本發布中必須保留現有的模型成品（model artifact）與容器映像檔。

ML 工程師應採取哪項行動來最佳化效能與成本？

<details>
<summary>查看英文原題</summary>

A clinical transcription software vendor serves a transformer-based entity extraction model on an Amazon SageMaker AI real-time endpoint. The current CPU instances meet throughput only by scaling out heavily. Profiling shows that most request time is spent in dense tensor operations, and the container image already includes the framework build that uses NVIDIA libraries when accelerator hardware is available. The endpoint must continue to meet the application's current p95 latency target for interactive requests. The team must keep the current model artifact and container image for this release.

Which action should the ML engineer take to optimize performance and cost?

</details>

### 選項
- **A.** 將 SageMaker 端點移轉至 AWS Inferentia 執行個體，並保留現有的 NVIDIA 基礎容器映像檔。
- **B.** 將 SageMaker 端點移轉至運算最佳化（compute-optimized）CPU 執行個體，然後持續增加執行個體直到 p95 延遲達標。
- **C.** 將 SageMaker 端點移轉至 AWS Trainium 執行個體，然後依據目前的延遲目標調整批次大小（batch size）。
- **D.** 對 GPU 支援的 SageMaker 即時端點執行個體進行基準測試（benchmark），然後選用能滿足延遲目標的最小規格執行個體。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

在 Amazon SageMaker AI 即時推論中，執行個體系列的選擇應以實測的延遲、吞吐量、資源使用率與單次推論成本為依據。對於以張量運算為主的深度學習模型，若現有容器已具備使用 NVIDIA 加速的能力，最合理的做法就是針對 GPU 支援的端點執行個體進行基準測試，並適當縮減規格（right-sizing）至能滿足服務目標的最小執行個體。

應避免過早或盲目的最佳化：未經量測就直接挑選最大型加速器、更換不同晶片系列，或單純水平擴展 CPU 容量，都可能導致成本上升或增加額外的移轉工作。AWS Trainium 與 AWS Inferentia 在模型與容器相容於所需軟體堆疊（Neuron SDK）時可有效支援推論，但在必須維持既有 NVIDIA 容器不變的版本限制下，兩者皆非隨插即用的替代方案。關於推論選項選擇與成本最佳化的基準測試方式，請參閱 Deploy models for inference [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html] 與 Optimize inference costs [https://docs.aws.amazon.com/sagemaker/latest/dg/inference-cost-optimization.html]。

**各選項官方回饋（中文）**：
- **A.** AWS Inferentia 專為低成本推論而設計，但現有的 NVIDIA 基礎容器映像檔無法直接套用於該加速器系列。此做法忽略了本版本必須保留現有映像檔的限制，且在基準測試前還需要進行相容性修改工作。
- **B.** 運算最佳化 CPU 執行個體適合 CPU 密集型應用程式，但效能分析指出瓶頸在於密集張量運算，這正適合利用現有的加速框架。透過擴展更多 CPU 執行個體雖可能達到延遲目標，但不太可能為此工作負載最佳化單次推論成本。
- **C.** AWS Trainium 雖然可支援推論工作負載，但使用它需要進行 AWS Neuron 與 Trainium 的相容性作業（例如編譯或調整模型與容器）。這與本版本必須保留現有 NVIDIA 容器映像檔與模型成品的限制相衝突。
- **D.** 此行動符合現有容器的環境假設，並以實際的延遲目標測試加速器選項。選擇通過基準測試的最小執行個體規格能有效控制成本，而非預設選用最大的 GPU 執行個體。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 SageMaker AI 即時推論的硬體加速器選型與成本最佳化（Right-sizing）。關鍵線索是模型屬於密集張量運算、現有容器已內建 NVIDIA 函式庫，且嚴格限制「不可更改現有模型成品與容器映像檔」，因此必須選用 NVIDIA GPU 執行個體並透過基準測試找出符合 p95 延遲的最小規格。
- **🔍 各選項用途**：
  - **A.** AWS Inferentia 是 AWS 自研的低成本推論晶片，需搭配 AWS Neuron SDK 重新編譯模型與容器；無法直接使用現有的 NVIDIA 容器映像檔。
  - **B.** 運算最佳化 CPU 執行個體（如 C 系列）適用於一般 CPU 密集型推論；針對 Transformer 的密集張量運算僅靠擴增 CPU 無法有效最佳化單次推論成本。
  - **C.** AWS Trainium 主要用於深度學習訓練（亦可推論），同樣依賴 AWS Neuron 軟體堆疊，違反本題不可更換 NVIDIA 容器與模型成品的限制。
  - **D.（✅ 正解）** 對 GPU 執行個體進行基準測試並選用符合 p95 延遲的最小規格，能直接發揮既有 NVIDIA 容器的硬體加速能力，同時兼顧效能與成本控制。

---

## 第 55 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某再生能源預測團隊在 Amazon SageMaker AI 中訓練一個深度神經網路，用以預測每小時的發電量。該訓練任務使用常見的深度學習框架，團隊正準備建立一套新的疑難排解工作流程。團隊需要在發生收斂問題時，視覺化訓練與驗證曲線，並檢視模型內部狀態，例如梯度（gradients）、啟動值（activations）與權重直方圖（weight histograms）。

團隊應採取哪項行動？

<details>
<summary>查看英文原題</summary>

A renewable energy forecasting team trains a deep neural network in Amazon SageMaker AI to predict hourly power output. The training job uses a common deep learning framework, and the team is creating a new troubleshooting workflow. The team needs to visualize training and validation curves and inspect model internals such as gradients, activations, and weight histograms when convergence problems occur.

Which action should the team take?

</details>

### 選項
- **A.** 在 SageMaker AI 中使用 MLflow，以比較執行指標、參數、成品（artifacts）與模型譜系（model lineage）。
- **B.** 在 SageMaker AI 上使用 TensorBoard，以檢視訓練曲線、梯度、啟動值與權重直方圖。 ✅ **[正確答案]**
- **C.** 使用 Amazon CloudWatch 儀表板檢視 CPU、GPU、記憶體、磁碟使用率與訓練警示。
- **D.** 為新工作流程設定 SageMaker Debugger，以檢視張量、梯度與訓練規則。

### 正確答案與中文解析
**正確答案**：`B`

在排查深度神經網路訓練問題時，正確的思考架構是將「模型內部可視性」、「實驗追蹤」與「基礎設施監控」區分開來。TensorBoard 專為呈現有助於診斷收斂行為的訓練訊號而設計，包括損失曲線（loss curves）、驗證曲線、梯度、啟動值與權重直方圖。

當團隊需要跨多次執行比較實驗、超參數、純量指標、成品與模型譜系時，MLflow 非常有用；而 Amazon CloudWatch 則是監控 CPU、GPU、記憶體、磁碟、錯誤與警示的正確層級。這些工具與 TensorBoard 相輔相成，但都無法取代本情境所需的模型內部視覺化能力。

SageMaker AI 支援常見的機器學習與深度學習框架，讓團隊能將熟悉的框架工具整合至託管訓練工作流程中。更多關於 SageMaker AI 框架支援的資訊，請參閱 Use machine learning frameworks, Python, and R with Amazon SageMaker AI [https://docs.aws.amazon.com/sagemaker/latest/dg/frameworks.html]；關於在內建演算法、框架實作與自訂容器之間做選擇的指引，請參閱 Choose an algorithm [https://docs.aws.amazon.com/sagemaker/latest/dg/algorithms-choose.html]。

**各選項官方回饋（中文）**：
- **A.** MLflow 適合用於實驗追蹤、重現性以及跨執行的參數與指標比較，但並非檢視較底層神經網路內部狀態（如啟動值與權重直方圖）的最佳工具。
- **B.** TensorBoard 最適合在訓練期間檢視深度學習模型的內部狀態。它能視覺化訓練與驗證曲線、梯度分佈、啟動值與權重直方圖，有助於排除收斂異常問題。
- **C.** CloudWatch 適合用於 SageMaker AI 訓練任務的基礎設施與系統層級監控，但不提供檢視梯度、啟動值與權重直方圖所需的深度學習模型內部視覺化功能。
- **D.** SageMaker Debugger 過去曾用於部分訓練除錯情境，但目前已進入維護模式（maintenance mode）。針對全新的工作流程，現行建議優先採用 TensorBoard 檢視模型內部狀態、MLflow 進行實驗追蹤，以及 CloudWatch 監控系統指標。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點在於區分深度學習訓練期間的三種觀測工具：模型內部視覺化（TensorBoard）、實驗追蹤（MLflow）與系統資源監控（CloudWatch），同時考驗對 SageMaker Debugger 已進入維護模式的最新認知。當題目要求為「新工作流程」檢視梯度、啟動值與權重直方圖時，應選擇 TensorBoard on SageMaker AI。
- **🔍 各選項用途**：
  - **A.** SageMaker AI 整合的 MLflow 主要用於實驗追蹤、超參數與純量指標比較及模型譜系管理，不擅長底層神經網路張量、啟動值與權重直方圖的即時視覺化。
  - **B.（✅ 正解）** TensorBoard on SageMaker AI 專為深度學習模型內部診斷設計，可視覺化訓練／驗證曲線、梯度、啟動值與權重直方圖，是排查收斂問題的現行最佳選擇。
  - **C.** Amazon CloudWatch 負責基礎設施與系統層指標（如 CPU、GPU、記憶體使用率與警示），無法深入檢視神經網路內部的梯度與權重分佈。
  - **D.** SageMaker Debugger 雖曾提供張量與梯度除錯功能，但目前已處於維護模式，不建議用於新建的疑難排解工作流程。

---

## 第 56 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某法律援助非營利組織的資料科學團隊正在準備已標註的文字訊息，用於訓練一個排定受理案件優先順序的分類器。外包標註人員會為每則訊息指派緊急程度標籤。抽樣稽核結果顯示，不同標註人員套用了不一致的標準，而且以非標準方言撰寫的訊息，相較於以標準語句描述相同事實的訊息，更常被標註為較低緊急程度。團隊需要在模型訓練前降低標註偏差（labeling bias），同時盡可能保持資料集的代表性。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A legal aid nonprofit's data science team is preparing labeled text messages to train a classifier that prioritizes intake requests. Contract annotators assign urgency labels to each message. A sample audit shows that annotators apply different criteria, and messages written in nonstandard dialect are labeled as lower urgency more often than messages that describe the same facts in standard phrasing. The team needs to reduce labeling bias before model training while keeping the dataset representative when possible.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 從訓練集中捨棄所有有爭議的紀錄，僅保留標註一致的資料，並在較小的篩選後資料集上訓練分類器。
- **B.** 建立更明確且包含具代表性範例的標註指引，為每個項目指派多位審核人員，並在訓練前裁決（adjudicate）標註分歧。 ✅ **[正確答案]**
- **C.** 對已部署的模型套用執行時期內容過濾器（runtime content filters），維持標註資料集不變，並在發布後檢視輸出類別的統計數量。
- **D.** 在切分資料集之前隨機打亂（shuffle）已標註的紀錄，保留現有標籤，並使用新的切分結果重新訓練分類器。

### 正確答案與中文解析
**正確答案**：`B`

當偏差源自標註流程時，緩解措施必須在模型訓練之前進行。模糊的指示、不一致的標註人員以及帶有偏見的標註，會直接教導模型錯誤的輸入文字與目標標籤對應關係。在此情境中，訓練訊號本身已不可靠，因此單靠隨機打亂資料或重新訓練無法解決根本問題。

健全的標註工作流程應包含明確的任務定義、涵蓋預期生產族群的代表性範例、針對困難項目安排多位獨立標註人員，以及整合或裁決標註分歧的機制。目標並非刪除困難案例，而是在保留真實使用者語言涵蓋範圍的前提下，提升標籤的一致性與可信度。AWS 關於 ML 公平性的指引強調在整個 ML 生命週期（包含資料準備與評估）中識別並降低偏差：Fairness and bias in the Machine Learning Lens [https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/fairness-and-bias.html]。

當資料依時間、來源、類別或維度排序時，資料集隨機打亂仍然非常重要，因為依序切分會導致訓練集或驗證集缺乏代表性；然而，打亂的前提是標籤本身是正確的。執行時期控制同樣是負責任 AI（Responsible AI）的重要一環，但它與訓練資料完整性屬於不同層面，無法取代在訓練前修正偏差標註的工作。

**各選項官方回饋（中文）**：
- **A.** 移除所有有爭議的項目可能會丟棄困難、重要或特定方言的範例。這會導致訓練資料對實際生產環境請求的代表性下降，且只是掩蓋偏差而非真正解決問題。
- **B.** 此做法從標籤的源頭解決偏差問題。明確的指引可減少模糊判斷，多位審核人員能揭露不一致的標註，而分歧裁決則能在保留有用範例的同時，修正帶有偏差或互相衝突的標籤。
- **C.** 執行時期的防護機制與輸出監控有助於管理已部署應用程式的行為，但無法修正帶有偏差的訓練標籤。維持資料集不變會讓分類器直接學到既有的標註偏差。
- **D.** 隨機打亂有助於消除切分資料集前的順序效應，但無法修正帶有偏差或不一致的標籤。模型仍會學到稽核所發現的相同偏差模式。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為訓練前資料準備階段的「標註偏差（Labeling Bias）」緩解與資料代表性保留。當稽核發現標註標準不一且對非標準方言產生系統性偏見時，必須從標註流程源頭改善（明確指引、多人標註、分歧裁決），而非直接刪資料、打亂順序或留到推論時期補救。
- **🔍 各選項用途**：
  - **A.** 刪除所有有爭議紀錄雖能提高表面一致性，但會把方言或邊界案例一併移除，嚴重破壞資料集對真實生產流量的代表性。
  - **B.（✅ 正解）** 建立含代表性範例的明確標註指引、多人交叉標註與分歧裁決機制，能從源頭修正偏差並保留方言案例，完全符合題目要求。
  - **C.** 執行時期內容過濾與事後監控屬於部署後的防護措施，無法修正模型從錯誤標籤中學到的底層分類偏差。
  - **D.** 隨機打亂（Shuffling）用於避免資料切分時的順序偏誤，但不會改變既有標籤內容，無法解決標註不一致與方言偏差問題。

---

## 第 57 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某製藥品保團隊使用 Amazon Bedrock Knowledge Bases 來支援一個 RAG 助理，負責檢索儲存在 Amazon S3 中的製造標準作業程序（SOP）。這些程序會在每週的變更控制（change-control）發布期間新增、修訂或淘汰。目前新章節必須等工程師手動重新整理索引後才能被搜尋，且部分檢索結果傳回的段落過於寬泛，不利於助理產生精準回答。團隊需要一個自動化更新流程，使檢索索引與原始文件保持一致，並避免將導致回答相關性下降的更新版本推廣上線。

哪個解決方案能以最少的維運負擔（LEAST operational overhead）滿足這些需求？

<details>
<summary>查看英文原題</summary>

A pharmaceutical quality assurance team uses Amazon Bedrock Knowledge Bases to support a RAG assistant over manufacturing standard operating procedures that are stored in Amazon S3. The procedures are added, revised, and retired during weekly change-control releases. New sections are not searchable until an engineer manually refreshes the index, and some retrieval results return passages that are too broad for the assistant's answers. The team needs an automated update process that keeps retrieval aligned with the source documents and avoids promoting a refresh that degrades answer relevance.

Which solution will meet these requirements with the LEAST operational overhead?

</details>

### 選項
- **A.** 在每次發布時觸發 StartIngestionJob，調整分塊（chunking）設定，並在推廣上線前驗證檢索品質。 ✅ **[正確答案]**
- **B.** 在每次發布時對基礎模型進行微調（fine-tune），移除檢索呼叫，並在部署後驗證回答。
- **C.** 將變更的檔案直接寫入向量資料庫，在 Lambda 中產生嵌入向量，並在上傳後直接推廣索引。
- **D.** 將發布摘要更新至應用程式提示詞（prompt），維持向量索引不變，並在推廣後檢視失敗案例。

### 正確答案與中文解析
**正確答案**：`A`

在 Amazon Bedrock 知識庫中，檢索應用程式在處理請求時並不會直接搜尋原始檔案。原始內容必須經過擷取（ingestion）、解析、分塊、轉換為嵌入向量，並建立索引至設定的向量資料庫後，檢索功能才能找到最新資訊。

`StartIngestionJob` 是在原始文件變更時用來重新整理知識庫的託管機制。針對支援的資料來源，同步流程能自動處理新增、修改與刪除的文件，避免自行維護獨立嵌入與索引管線的維運負擔。請參閱 Sync your data with your Amazon Bedrock knowledge base [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html]。

檢索品質高度取決於文件的索引方式。如果分塊過大或與內容結構不符，助理可能會檢索到語意相關但過於寬泛的段落，難以給出精確答案。Bedrock Knowledge Bases 允許自訂擷取行為（例如分塊策略），詳情請參閱 Customize ingestion for your data source [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-customize-ingestion.html]。

實務上的部署模式是在原始文件變更後自動觸發擷取、使用代表性問題測試檢索品質，並僅在品質達標時才推廣更新後的知識庫。檢索測試與設定選項可參閱 Test and configure knowledge base retrieval [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html]。微調模型、修改提示詞或直接寫入向量資料庫在其他情境下或許有其用途，但都無法以低維運負擔提供相同的託管同步與索引工作流程。

**各選項官方回饋（中文）**：
- **A.** 此選項使用 Amazon Bedrock Knowledge Bases 的託管擷取工作流程，無需自行建置自訂向量索引管線。擷取任務可同步已變更的原始內容，而調整分塊設定與驗證檢索品質則能確保在推廣更新後的知識庫前解決品質問題。
- **B.** 微調並非讓文件檢索索引跟上每週原始資料變更的合適機制。移除檢索呼叫也會破壞 RAG 架構，使應用程式無法再以已索引的標準作業程序作為回答依據。
- **C.** 直接寫入向量資料庫需要自行實作解析、分塊、嵌入、中繼資料與刪除處理等自訂邏輯。此做法會大幅增加維運負擔，並繞過原本用來保持索引內容同步的託管知識庫擷取流程。
- **D.** 修改提示詞並不會更新知識庫用於檢索的向量索引。此外，等到推廣上線後才檢視失敗案例，無法滿足避免推廣會降低回答相關性之更新的要求。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 Amazon Bedrock Knowledge Bases 的自動化資料同步、分塊調校與上線前品質把關。面對每週變動的 S3 SOP 文件、檢索段落過於寬泛以及「最少維運負擔」的要求，應利用託管 API `StartIngestionJob` 觸發同步，調整 chunking 策略，並在推廣前進行檢索品質驗證。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** `StartIngestionJob` 是 Bedrock Knowledge Bases 內建的託管同步 API，搭配分塊設定調整與推廣前檢索驗證，能以最低維運負擔解決同步、段落過寬與品質把關三大問題。
  - **B.** 模型微調（Fine-tuning）用於調整模型風格或領域行為，不適合用來頻繁注入每週變動的知識內容，且移除檢索會失去 RAG 的即時依據優勢。
  - **C.** 透過 AWS Lambda 自行實作解析、分塊、嵌入並直寫向量資料庫，雖具彈性但會繞過託管知識庫同步機制，大幅增加自訂程式碼與維運負擔。
  - **D.** 更新系統提示詞無法更新向量索引，無法涵蓋完整 SOP 細節；且事後才檢視失敗案例違反推廣前先驗證品質的條件。

---

## 第 58 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某市政府稅務機關的 AI 工程團隊在 Amazon Bedrock 上運作一個居民支援聊天機器人。安全性測試顯示，部分使用者會輸入對抗性提示詞（adversarial prompts），要求提供被禁止的稅務指導，並試圖從對話中套出敏感資訊。團隊需要一個託管控制機制，能以最少的自訂程式碼，同時針對使用者輸入與模型輸出強制執行執行時期政策（runtime policy）。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A municipal tax agency's AI engineering team runs a resident support chatbot on Amazon Bedrock. Security testing shows that some users enter adversarial prompts that request disallowed tax guidance and attempt to expose sensitive information from the conversation. The team needs a managed control that enforces runtime policy on both user input and model output with the least custom code.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 使用安全性與偏差指標執行 Amazon Bedrock Model Evaluations，並僅推廣通過門檻的提示詞版本。
- **B.** 對每次模型調用套用 Amazon Bedrock Guardrails，並設定內容過濾器（content filters）、拒絕主題（denied topics）與敏感資訊過濾器（sensitive information filters）。 ✅ **[正確答案]**
- **C.** 啟用 Amazon Bedrock 模型調用日誌（model invocation logging）至 CloudWatch Logs 與 Amazon S3，並在調查期間檢視紀錄。
- **D.** 將角色指示儲存在 Amazon Bedrock Prompt Management 中，並要求應用程式僅使用核准的提示詞版本。

### 正確答案與中文解析
**正確答案**：`B`

當團隊需要為生成式 AI 應用程式提供執行時期（runtime）強制控管時，Amazon Bedrock Guardrails 是最適合的方案。Guardrails 能在應用程式流程中套用安全政策，包括內容過濾器、拒絕主題與敏感資訊過濾器，並同時檢查使用者輸入與模型輸出。這與單純在提示詞中告訴模型該做什麼截然不同，因為提示詞指示可能會被對抗性輸入忽略或繞過。

模型評估、提示詞版本控制與調用日誌仍然是維運模式中很有價值的部分：評估可針對提示詞資料集衡量系統行為是否可接受，Prompt Management 可控管提示詞成品，而調用日誌則支援稽核與事後調查。但上述機制單獨使用時，都無法對每筆即時請求與回應強制實施政策。

在此情境中，核心思維是區分「衡量／監控」與「強制執行」：使用評估與日誌來掌握長期行為，但在應用程式必須於執行時期主動過濾、封鎖或遮罩不安全互動時，則應使用 Guardrails。更多資訊請參閱 Amazon Bedrock Guardrails components [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html]、Prompt injection security [https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-injection.html] 與 Amazon Bedrock model invocation logging [https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html]。

**各選項官方回饋（中文）**：
- **A.** 模型評估適合在發布前或定期測試時衡量模型與應用程式的行為，但無法針對每一筆即時提示詞與回應強制執行政策，因此無法提供所需的執行時期控制。
- **B.** 此選項正確，因為 Amazon Bedrock Guardrails 專為生成式 AI 應用程式強制執行執行時期防護措施而設計。Guardrail 能同時評估提示詞與回應，有助於在每次互動中一致地套用政策控制。
- **C.** 模型調用日誌支援稽核、疑難排解與事後調查，但記錄日誌無法在即時應用程式流程中攔截不安全的提示詞或回應，因此單靠此方式並不足夠。
- **D.** Prompt Management 有助於團隊儲存、共用與控管可重複使用的提示詞版本。提示詞指示雖能引導模型行為，但僅仰賴提示詞並不等同於強制執行執行時期安全政策。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點在於區分 Amazon Bedrock 的「執行時期防護」與「離線評估／事後稽核／提示詞管理」。面對對抗性提示詞與敏感資訊外洩風險，題目要求以最少自訂程式碼在執行時期同時控管輸入與輸出，標準答案就是 Amazon Bedrock Guardrails。
- **🔍 各選項用途**：
  - **A.** Amazon Bedrock Model Evaluations 用於上線前或定期的離線品質與安全評測，無法在即時推論當下攔截或過濾惡意提示詞與輸出。
  - **B.（✅ 正解）** Amazon Bedrock Guardrails 提供託管的執行時期安全護欄，可透過內容過濾、拒絕主題與 PII／敏感資訊過濾同時控管輸入與輸出，完全符合需求。
  - **C.** Model invocation logging 用於將輸入與輸出寫入 CloudWatch Logs 或 S3 供事後稽核與除錯，屬於被動紀錄而非主動即時防禦。
  - **D.** Amazon Bedrock Prompt Management 用於提示詞的建立、版本控制與共用；僅靠系統提示詞約束容易被提示詞注入（prompt injection）繞過，不能取代執行時期護欄。

---

## 第 59 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某商業保險核保團隊使用 Amazon Bedrock Knowledge Bases 建置了一個 RAG 助理，用於回答來自核准文件儲存庫中保單手冊的問題。這些手冊每週都會持續修訂，團隊希望檢索索引能反映新增、修改與移除的文件，而無需重新建置未變更的內容。團隊還需要確保在更新成功完成且通過檢索品質檢查之前，不會推廣更新後的檢索設定。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A commercial insurance underwriting team uses Amazon Bedrock Knowledge Bases for a RAG assistant that answers questions from policy manuals stored in an approved document repository. The manuals are revised throughout the week, and the team wants the retrieval index to reflect added, changed, and removed documents without rebuilding unchanged content. The team also needs to prevent a refreshed retrieval configuration from being promoted until the update has completed successfully and retrieval quality checks have passed.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 設定重新整理工作流程，在原始資料變更後呼叫 StartIngestionJob、等待擷取完成、執行檢索檢查，然後再推廣更新後的知識庫。 ✅ **[正確答案]**
- **B.** 設定提示詞發布流程，在原始資料變更後加入最新的文件位置、部署提示詞版本，並讓模型在執行時期自行讀取檔案。
- **C.** 設定部署工作流程，在原始資料變更後重新建立整個知識庫、在建立開始時即導流，並在發布後檢視檢索結果。
- **D.** 設定文件管線，在任何原始資料變更後為所有檔案重新產生嵌入向量、直接更新向量資料庫，並略過額外的檢索測試。

### 正確答案與中文解析
**正確答案**：`A`

在 RAG 系統中，檢索索引屬於已部署的成品（deployed artifact），必須在原始內容變更時進行更新。Amazon Bedrock Knowledge Bases 支援擷取任務，而 `StartIngestionJob` 正是用來同步支援資料來源的合適機制，能將新增、修改與刪除的文件增量反映至知識庫中。請參閱 Amazon Bedrock 文件 StartIngestionJob [https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_StartIngestionJob.html] 與 Knowledge bases for Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html]。

生產環境的更新週期不應把「送出擷取任務」等同於「更新成功」。工作流程應等待擷取任務執行完成、偵測失敗狀態，並執行符合應用程式需求的檢索品質檢查，確認無誤後才推廣更新後的知識庫或相關應用設定。重建整個知識庫、繞過知識庫擷取機制，或僅靠提示詞指向原始文件，不是會增加成本與維運負擔，就是無法正確更新 RAG 所依賴的檢索層。

**各選項官方回饋（中文）**：
- **A.** 此選項正確，因為 Amazon Bedrock Knowledge Bases 能透過擷取任務（ingestion jobs）同步原始資料變更。安全的重新整理工作流程應等待擷取任務完成並驗證檢索品質，再將更新後的知識庫視為就緒並投入使用。
- **B.** 在提示詞中加入文件位置並不會更新知識庫的檢索索引。除非應用程式整合了適當的檢索或工具呼叫機制，否則基礎模型不會在執行時期自動讀取儲存庫檔案。
- **C.** 當服務本身就能增量處理支援的資料來源變更時，每次變更都重建知識庫毫無必要。在更新完成並通過驗證前就導入流量，可能會導致提供不完整或品質低落的檢索結果。
- **D.** 每次變更都為所有檔案重新產生嵌入向量會增加不必要的成本與維運工作。略過檢索驗證也違反了必須通過品質檢查才可推廣的要求。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 Amazon Bedrock Knowledge Bases 的增量同步（incremental sync）與安全上線流程。需求強調兩點：一是不重建未變更文件就能同步增刪改，二是必須等同步完成並通過檢索品質驗證才推廣，因此應使用 `StartIngestionJob` 並串接完成狀態檢查與品質驗證。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 呼叫 `StartIngestionJob` 可增量同步支援資料來源的新增、修改與刪除，搭配等待完成與檢索品質檢查後再推廣，完全符合安全與效率需求。
  - **B.** 在提示詞中填入文件路徑無法更新向量索引，且基礎模型本身不會自動讀取外部儲存庫檔案。
  - **C.** 每次變更都重建知識庫會重複處理未變更文件，浪費成本與時間；且在完成與驗證前就導流會造成服務品質風險。
  - **D.** 為全部檔案重新計算嵌入並直寫向量資料庫會產生不必要的運算成本與維運負擔，且略過檢索測試直接違反題目要求。

---

## 第 60 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某媒體串流分析團隊在 Amazon SageMaker AI 即時端點上託管一個影片審核模型。請求速率相當穩定，但每筆請求可能包含不同數量的影格（frames）。在負載測試期間，相似的調用速率卻產生了不同的處理時間與不同程度的執行個體飽和度。終端使用者延遲只有在端點已承受持續高負載之後才會上升。團隊需要一個最能反映此工作負載端點容量的自動擴展（autoscaling）指標。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A media streaming analytics team hosts a video moderation model on an Amazon SageMaker AI real-time endpoint. Request rates are fairly steady, but each request can contain a different number of frames. During load tests, similar invocation rates produced different processing times and different levels of instance saturation. End-user latency increased only after the endpoint had already been under sustained load. The team needs an autoscaling metric that best reflects endpoint capacity for this workload.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 設定目標追蹤（target tracking），依據端點的每個執行個體調用次數（invocations per instance）進行擴展。
- **B.** 設定排程擴展（scheduled scaling），在審核工作負載時段內增加固定容量。
- **C.** 設定目標追蹤，依據觀測到的端點模型延遲（model latency）進行擴展。
- **D.** 設定目標追蹤，依據端點的自訂資源使用率指標（custom resource utilization metric）進行擴展。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

在設定 Amazon SageMaker AI 端點自動擴展時，應根據負載測試證據選擇能與容量瓶頸高度相關的指標。每個執行個體調用次數（`SageMakerVariantInvocationsPerInstance`）是即時端點常見的目標追蹤指標，但它最適合每筆請求處理成本相近的情境。如果酬載（payload）大小會大幅改變運算量，相同的調用速率可能代表截然不同的工作負載。

在此工作負載中，有效的訊號不只是請求數量，而是隨著請求複雜度變化所造成的執行個體飽和狀態。使用自訂資源使用率指標（例如 GPU／CPU 或記憶體使用率）能更直接追蹤容量壓力。延遲指標在監控與警示上依然重要，但若拿來當作主要的自動擴展觸發條件則屬於被動反應，因為在擴展生效前，使用者通常就已經感受到變慢了。

SageMaker AI 端點自動擴展底層採用 Application Auto Scaling，可在擴展政策中使用預先定義指標或自訂 CloudWatch 指標。更多資訊請參閱 Automatically scale Amazon SageMaker models [https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling.html] 與 Define a scaling policy [https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-add-code-define.html]。

**各選項官方回饋（中文）**：
- **A.** 當調用次數能可靠代表端點的工作量時，此選項很合適。但在此情境中，由於每筆請求的影格數不同，相似的調用速率會產生差異很大的處理時間。
- **B.** 排程擴展適用於需求遵循可預測時間模式的場景。本情境描述的是每筆請求運算需求不一的變動負載，固定排程調整無法直接回應端點飽和度的變化。
- **C.** 雖然延遲是使用者直接有感的結果且仍應監控，但由於延遲是在承受持續負載後才升高，作為主要擴展訊號會過於滯後，不如能提早反映容量壓力的指標有效。
- **D.** 此選項採用來自負載測試的容量導向訊號，而非假設每次調用都消耗相同的資源。當請求大小會改變單次請求的工作量時，資源使用率指標能更準確地代表端點飽和度。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 SageMaker AI 即時端點自動擴展（Application Auto Scaling）的指標選型。核心情境是「請求速率穩定，但每筆請求的影格數與運算量差異大」，且延遲具滯後性，因此不能用調用次數或延遲作為主擴展指標，而應採用能直接反映執行個體飽和度的自訂資源使用率指標。
- **🔍 各選項用途**：
  - **A.** 依據 `SageMakerVariantInvocationsPerInstance` 擴展適合每筆請求大小與耗時相近的工作負載；本題請求影格數不一，調用次數無法反映真實運算負載。
  - **B.** 排程擴展（Scheduled Scaling）適合具有固定週期高峰（如每日尖峰時段）的流量模式，無法即時應對因單筆請求複雜度變化引起的飽和問題。
  - **C.** 模型延遲（ModelLatency）是重要的監控與告警指標，但在本題中屬於滯後指標（持續過載後才飆升），用來觸發擴展會導致反應太慢。
  - **D.（✅ 正解）** 透過自訂 CloudWatch 資源使用率指標進行目標追蹤，能直接量測執行個體飽和度並在延遲惡化前提前擴展，最適合單次請求運算量不均的工作負載。

---

## 第 61 題｜複選題（選 2 項）
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某海運物流分析團隊正在為兩個 Amazon SageMaker AI 專案制定標準化部署模式。第一個專案有多個低流量模型，這些模型需要不同的推論服務容器（serving containers），且必須透過共用端點獨立調用。另一個專案則必須在每次調用時，先執行前處理容器，再將轉換後的請求傳遞給預測容器。

團隊應選擇哪兩項（TWO）部署策略？

<details>
<summary>查看英文原題</summary>

A maritime logistics analytics team is standardizing deployment patterns for two Amazon SageMaker AI projects. One project has several low-traffic models that require different serving containers and must be invoked independently through a shared endpoint. Another project must run a preprocessing container first and pass the transformed request to a prediction container for every invocation.

Which TWO deployment strategies should the team choose?

</details>

### 選項
- **A.** 將前處理與預測容器部署為同一個端點上的加權生產變體（weighted production variants）。
- **B.** 將需要不同服務容器的獨立模型部署在 SageMaker AI 多模型端點（multi-model endpoint）上。
- **C.** 將需要不同服務容器的獨立模型部署在 SageMaker AI 多容器端點（multi-container endpoint）上。 ✅ **[正確答案]**
- **D.** 將前處理與預測容器部署為 SageMaker AI 推論管線端點（inference pipeline endpoint）。 ✅ **[正確答案]**
- **E.** 使用 Amazon Bedrock Flows 來編排提示詞與 Bedrock 資源之間的請求。

### 正確答案與中文解析
**正確答案**：`C, D`

Amazon SageMaker AI 的各種部署模式取決於請求如何流向模型。多容器端點（Multi-container endpoint）適用於多個容器需要共用端點基礎設施的情境，特別是當各模型需要不同的服務容器或映像檔，並作為獨立目標（direct invocation）進行調用時。多模型端點（Multi-model endpoint）則是另一種最佳化模式，最適合大量模型共用同一個服務容器，而非各自使用獨立的容器堆疊。

推論管線（Inference pipeline）則適用於同一筆請求必須依序通過多個容器的情境，例如先進行特徵前處理再執行模型預測。生產變體（Production variants）解決的是不同問題：用於在 A/B 測試或漸進式發布中將流量分配到不同替代版本，而不會將容器串聯執行。Amazon Bedrock Flows 則與建置生成式 AI 工作流程有關，並非用於取代 SageMaker AI 端點託管自訂模型容器。

關於模型開發與部署的更廣泛工作流程自動化，SageMaker AI 提供多種編排選擇，詳見 SageMaker AI workflow orchestration [https://docs.aws.amazon.com/sagemaker/latest/dg/workflows.html] 與 Amazon SageMaker Pipelines [https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines.html]。Bedrock Flows 的生成式 AI 工作流程組合則詳見 Amazon Bedrock Flows [https://docs.aws.amazon.com/en_en/bedrock/latest/userguide/flows.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項不正確，因為生產變體是用來將端點流量分流至不同的模型版本或變體。加權路由不會針對同一筆請求依序執行多個容器。
- **B.** 此選項不正確，因為多模型端點最適合讓大量模型共用同一個服務容器。這不符合題目所述「需要不同服務容器且獨立調用」的需求。
- **C.** 此選項正確，因為多容器端點可在單一 SageMaker AI 端點上託管多個容器。當多個模型需要不同的服務容器且每個容器需獨立調用時，非常適合採用此模式。
- **D.** 此選項正確，因為推論管線會在端點內依序調用多個容器，完全符合前處理輸出必須作為預測容器輸入的請求流程。
- **E.** 此選項不正確，因為 Amazon Bedrock Flows 用於建置連接提示詞、基礎模型與其他受支援 Bedrock 步驟的生成式 AI 工作流程，並非在 SageMaker AI 端點上託管自訂推論容器的模式。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點在於精準區分 SageMaker AI 的四大託管模式：多容器端點（Multi-container endpoint）、多模型端點（Multi-model endpoint）、推論管線（Inference pipeline）與生產變體（Production variants）。需求一「不同容器、共用端點、獨立調用」對應多容器端點；需求二「先後串聯前處理與預測容器」對應推論管線。
- **🔍 各選項用途**：
  - **A.** 加權生產變體（Production variants）用於 A/B 測試或藍綠／金絲雀流量分流，會把不同請求分送至不同變體，而非讓單一請求依序經過多個容器。
  - **B.** 多模型端點（MME）適合大量模型「共用同一個推論容器」以節省成本；不適合各模型需要不同容器映像檔的需求。
  - **C.（✅ 正解）** 多容器端點（MCE）可在單一端點上託管多個不同容器並支援直接獨立調用，完美對應第一個專案的低流量、多框架共享端點需求。
  - **D.（✅ 正解）** 推論管線（Inference pipeline）將 2 至 15 個容器串聯於單一端點內依序處理每筆請求，完美對應第二個專案「前處理接預測」的串行流程。
  - **E.** Amazon Bedrock Flows 是生成式 AI 工作流程編排服務，用於串接提示詞與 Bedrock 資源，與 SageMaker AI 自訂容器端點託管無關。

---

## 第 62 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某線上學習平台的 MLOps 團隊會將推薦模型版本從 Amazon SageMaker Model Registry 推廣至現有的 SageMaker AI 即時端點。先前的一次部署將所有流量一次導向了有問題的模型，導致必須手動還原。團隊希望下一次發布能逐步轉移流量、在發布期間監控端點健康狀態，並在發布失敗時自動還原至先前的模型。

哪個解決方案能以最少的自訂程式碼（LEAST custom code）滿足這些需求？

<details>
<summary>查看英文原題</summary>

An online learning provider's MLOps team promotes recommendation model versions from Amazon SageMaker Model Registry to an existing SageMaker AI real-time endpoint. A previous deployment sent all traffic to a bad model and required a manual revert. The team needs the next release to shift traffic gradually, monitor endpoint health during the release, and return to the previous model automatically if the release fails.

Which solution will meet these requirements with the LEAST custom code?

</details>

### 選項
- **A.** 將核准的模型套件部署至獨立的 SageMaker AI 端點，並使用應用程式碼將一小部分使用者路由至新端點。
- **B.** 為新模型版本使用 SageMaker AI 非同步推論（asynchronous inference），並處理佇列中的請求直到端點指標恢復正常。
- **C.** 使用 SageMaker AI 部署護欄（deployment guardrails）搭配金絲雀（canary）或線性（linear）流量轉移，以及 CloudWatch 警示來執行自動還原，以部署核准的模型套件。 ✅ **[正確答案]**
- **D.** 變更 SageMaker Model Registry 中的模型套件核准狀態，並設定管線一次替換所有端點設定。

### 正確答案與中文解析
**正確答案**：`C`

Amazon SageMaker AI 部署護欄（deployment guardrails）專為更安全的端點更新而設計，能精細控制流量從現行生產設定轉移至新設定的方式。金絲雀（canary）或線性（linear）發布可限制初期的故障影響範圍，而觀察期（baking period）則能讓端點在轉移更多流量之前，有充分時間發出健康訊號。當發布流程搭配 Amazon CloudWatch 警示時，一旦警示觸發代表部署失敗，SageMaker AI 就會自動還原更新。

SageMaker Model Registry 適合治理模型版本與核准狀態，且核准動作可納入 CI/CD 發布流程中，但核准狀態本身並非部署安全機制。建立第二個端點並搭配自訂路由雖然可行，卻需要團隊自行維護流量切分、健康評估與還原程式碼。非同步推論解決的是另一類問題（不需即時回應的請求佇列化），不符合即時端點更新的需求。更多資訊請參閱 SageMaker AI blue/green deployment guardrails [https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green.html]、SageMaker AI auto-rollback configuration and monitoring [https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-configuration.html] 與 SageMaker Model Registry approval status workflow [https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-approve.html]。

**各選項官方回饋（中文）**：
- **A.** 獨立端點雖然可以實作自訂的金絲雀（canary）模式，但團隊必須在 SageMaker AI 之外自行撰寫流量路由與還原邏輯。相較於託管部署護欄，這會增加自訂程式碼與維運負擔。
- **B.** 非同步推論適用於可排入佇列且不需要立即回應的工作負載，並不提供更新現有即時端點的託管漸進式部署策略，也無法自動還原先前的模型版本。
- **C.** SageMaker AI 部署護欄支援在端點更新時受控地轉移流量。搭配部署設定中的 CloudWatch 警示，當監控的健康條件未達標時，SageMaker AI 能自動還原至先前的端點設定。
- **D.** Model Registry 的核准狀態可用於觸發 CI/CD 自動化，但核准本身不提供漸進式流量轉移。一次性全量替換會擴大故障影響範圍（blast radius），不符合漸進式發布與自動還原的需求。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 SageMaker AI 即時端點的安全更新機制：Deployment Guardrails（藍綠部署護欄）。當需求要求「漸進式轉移流量」、「監控健康狀態」、「失敗自動還原」且「最少自訂程式碼」時，應選用 SageMaker AI 部署護欄搭配金絲雀／線性流量轉移與 CloudWatch Alarms 自動還原。
- **🔍 各選項用途**：
  - **A.** 自行建立第二個端點並用應用程式碼切分流量，需要自己實作路由、監控與自動回滾邏輯，違反最少自訂程式碼的要求。
  - **B.** SageMaker AI 非同步推論用於處理大型酬載與長執行時間的佇列請求，與即時端點的版本漸進式發布及自動還原無關。
  - **C.（✅ 正解）** SageMaker AI 部署護欄內建藍綠部署、金絲雀／線性流量切換與 CloudWatch 警示觸發的自動還原機制，無需自訂路由程式碼即可安全更新端點。
  - **D.** Model Registry 核准狀態只負責版本治理與觸發管線，若搭配一次性全量替換（all-at-once），依然無法漸進式轉移流量與自動回滾。

---

## 第 63 題｜複選題（選 2 項）
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某飯店忠誠計畫的 ML 團隊正在準備 JSONL 對話紀錄，以微調（fine-tune）一個客戶支援基礎模型。每筆紀錄都應該將客戶提示詞（prompt）與核准的客服回覆（completion）配對。資料稽核發現部分紀錄缺少 completion 欄位、部分重複提示詞因退款政策變更而包含不同答案，此外還有少量有效的邊界案例（edge-case）退款範例。團隊需要在訓練前清理資料集，同時保留具代表性的罕見案例。

團隊應採取哪兩項行動？（請選擇兩項。）

<details>
<summary>查看英文原題</summary>

A hotel loyalty program's ML team is preparing JSONL conversation records to fine-tune a customer support foundation model. Each record should pair a customer prompt with the approved agent completion. A data audit finds records with missing completion fields, repeated prompts that contain different answers because refund policies changed, and a small number of valid edge-case refund examples. The team needs to clean the dataset before training while preserving representative rare cases.

Which actions should the team take? (Select TWO.)

</details>

### 選項
- **A.** 檢視預期適用的政策後，移除重複且互相矛盾的提示詞與回覆配對。 ✅ **[正確答案]**
- **B.** 在執行時期仰賴 Amazon Bedrock Guardrails 來修正不一致的訓練範例。
- **C.** 在訓練支援模型前，捨棄所有統計上罕見的退款範例。
- **D.** 套用 KNN 插補法（KNN imputation），為類別型客服回應產生缺少的 completion 文字。
- **E.** 在微調前，驗證每筆 JSONL 紀錄是否具備必要的 prompt 與 completion 欄位。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`A, E`

清理訓練資料需要同時兼顧「結構驗證」與「語意品質檢查」。針對微調紀錄，每筆範例都必須具備訓練格式所需的必要欄位，且每個提示詞都應配對到正確的高品質回覆。缺少回覆、格式錯誤的紀錄、重複項與互相矛盾的標籤都必須在訓練前修正或移除，因為模型會直接從這些範例學習。

離群值或罕見案例的處理同樣需要判斷。罕見的退款情境不一定是錯誤資料；若它反映的是真實生產案例，保留它反而能提升資料集的代表性。常見的反模式（anti-pattern）是只因資料在統計上少見就將所有異常紀錄一概刪除，這會抹除模型真正需要應對的邊界案例。

在 AWS 資料準備工作流程中，SageMaker Data Wrangler 可透過資料品質洞察（data quality insights）與清理轉換（cleaning transforms）將這些檢查落實到自動化流程中，包括缺失值、重複列與離群值相關統計檢查。更多資訊請參閱 SageMaker Data Wrangler data quality and insights [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-data-insights.html] 與 SageMaker Data Wrangler transforms [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html]。

**各選項官方回饋（中文）**：
- **A.** 此行動正確，因為重複提示詞搭配互相衝突的回覆會讓模型學到不一致或過時的行為。先檢視現行預期政策有助於保留正確範例，並移除重複或矛盾的紀錄。
- **B.** 此行動不正確，因為執行時期防護機制無法取代資料集清理。在套用任何執行時期政策之前，不一致或矛盾的訓練範例就已經讓模型學到不良行為了。
- **C.** 此行動不正確，因為罕見範例並不自動等同於壞資料。如果這些邊界退款案例有效且能代表真實生產請求，將其移除反而會降低模型對重要情境的涵蓋能力。
- **D.** 此行動不正確，因為 KNN 插補法主要適用於依據資料列相似度填補數值型缺失值。用此方法產生缺失的自然語言回覆會製造低品質標籤，且無法解決政策衝突問題。
- **E.** 此行動正確，因為訓練資料在使用前必須符合結構有效性。缺少必要欄位的紀錄無法提供完整的提示詞與回覆配對，無法讓模型學到預期的行為。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為基礎模型微調（Fine-tuning）前的 JSONL 資料清理原則：必須同時處理結構完整性（驗證必要欄位）與語意一致性（移除重複與政策衝突的配對），同時避免盲目刪除有效的罕見邊界案例，也不能用數值插補法或執行時期護欄來掩蓋訓練資料缺陷。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 依據現行政策移除重複且矛盾的 prompt-completion 配對，能消除因舊政策造成的標籤衝突，避免模型輸出過時或不一致的退款資訊。
  - **B.** Amazon Bedrock Guardrails 是推論階段的執行時期安全護欄，無法修正模型在微調階段從矛盾資料學到的錯誤知識。
  - **C.** 盲目刪除統計上罕見的資料會把有效的邊界退款情境一併丟棄，違反題目「保留具代表性罕見案例」的要求。
  - **D.** KNN 插補法主要用於填補表格型數值（或簡單類別）缺失值，不適用於生成自然語言的微調 completion 文字。
  - **E.（✅ 正解）** 在微調前驗證 JSONL 紀錄的結構與必要欄位（prompt 與 completion），能確保訓練資料格式正確並過濾掉缺失 completion 的無效紀錄。

---

## 第 64 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某博物館數位化團隊使用 Amazon Bedrock 為掃描的展品紀錄產生摘要。團隊希望建立一個維運儀表板（operations dashboard），協助工程師在每次提示詞發布後，比較請求量、回應延遲、執行時期錯誤與權杖（token）使用量。團隊不需要建立新的離線品質評估工作流程。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A museum digitization team uses Amazon Bedrock to generate summaries for scanned exhibit records. The team wants an operations dashboard that helps engineers compare request volume, response latency, runtime errors, and token usage after each prompt release. The team does not need a new offline quality evaluation workflow.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 建立一個包含提示詞資料集的 Amazon Bedrock Model Evaluations 任務，用於追蹤調用次數、延遲、錯誤與權杖數量。
- **B.** 從 Amazon Bedrock API 事件建立 CloudTrail Lake 儀表板，以追蹤調用次數、延遲、錯誤與權杖數量。
- **C.** 建立一個包含 Amazon Bedrock 執行時期指標的 Amazon CloudWatch 儀表板，用於追蹤調用次數、延遲、錯誤與權杖數量。 ✅ **[正確答案]**
- **D.** 為該 Bedrock 應用程式的調用次數、延遲、錯誤與權杖數量建立 SageMaker AI Model Dashboard 檢視。

### 正確答案與中文解析
**正確答案**：`C`

針對 Amazon Bedrock 應用程式，執行時期的維運效能監控應從 CloudWatch 執行時期指標著手。CloudWatch 儀表板專為將服務指標整合至自訂視圖而設計，讓工程師在提示詞或應用程式發布後，能同時觀察請求量、延遲、錯誤與權杖使用量。在生成式 AI 中，權杖（token）維度尤其關鍵，因為輸入提示詞、檢索上下文、對話歷史與生成輸出都會直接影響成本與效能。

CloudTrail 在此需求下並非正確的主要工具，因為它記錄的是供稽核使用的 API 呼叫事件，而非持續性的服務效能趨勢。Amazon Bedrock Model Evaluations 適合針對提示詞資料集比較品質、安全性、穩健性或其他評估結果，屬於離線或受控評估活動，而非即時維運儀表板。SageMaker AI Model Dashboard 則用於 SageMaker 託管模型與相關監控檢視，無法取代針對 Bedrock 推論的 CloudWatch 執行時期儀表板。

在實務上，團隊通常會以 CloudWatch 掌握即時維運狀況，並在診斷效能退化時結合評估結果、成本分析與應用程式日誌。核心心法是「評估衡量行為品質，執行時期監控觀測生產維運」。更多資訊請參閱 CloudWatch dashboards overview [https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Dashboards.html] 與 Amazon Bedrock runtime metrics in CloudWatch [https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項不正確，因為 Bedrock Model Evaluations 用於依據資料集與指標評估模型和應用程式的行為。它有助於評估品質與安全性，但並非用來呈現執行時期效能指標的維運儀表板機制。
- **B.** 此選項不正確，因為 CloudTrail 主要用於記錄 API 活動以供稽核與調查。CloudTrail 事件並非建立即時效能儀表板（包含延遲趨勢與權杖消耗指標）的正確遙測來源。
- **C.** 此選項正確，因為 Amazon Bedrock 會將執行時期指標發布至 CloudWatch，涵蓋請求量、延遲、錯誤與權杖消耗等監控項目。CloudWatch 儀表板能將這些指標整合為維運視圖，供工程師在部署或提示詞變更後即時比對。
- **D.** 此選項不正確，因為 SageMaker AI Model Dashboard 是以 SageMaker 模型、端點與相關監控檢視為核心。本情境的工作負載執行於 Amazon Bedrock 上，因此儀表板應採用 Bedrock 執行時期指標，而非 SageMaker 模型檢視。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 Amazon Bedrock 生產環境的執行時期維運監控工具選型。題目明確要求監控「請求量、回應延遲、錯誤與 Token 使用量」且不需離線品質評估，Amazon Bedrock 原生會將這些 runtime metrics 發布至 Amazon CloudWatch，因此應建立 CloudWatch 儀表板。
- **🔍 各選項用途**：
  - **A.** Amazon Bedrock Model Evaluations 用於針對資料集進行離線品質、安全性或偏差評測，不符合「即時維運儀表板」且「不需離線評估」的需求。
  - **B.** AWS CloudTrail Lake 用於查詢與稽核 AWS API 呼叫紀錄（誰在何時呼叫了什麼），不提供即時延遲趨勢與 Token 消耗等效能指標。
  - **C.（✅ 正解）** Amazon CloudWatch 儀表板可直接視覺化 Bedrock 原生發布的 Invocations、InvocationLatency、錯誤計數與 Input/OutputTokenCount 等執行時期指標，完全符合需求。
  - **D.** SageMaker AI Model Dashboard 用於集中監控 SageMaker 託管的模型與端點（如 Model Monitor），不適用於 Amazon Bedrock 的推論監控。

---

## 第 65 題｜複選題（選 2 項）
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某野生動物保育實驗室的 AI 團隊正在為兩個 Amazon Bedrock 工作負載準備資料。第一個工作負載使用 Titan Multimodal Embeddings G1，從搭配簡短圖說（captions）的自動相機影像產生嵌入向量。第二個工作負載則是從野外手冊建置 Bedrock 知識庫，且檢索時必須能夠依據物種（species）與地區（region）進行篩選，而不能將這些管理欄位當作一般手冊內文一起嵌入。

團隊應採取哪兩項（TWO）資料準備行動？

<details>
<summary>查看英文原題</summary>

A wildlife conservation lab's AI team is preparing data for two Amazon Bedrock workloads. One workload creates embeddings from camera-trap images paired with short captions by using Titan Multimodal Embeddings G1. The other workload builds a Bedrock knowledge base from field manuals, and retrieval must be able to filter by species and region without embedding those administrative fields as ordinary manual text.

Which TWO preparation actions should the team take?

</details>

### 選項
- **A.** 撰寫 metadata.json 檔案，將 species 與 region 標記為 Bedrock 知識庫的中繼資料（metadata）欄位。 ✅ **[正確答案]**
- **B.** 將 species 與 region 字串附加到每個手冊段落中，讓知識庫將其作為內文分塊並嵌入。
- **C.** 建立結構化 JSON 請求，包含圖說文字與經過 base64 編碼的影像資料，以供多模態嵌入模型使用。 ✅ **[正確答案]**
- **D.** 將野外手冊轉換為 Parquet 檔案，並使用 Athena 分區（partitions）作為語意檢索的向量索引。
- **E.** 將每筆圖說與影像儲存在 ORC 資料表中，並直接將資料表位置提交給多模態嵌入模型進行擷取。

### 正確答案與中文解析
**正確答案**：`A, C`

資料格式的選擇應取決於取用端（consumer）與存取模式。多模態嵌入模型的請求屬於應用程式酬載（application payload）資料，因此影像必須編碼成模型可處理的請求結構，而非寫成欄式分析檔案。針對 Titan Multimodal Embeddings G1，資料準備步驟應產生結構化 JSON，內含文字輸入與影像輸入的 base64 編碼表示法。

在檢索增強生成（RAG）中，目標則有所不同。Bedrock 知識庫會將內容分塊、建立嵌入向量，並使用向量資料庫進行語意檢索，同時保留中繼資料以供篩選或排序。將 species 與 region 等欄位放在 `metadata.json` 中，可讓檢索流程運用這些數值進行過濾，而不會汙染代表手冊內容的自然語言分塊。Parquet 與 ORC 等欄式格式非常適合分析型掃描，但無法取代模型專屬的請求酬載或 RAG 所需的向量索引。關於 Bedrock 知識庫擷取的相關概念，請參閱 Amazon Bedrock Knowledge Bases data-source prerequisites [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-ds.html]。

**各選項官方回饋（中文）**：
- **A.** Bedrock Knowledge Bases 能將檢索用的中繼資料與要進行嵌入的文字分塊分開處理。透過 metadata.json 檔案，管線可識別 species 與 region 等欄位以供篩選或排序，而不會將這些管理數值當作主要文件內容來嵌入。
- **B.** 將篩選欄位塞入每個段落會讓這些數值成為嵌入文字的一部分，可能為檢索帶來雜訊，而且也無法提供乾淨的中繼資料欄位來精準篩選物種或地區。
- **C.** Titan Multimodal Embeddings G1 要求應用程式酬載以結構化 JSON 承載文字與影像輸入，並將影像位元組以 base64 編碼。以此方式準備請求能保留配對的圖說與影像訊號，而非勉強將二進位影像塞進分析資料表格式。
- **D.** Parquet 與 Athena 分區適合用於分析查詢的資料剪枝（query pruning），而非作為向量索引。Bedrock 知識庫需要將文件內容處理成嵌入向量並儲存在向量資料庫中，才能進行語意檢索。
- **E.** ORC 是實用的欄式分析格式（columnar analytics format），但多模態嵌入請求並非 ORC 資料表掃描。影像必須在模型請求酬載中表示，而非提供分析資料表的位置。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點在於針對不同 Amazon Bedrock 工作負載選擇正確的資料準備格式：呼叫 Titan Multimodal Embeddings G1 需以結構化 JSON 傳遞文字與 base64 編碼影像；而 Bedrock Knowledge Bases 進行結構化篩選時，需透過獨立的 `metadata.json` 檔案提供中繼資料，避免汙染嵌入內文。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Bedrock Knowledge Bases 支援以伴隨檔案 `metadata.json` 定義自訂中繼資料欄位，讓檢索能依 species 與 region 精準篩選且不將其混入文字分塊嵌入。
  - **B.** 將管理欄位直接附加進每個段落會汙染語意向量、引入檢索雜訊，且直接違反題目不可將欄位當作一般內文嵌入的限制。
  - **C.（✅ 正解）** Titan Multimodal Embeddings G1 的標準推論輸入格式為結構化 JSON（包含 `inputText` 與 base64 編碼的 `inputImage`），完全符合多模態嵌入工作負載需求。
  - **D.** Parquet 與 Amazon Athena 分區用於 SQL 結構化資料分析與查詢加速，無法作為語意搜尋的向量索引。
  - **E.** ORC 為欄式大數據分析格式，Titan Multimodal Embeddings G1 並不支援直接提交 ORC 資料表位置作為輸入。

---
