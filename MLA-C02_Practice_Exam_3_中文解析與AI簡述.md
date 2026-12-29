# AWS Certified Machine Learning Engineer Associate (MLA-C02) — Practice Exam 3 中文解析與 AI 簡述

> 本文件收錄 **Practice Exam 3 (65 題)** 之完整繁體中文翻譯、正確答案、官方解析翻譯，以及每題專屬的 **AI 簡述（題目重點與各選項用途）**。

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
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家零售銀行的 ML 平台團隊使用 Amazon Bedrock 來摘要客戶支援逐字稿。該團隊在每次發布前都已經會執行 Amazon Bedrock Model Evaluations 來評估安全性與偏見。合規部門現在要求正式環境應用程式在每筆請求與回應上套用原則控制，包含過濾有害內容及保護敏感客戶資料。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A retail bank's ML platform team uses Amazon Bedrock to summarize customer support transcripts. The team already runs Amazon Bedrock Model Evaluations before each release to assess safety and bias. Compliance now requires the production application to apply policy controls on every request and response, including filtering harmful content and protecting sensitive customer data.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 在正式環境推論流程中設定具備內容過濾器與敏感資訊保護功能的 Amazon Bedrock Guardrails。 ✅ **[正確答案]**
- **B.** 在部署後執行 Amazon Bedrock Model Evaluations，並將評估分數發布至 Amazon CloudWatch 儀表板。
- **C.** 將摘要提示儲存在 Amazon Bedrock Prompt Management 中，並要求在發布前進行版本核准。
- **D.** 使用 Amazon Macie 掃描 Amazon S3 中的逐字稿檔案，並移除包含敏感客戶資料的紀錄。

### 正確答案與中文解析
**正確答案**：`A`

Amazon Bedrock Guardrails 專為執行階段原則強制執行（runtime policy enforcement）而設計。即使團隊在發布前已評估模型，正式環境的流量仍可能因使用者行為、提示、檢索到的上下文與模型輸出隨時間變化而產生偏移。Guardrails 會在應用程式流程中套用於提示與回應，因此當需求是針對每筆請求強制執行安全性與敏感資料處理時，它是最合適的控制措施。

Amazon Bedrock Model Evaluations 與 Guardrails 解決的是相關但不同的問題。Evaluations 透過自動化指標、人工審查或 LLM-as-a-judge 方法來衡量行為，讓團隊在變更前後比較品質、安全性與偏見；Guardrails 則強制執行執行階段防護措施，例如內容過濾器與敏感資訊控制。更多資訊請參閱 Overview of Amazon Bedrock Guardrails safeguards [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html] 與 Sensitive information filters [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html]。

Amazon Macie 可協助探索 S3 中的敏感資料，對資料治理與靜態資料審查很有價值。Prompt Management 則適合用於版本控制與共享可重複使用的提示。兩項服務都無法取代推論應用程式在即時生成期間過濾有害內容與保護敏感客戶資料所需的執行階段防護措施。

**各選項官方回饋（中文）**：
- **A.** Amazon Bedrock Guardrails 會在執行階段對提示（prompt）與模型回應套用防護措施。內容過濾器與敏感資訊保護有助於在正式環境使用期間強制執行安全性與資料保護原則，而非僅限於發布前測試。
- **B.** 模型評估適合用來衡量模型與應用程式在品質、安全性與偏見標準上的表現。然而，評估並不會在每筆正式環境請求或回應上強制執行原則控制。
- **C.** Prompt Management 協助團隊跨應用程式儲存、版本控制與重複使用提示。對提示進行版本控制能改善變更管理，但無法單獨強制執行執行階段的安全性過濾器或敏感資料保護。
- **D.** Amazon Macie 可探索儲存在 Amazon S3 中的敏感資料。然而，掃描已儲存的逐字稿檔案無法為 Amazon Bedrock 應用程式提供執行階段的過濾或回應層級防護措施。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於區分「發布前／離線評估」與「執行階段即時防護（runtime safeguards）」。情境關鍵需求是在正式環境的「每筆請求與回應」上即時過濾有害內容與保護敏感客戶資料，因此必須選擇能攔截並套用原則於推論流程的 Amazon Bedrock Guardrails。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon Bedrock Guardrails 用於在推論執行階段對輸入提示與輸出回應套用內容過濾、敏感資訊遮蔽（PII）等原則，完全符合每筆正式環境請求與回應的即時合規防護需求。
  - **B.** Amazon Bedrock Model Evaluations 用於評估模型的品質、安全性與偏見分數，屬於監測與評量工具，無法在執行階段即時攔截或過濾單筆請求與回應。
  - **C.** Amazon Bedrock Prompt Management 用於集中儲存、版本管理與重複使用提示範本，有助於變更控管，但不具備即時內容過濾或敏感資料保護能力。
  - **D.** Amazon Macie 用於掃描並探索儲存在 Amazon S3 中的靜態敏感資料，無法對 Amazon Bedrock 推論時的即時請求與模型回應提供防護。

---

## 第 2 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家再生能源開發商的合規團隊使用 Amazon Bedrock Knowledge Bases 建立 RAG 助理，根據儲存在 Amazon S3 中的營運許可證回答問題。許可證文件每週都會新增、修訂及撤銷數次。在文件更新後，助理有時仍會檢索到過時的許可證條文。ML 工程師需要一個自動化流程，確保檢索內容維持最新狀態，並在更新後的結果品質不佳時阻擋升級發布（promotion）。

ML 工程師應採取哪項行動？

<details>
<summary>查看英文原題</summary>

A renewable energy developer's compliance team uses Amazon Bedrock Knowledge Bases for a RAG assistant that answers questions from operating permits stored in Amazon S3. Permit documents are added, revised, and withdrawn several times each week. The assistant sometimes retrieves outdated permit language after a document update. The ML engineer needs an automated process that keeps retrieval current and blocks promotion when the refreshed results are poor.

Which action should the ML engineer take?

</details>

### 選項
- **A.** 在來源變更後呼叫 StartIngestionJob，等待擷取工作完成，並在升級發布前執行檢索測試。 ✅ **[正確答案]**
- **B.** 排程於每晚重新建立知識庫，等待新資源可用後立即升級發布。
- **C.** 提高每次查詢的檢索上下文數量，將文件部署至 S3，並略過更新後的檢索測試。
- **D.** 將變更的文件文字附加到提示範本中，保留目前的索引，並在每週維護期間移除該文字。

### 正確答案與中文解析
**正確答案**：`A`

在 RAG 應用程式中，知識庫只有在檢索索引反映最新來源語料庫時才具實用性。當文件變更時，自動化工作流程應啟動擷取工作（ingestion job）、等待工作完成，接著驗證代表性查詢是否能檢索出預期的區塊（chunks），然後才將更新後的知識庫升級發布。這種模式將檢索品質視為部署閘道（deployment gate），類似於模型或提示變更在發布前必須通過評估的做法。

單純將更新文字放入提示中，會將檢索問題轉化為 token 成本與治理問題，且索引仍維持過時狀態。重新建立整個知識庫在某些環境下或許可行，但會增加不必要的維運負擔，且依然需要品質檢查。增加檢索區塊數量反而可能讓過時或不相關的內容更容易進入提示，進而提高成本並干擾基礎模型。如需深入了解 Amazon Bedrock Knowledge Bases 的檢索運作方式與測試檢索區塊的方法，請參閱 Knowledge base retrieval [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html] 與 Query a knowledge base and retrieve data [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html]。

**各選項官方回饋（中文）**：
- **A.** 這是正確的，因為 Amazon Bedrock Knowledge Bases 必須將來源文件變更同步至檢索索引。等待擷取完成並驗證檢索品質，可降低將包含過時或低品質結果的知識庫升級發布的風險。
- **B.** 重新建立整個知識庫在維運上比同步變更的來源文件更耗費成本。僅因為資源已可用就直接升級發布，也無法驗證檢索是否能回傳相關的許可證段落。
- **C.** 增加檢索上下文數量並不會促使知識庫索引處理新增、修改或刪除的文件。略過檢索驗證也違反了在更新結果不佳時阻擋升級發布的需求。
- **D.** 將文件文字直接加入提示範本在此需求下屬於反模式（anti-pattern），因為它繞過了檢索索引並增加 token 使用量。在同步完成之前，目前的索引仍會包含過時的檢索結果。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 Amazon Bedrock Knowledge Bases 的索引同步與 RAG 部署品質閘道（deployment gate）。情境要求文件頻繁異動後必須自動保持索引最新，且在檢索品質不佳時阻擋升級發布，因此必須透過 `StartIngestionJob` 同步索引並在完成後執行檢索測試。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** `StartIngestionJob` API 用於將 S3 來源文件的新增、修改與刪除同步至 Knowledge Bases 向量索引，搭配完成等待與檢索測試可同時達成即時更新與品質把關。
  - **B.** 每日重建整個 Knowledge Base 資源維運成本過高，且未做任何檢索品質驗證就立即發布，無法在結果不佳時阻擋升級。
  - **C.** 調高檢索上下文數量（top-K）僅改變查詢時取回的區塊數，不會觸發索引同步，且略過測試無法滿足阻擋不良結果的要求。
  - **D.** 將變動文字硬塞進提示範本會暴增 token 成本、容易超過上下文上限，且未同步底層向量索引，屬於 RAG 反模式。

---

## 第 3 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家航太零件經銷商的 AI 維運團隊在 Amazon Bedrock AgentCore 上執行客戶支援工作流程。該代理（agent）使用一個 AgentCore Gateway 工具來呼叫供應商庫存 API。在供應商發生異常事件期間，該工具會持續逾時數分鐘。目前的工作流程會不斷重複呼叫同一個工具，導致延遲增加並產生大量失敗的對話回合。團隊需要一個自動化回應機制，以限制對故障相依服務的重複呼叫，並在無法查詢庫存時讓對話仍具實用性。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

An aerospace parts distributor's AI operations team runs a customer support workflow on Amazon Bedrock AgentCore. The agent uses an AgentCore Gateway tool that calls a vendor inventory API. During vendor incidents, the tool returns timeouts for several minutes. The current workflow keeps invoking the same tool, which increases latency and produces many failed turns. The team wants an automated response that limits repeated calls to the failing dependency and keeps the conversation useful when inventory lookup is unavailable.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 調高代理模型的 temperature，並在錯誤率警示顯示失敗時，仰賴重新規劃（replanning）來避開不健康的工具路徑。
- **B.** 在編排層或工具包裝程式（tool wrapper）中實作斷路器（circuit-breaker）邏輯，並在警示顯示失敗時使用快取或備援（fallback）回應。 ✅ **[正確答案]**
- **C.** 將所有代理回應改為非串流模式，並在錯誤率警示顯示失敗時重試相同的庫存工具。
- **D.** 在錯誤率警示顯示失敗時，使用 CloudTrail 管理事件日誌重播已擷取的工具操作，並還原外部 API 上下文。

### 正確答案與中文解析
**正確答案**：`B`

代理工具屬於外部相依服務，因此正式環境的代理工作流程需要具備韌性分散式系統般的控制機制。斷路器（circuit breaker）是一種應用程式或編排邏輯，在失敗模式明確後會停止或短路對故障相依服務的呼叫，避免工作流程反覆等待逾時。在 AgentCore 工作流程中，此邏輯可實作於編排路徑或工具包裝程式中，再搭配快取查詢、後續追蹤任務或結構化備援回應，使代理能明確說明限制並繼續對話。

監控依然不可或缺，因為自動化需要觸發訊號。Amazon Bedrock AgentCore 可觀測性與 CloudWatch 整合，讓團隊可檢視追蹤（traces）、日誌、延遲、錯誤率與工具行為，詳見 Overview of Amazon Bedrock AgentCore Observability [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html] 與 Built-in tool observability metrics for AgentCore tools [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-tool-metrics.html]。CloudTrail 回答的是「誰或什麼發起了 API 呼叫」的稽核問題，而 CloudWatch 與追蹤則回答「代理步驟或工具在正式環境中是否失敗」的維運問題。

關鍵的權衡在於優雅降級（graceful degradation）。簡單的重試迴圈適合暫時性錯誤，但對已經不健康的相依服務反覆重試只會浪費時間並加劇中斷。斷路器邏輯與備援機制能在異常期間賦予代理可控且可觀測的行為，而非將復原交給模型不具確定性的規劃選擇。

**各選項官方回饋（中文）**：
- **A.** 提高 temperature 會使模型輸出更具變化性，但無法針對不健康的工具相依性提供可靠的控制機制。代理仍可能選擇相同的失敗路徑，且團隊無法以確定性的方式保護延遲或減少重複呼叫。
- **B.** 這個選項正確，因為在編排層或工具包裝程式中實作斷路器邏輯，可在可觀測性訊號顯示工具持續失敗後停止重複呼叫。回傳快取的庫存資訊或明確的備援回應，能讓代理優雅降級（degrade gracefully），避免持續等待極可能逾時的供應商 API。
- **C.** 使用非串流回應有助於解決串流回應被截斷的模式，但無法解決供應商 API 重複逾時的問題。在沒有斷路器或備援的情況下重試同一個不健康的相依服務，反而會增加延遲並使異常惡化。
- **D.** CloudTrail 適合用於稽核 API 活動，但並非用來監控工具延遲與執行階段錯誤率的主要機制。在失敗後重播已擷取的操作也可能重複執行外部動作，且無法在服務中斷期間讓當前的使用者對話維持實用性。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 AI Agent 外部工具相依性的韌性設計（resilience）與優雅降級（graceful degradation）。當 AgentCore 呼叫的外部 API 持續逾時，關鍵需求是阻止重複呼叫以降低延遲，同時讓對話維持有用，最佳解是在編排層或工具包裝程式加入斷路器與快取／備援回應。
- **🔍 各選項用途**：
  - **A.** 調高模型 temperature 只會增加生成的隨機性，屬於非確定性行為，無法可靠地阻斷對故障 API 的呼叫。
  - **B.（✅ 正解）** 斷路器（circuit-breaker）模式用於在相依服務持續失敗時快速失敗並停止呼叫，搭配快取或備援回應即可保護延遲並維持對話品質，完全符合需求。
  - **C.** 切換非串流模式並持續重試只會針對已故障的 API 造成更多等待與資源耗損，無法解決重複逾時或維持對話體驗。
  - **D.** AWS CloudTrail 用於帳號層級的 API 稽核紀錄，並非即時效能監控或故障復原工具，重播操作也不適合用於外部 API 故障期間的對話處理。

---

## 第 4 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家製藥安全團隊的 ML 工程師使用 Amazon Bedrock 基礎模型，為審查員摘要不良事件文獻。平時使用量很低，但每當審查資料包發布時會出現無法預測的流量突增。審查員需要互動式回應，且該團隊獲准使用所選模型支援的任何 AWS 區域（Region）。團隊希望在突增期間減少節流（throttling），同時避免為閒置期間支付固定每小時容量費用。

哪個解決方案能以最具成本效益的方式滿足這些需求？

<details>
<summary>查看英文原題</summary>

A pharmaceutical safety group's ML engineering team uses an Amazon Bedrock foundation model to summarize adverse-event literature for reviewers. Usage is usually light, but unpredictable bursts occur when review packets are released. Reviewers need interactive responses, and the group is allowed to use any AWS Region where the selected model is supported. The team wants to reduce throttling during bursts without paying fixed hourly capacity for idle periods.

Which solution will meet these requirements MOST cost-effectively?

</details>

### 選項
- **A.** 設定依尖峰審查突增量調整規模的 Amazon Bedrock Provisioned Throughput 模型單位。
- **B.** 設定 SageMaker AI 非同步端點，並在處理完成後回傳每份摘要。
- **C.** 將審查員的提示送至 Amazon SQS 佇列，並在批次工作完成後取回摘要。
- **D.** 設定 Amazon Bedrock inference profile，將隨需（on-demand）請求路由至多個支援的區域。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

針對間歇性的 Amazon Bedrock 流量，關鍵的權衡在於隨需容量（on-demand）與佈建容量（provisioned capacity）。當流量足夠可預測、值得保留模型單位時，Provisioned Throughput 很合適；但當存在長時間閒置期時，固定每小時容量費用就會造成浪費。

Amazon Bedrock inference profile 可將隨需推論請求路由至多個支援的 AWS 區域，有助於吸收突發流量需求，而無需團隊佈建專屬模型單位。此設計的前提是應用程式獲准使用支援的目的地區域，而本題情境已明確允許這點。有關 Bedrock 路由模型請參閱 Amazon Bedrock cross-Region inference [https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html]。

非同步與批次模式對於不需要即時回應的工作負載而言具成本優勢，但它們會透過排隊改變使用者體驗。互動式摘要的需求使這些方法不適用，即使它們能減輕基礎架構壓力。作為對照，Amazon Bedrock Provisioned Throughput [https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html] 說明了更適合持續穩定吞吐量需求、而非不可預測突增流量的固定容量模式。

**各選項官方回饋（中文）**：
- **A.** Provisioned Throughput 可為較高且穩定的吞吐量需求提供保留的模型容量。然而，此選項會針對尖峰突增引入固定每小時容量費用，與避免為閒置期間付費的需求衝突。
- **B.** SageMaker AI 非同步推論適用於可接受近即時延遲且請求可排隊的情境。由於審查員需要互動式回應，將請求路徑改為非同步處理無法滿足延遲需求。
- **C.** 基於佇列的批次處理可減輕推論系統的壓力，且對離線工作負載具成本效益。但此選項會將回應延後至後續批次工作完成，無法支援互動式審查工作流程。
- **D.** 此選項將工作負載維持在 Amazon Bedrock 隨需推論模式，同時將支援的請求分散至多個 AWS 區域。當組織獲准使用支援的目的地區域，且不想支付固定每小時容量費用時，這種方式非常適合應對無法預測的流量突增。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 Amazon Bedrock 的容量規劃與成本最佳化（Cross-Region Inference）。關鍵條件包括：平時流量低但有不可預測的突增、需要互動式即時回應、允許跨 AWS Region、且不想為閒置期支付固定時薪費用，因此最適合使用跨區域推論的 inference profile。
- **🔍 各選項用途**：
  - **A.** Amazon Bedrock Provisioned Throughput 提供專屬保留吞吐量以保證高流量效能，但須支付固定每小時費用，在長期閒置的突發型工作負載下成本過高。
  - **B.** SageMaker Asynchronous Inference 適合大型負載或可排隊的長耗時推論，無法滿足審查員所需的即時互動式回應。
  - **C.** Amazon SQS 搭配批次推論用於離線或非即時處理，會造成顯著延遲，不符合互動式審查流程。
  - **D.（✅ 正解）** Amazon Bedrock inference profile（跨區域推論）可在維持隨需計費（無閒置固定費）的前提下，將突發流量自動分散至多個支援區域以大幅減少節流，最符合所有條件。

---

## 第 5 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某市政府許可審核辦公室正在 Amazon Bedrock 上建置一個生成式 AI 應用程式來摘要公眾意見。原型使用了大型基礎模型與冗長提示，導致 token 成本高於預期。在正式發布前，ML 工程團隊希望決定較小的模型或修訂後的提示是否能在降低成本的同時，滿足正確性、相關性與安全性需求。團隊需要一個可重複執行的 CI/CD 品質閘道，而非人工抽查。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A municipal permitting office is building a generative AI application on Amazon Bedrock to summarize public comments. The prototype uses a large foundation model and long prompts, and token costs are higher than expected. Before release, the ML engineering team wants to decide whether a smaller model or a revised prompt can meet correctness, relevance, and safety requirements while lowering cost. The team needs a repeatable CI/CD quality gate, not manual spot checks.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 使用 Bedrock Model Evaluations 與 token 計數，升級發布符合品質門檻的最低成本版本。 ✅ **[正確答案]**
- **B.** 保留最大的 FM，針對預期流量購買 Provisioned Throughput，並延後提示與模型比較測試。
- **C.** 將即時流量導向最小的 FM，嚴格限制輸出 token 上限，並在發布後檢視品質與安全性指標。
- **D.** 以精確字串比對（exact string matching）比較生成的答案，選擇較短的回應，並省略評估器門檻檢查。

### 正確答案與中文解析
**正確答案**：`A`

針對基礎模型應用程式，性價比應同時以品質訊號與成本訊號來衡量。Amazon Bedrock Model Evaluations 可利用評估資料集，並透過自動指標、人工評估或以模型為評審（model-based judging）等方法評估候選模型或客製化模型，詳見 Evaluate the performance of models in Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html]。

務實的 CI/CD 閘道會針對代表性提示執行每個候選提示或模型版本，對正確性、相關性與安全性等維度評分，並將分數與驗收門檻比較。同時應估計或追蹤 token 使用量，因為提示、檢索上下文、對話歷史與生成輸出都會計入推論成本。目標不是盲目挑選最小或最便宜的模型，而是選出仍能達到工作負載品質標準的最低成本版本。

在未經評估前就將所有流量導向較小模型風險極高，因為這等同於直接拿使用者測試品質。精確字串比對同樣是生成式 AI 迴歸測試的反模式，因為語意相同的輸出可能有不同用字。Provisioned Throughput 解決的是已知流量模式下的容量與可預測效能，無法取代團隊在比較成本、品質與發布就緒度時所需的模型與提示評估。

**各選項官方回饋（中文）**：
- **A.** 此選項在部署前會使用評估資料集比較候選模型與提示版本。token 使用量提供團隊成本訊號，而品質門檻則讓 CI/CD 管線能阻擋在正確性、相關性或安全性上退化的版本。
- **B.** Provisioned Throughput 適合可預測的正式環境需求，但無法判斷較小模型或提示變更是否能滿足工作負載的品質要求。此選項只是延後了必要的效能與成本比較，而非在發布前做出以資料為依據的權衡。
- **C.** 此選項雖可降低 token 成本，但將品質評估推遲到了正式環境。它無法提供發布前的 CI/CD 閘道，且可能在團隊尚未證實小模型可接受之前就降低回應品質。
- **D.** 精確字串比對不適合生成式輸出，因為正確答案可以用許多合理的措辭表達。單純選擇較短回應只針對 token 數量最佳化，無法衡量輸出是否仍維持正確、相關或安全。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為生成式 AI 的發布前 CI/CD 品質與成本閘道設計。情境要求在發布前以自動化、可重複的方式，同時評估不同模型／提示版本的「正確性、相關性、安全性」與「token 成本」，因此應結合 Bedrock Model Evaluations 與 token 計數作為門檻。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon Bedrock Model Evaluations 可自動化評量品質與安全性，搭配 token 計數衡量成本，能直接整合進 CI/CD 管線挑出達標且最省錢的組合，完全符合需求。
  - **B.** Provisioned Throughput 是預留推論容量的計費模式，無法驗證小模型或短提示的品質是否達標，也沒有建立 CI/CD 品質閘道。
  - **C.** 直接將正式流量切至最小模型並事後檢視指標，等同在正式環境拿使用者當測試對象，缺乏發布前的品質把關。
  - **D.** 精確字串比對無法正確評估語意等價但措辭不同的生成式文字，且只選最短回應會犧牲正確性與完整性。

---

## 第 6 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家遠距醫療供應商的 NLP 團隊正在為文字分類模型準備支援聊天逐字稿。逐字稿包含不一致的大小寫、複製貼上的電子郵件簽名檔、零散的控制字元，以及必須保留原意的臨床縮寫。團隊希望在特徵生成之前降低輸入雜訊，同時不遺失重要的領域專有名詞。

團隊應採用哪種方法？

<details>
<summary>查看英文原題</summary>

A telehealth provider's NLP team is preparing support-chat transcripts for a text classification model. The transcripts contain inconsistent capitalization, copied email signatures, stray control characters, and clinical abbreviations that must retain their intended meaning. The team wants to reduce noisy input before feature generation without losing important domain terminology.

Which approach should the team use?

</details>

### 選項
- **A.** 將所有領域縮寫轉換為一般用語同義詞，移除短 token，並使用通用分詞器（tokenizer）對重寫後的逐字稿進行分詞。
- **B.** 略過文字清理，透過複製範例來擴大訓練資料集規模，並仰賴模型自行學習不一致的逐字稿模式。
- **C.** 使用詞層級（word-level）分詞器對原始逐字稿進行分詞，丟棄低頻 token，並在未審查詞彙的情況下以剩餘詞彙進行訓練。
- **D.** 正規化大小寫，移除控制字元與無關的制式樣板文字（boilerplate），保留領域術語，並使用選定的分詞器進行分詞。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

針對文字資料，清理不僅僅是刪除資料列。團隊應透過處理不需要的字元、無關的制式樣板文字與大小寫問題，讓輸入表徵更一致，同時保留承載領域意義的專有名詞。完成這些前處理後，分詞（tokenization）會將文字轉換為模型能處理的單位，且選擇正確的分詞器非常重要，因為詞層級、子詞層級（subword-level）與模型專屬分詞器對同一段文字的表徵方式各不相同。

一個實用的心智模型是：清理文字是為了讓模型看到訊號，而非偶發的格式雜訊。在醫療等專業領域盲目丟棄罕見或短 token 風險很高，因為臨床縮寫可能出現頻率不高卻至關重要。複製雜訊資料則是反模式，會放大不良範例而非改善表徵。SageMaker Data Wrangler 提供資料準備與文字特徵處理轉換，詳見 SageMaker Data Wrangler transform reference [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html]，其資料品質分析功能也能在訓練前協助找出問題，詳見 SageMaker Data Wrangler data quality insights [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-data-insights.html]。

**各選項官方回饋（中文）**：
- **A.** 將領域縮寫替換為一般同義詞可能會改變臨床文字的原意。移除短 token 也可能丟棄在目標領域中具重要意義的縮寫。
- **B.** 加入重複的雜訊範例無法解決根本的資料品質問題。重複資料可能過度加權重複模式，使模型學到與分類任務無關的干擾特徵（artifacts）。
- **C.** 在清理前就先分詞，會將簽名檔、控制字元與不一致的大小寫編碼為雜訊特徵。未經審查就丟棄低頻 token，可能會移除罕見但重要的臨床縮寫或邊緣案例術語。
- **D.** 這種方法在清除文字雜訊的同時能維持臨床語意完整。分詞應使用該模型專用的分詞器，因為不同的分詞器會產生不同的 token 與 token 數量。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 NLP 文字前處理與領域術語保留的原則。面對夾雜格式雜訊（大小寫不一、簽名檔、控制字元）與關鍵醫療縮寫的聊天紀錄，正確做法是在分詞前先去除純雜訊並正規化格式，同時完整保留領域縮寫，再交由目標模型對應的分詞器處理。
- **🔍 各選項用途**：
  - **A.** 將縮寫改寫為一般同義詞並刪除短 token 會破壞臨床專有名詞的精確語意，直接違反保留領域術語的要求。
  - **B.** 不清理資料反而複製重複的雜訊樣本，會放大無關雜訊並導致模型過擬合於簽名檔或格式干擾。
  - **C.** 未清理就直接分詞會把雜訊納入特徵，且盲目丟棄低頻詞彙容易誤刪罕見但關鍵的臨床縮寫。
  - **D.（✅ 正解）** 先針對大小寫、控制字元與制式簽名檔進行清理，保留臨床縮寫後再以選定分詞器分詞，能在去雜訊與保留語意之間取得最佳平衡。

---

## 第 7 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家農業分析新創公司的 AI 團隊使用 Amazon Bedrock 在 RAG 應用程式中回答農學家的問題。在播種季節期間流量無法預測，且許多請求只是簡單的分類或摘要任務。成本報告顯示，每筆請求都呼叫了最大的基礎模型，且冗長的檢索段落經常佔據大部分的提示大小。團隊必須在維持可接受答案品質的前提下降低正式環境推論成本。

哪個解決方案最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

An agricultural analytics startup's AI team uses Amazon Bedrock to answer agronomist questions in a RAG application. Traffic is unpredictable during planting season, and many requests are simple classification or summarization tasks. Cost reports show that the largest foundation model is invoked for every request, and long retrieved passages often dominate the prompt size. The team must reduce production inference cost while maintaining acceptable answer quality.

Which solution will BEST meet these requirements?

</details>

### 選項
- **A.** 提高所有 FM 呼叫的最大回應長度，快取每個生成的答案，並每月檢視 Cost Explorer。
- **B.** 將所有請求移至最小的 FM，移除提示測試資料集，並停用正式環境品質指標。
- **C.** 將簡單提示路由至較小的 FM，將複雜提示保留在較大的 FM，並在每次呼叫前精簡（prune）檢索到的上下文。 ✅ **[正確答案]**
- **D.** 為較大的 FM 購買 Provisioned Throughput，將所有提示送至該 FM，並保留現有的提示上下文。

### 正確答案與中文解析
**正確答案**：`C`

在 FM 推論中，成本主要由模型選擇與 token 使用量驅動。較大的模型通常每個輸入與輸出 token 的單價更高，因此當較小模型就能處理簡單請求時，將每筆請求都送往最大模型往往造成浪費。分層路由（tiered routing）模式讓應用程式針對例行分類或摘要使用較小 FM，而將較大 FM 保留給需要更強推理能力或更細膩生成的請求。

冗長的 RAG 上下文也會影響成本，因為檢索到的段落全都會變成輸入 token。在呼叫模型前精簡檢索上下文、限制不相關的區塊並保持提示精簡，能直接降低 token 消耗。Provisioned Throughput 並非突發或不可預測流量的萬用省錢方案，因為它引入固定容量成本結構，且無法減少 token 總量或模型過度使用。AWS 在 Amazon Bedrock pricing [https://aws.amazon.com/bedrock/pricing/] 頁面說明了主要計費維度，並在 Amazon Bedrock cost management best practices [https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-best-practices.html] 介紹了正式環境成本追蹤最佳實務。

**各選項官方回饋（中文）**：
- **A.** 提高回應長度可能增加輸出 token 成本，且無助於提升成本效益。快取對重複請求有幫助，但在沒有路由或 token 控制策略的情況下快取所有生成答案，並非控制推論成本的可靠方法。
- **B.** 對所有請求使用最小模型確實可降低單筆成本，但有導致複雜案例品質下滑的風險。移除測試資料與品質指標更是反模式，因為成本最佳化必須與品質和延遲一同衡量。
- **C.** 此選項從兩個主要面向降低成本：更少請求使用最昂貴的模型，且每次請求傳送的輸入 token 更少。將複雜提示保留在較大模型上，則有助於在最需要進階模型能力的場景維持品質。
- **D.** Provisioned Throughput 適合需要穩定吞吐量的可預測高流量工作負載，或部分客製化模型的必要部署條件。此工作負載流量無法預測且已過度使用最大模型，因此在未減少 token 用量的情況下佈建相同模型無法解決主要成本動因。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 Amazon Bedrock RAG 應用的推論成本最佳化。情境點出兩大成本主因：「所有請求都用最大模型」與「過長的檢索段落佔用大量輸入 token」，且流量不可預測，因此最佳策略是依任務複雜度分層路由模型（model routing）並精簡檢索上下文。
- **🔍 各選項用途**：
  - **A.** 調高最大回應長度反而可能增加輸出 token 費用，且單靠全量快取與每月事後看 Cost Explorer 無法解決核心的模型與輸入 token 浪費。
  - **B.** 一律改用最小模型並拿掉測試資料與品質監控，會嚴重危及複雜問題的回答品質，違反維持可接受品質的前提。
  - **C.（✅ 正解）** 分層路由（簡單任務用小模型、複雜任務用大模型）加上精簡 RAG 上下文，同時對症下藥解決「模型單價」與「輸入 token 數」兩大成本瓶頸並兼顧品質。
  - **D.** Provisioned Throughput 適合穩定高流量；在不可預測的季節性流量下預留最大模型容量反而可能增加閒置固定成本，且未縮減過長上下文。

---

## 第 8 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家海事保險公司的 AI 工程團隊正在為撰寫理賠摘要敘述的生成式 AI 應用程式選擇基礎模型。摘要必須準確、完整、安全，並符合海事檢驗師（marine surveyors）使用的專業術語。團隊擁有提示資料集，並能請內部審查員在正式部署前評斷輸出品質。團隊也希望避免僅依據延遲或 token 價格來選擇模型。

團隊應採用哪種方法？

<details>
<summary>查看英文原題</summary>

A maritime insurance firm's AI engineering team is selecting a foundation model for a generative AI application that drafts claim-summary narratives. The summaries must be accurate, complete, safe, and aligned with terminology that marine surveyors use. The team has a prompt dataset and access to internal reviewers who can judge output quality before production deployment. The team also wants to avoid choosing a model based only on latency or token price.

Which approach should the team use?

</details>

### 選項
- **A.** 為每個模型設定 Amazon Bedrock Guardrails，然後選擇被封鎖回應次數最少的模型。
- **B.** 將每個模型部署至 SageMaker AI 端點後方，然後選擇平均延遲最低的端點。
- **C.** 使用 CountTokens 估算每個模型的 token 使用量，然後選擇預估成本最低的模型。
- **D.** 搭配人工審查員執行 Amazon Bedrock Model Evaluations，然後比較各候選模型的品質分數。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

在多個基礎模型間選型時，實務決策是品質、成本與延遲的權衡，而非單一指標的競賽。針對此工作負載，最關鍵的難點在於判斷模型是否使用正確的領域術語，以及能否產出完整且安全的理賠摘要。Amazon Bedrock 模型評估支援透過自動指標、LLM-as-a-judge 或人工評估（human evaluation）比較模型，當手邊有領域專家可提供專業判斷時，人工評估特別合適。詳見 Amazon Bedrock model and RAG evaluation [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html]。

計算 token 數很有用，因為輸入提示、對話歷史、檢索上下文與生成輸出都會影響推論成本；但成本估算應與評估結果搭配考量，而非單獨作為選型依據。同樣地，端點延遲與基礎架構指標有助於部署規劃，卻無法回答生成文字是否滿足業務品質標準。

Guardrails 與評估的用途截然不同。Guardrails 是在執行階段對請求與回應套用防護措施，而評估是在升級發布前針對資料集衡量模型與應用程式表現。負責任的生成式 AI 開發通常兩者都需要，但彼此無法互相取代。

**各選項官方回饋（中文）**：
- **A.** 此選項不正確，因為 Guardrails 是用來強制執行執行階段原則，例如安全控制、拒絕主題或敏感資訊保護。Guardrails 無法取代針對正確性、完整性、相關性與領域特定品質的模型評估。
- **B.** 此選項不正確，因為端點延遲是維運效能訊號，而非摘要品質的直接衡量指標。本題需求是在正式上線前透過評估品質維度來比較候選基礎模型，而非僅依推論速度選型。
- **C.** 此選項不正確，因為計算 token 數有助於估算推論成本，但無法衡量模型是否產出準確或符合領域用語的理賠摘要。僅挑選最低成本模型忽略了明確的品質與安全性需求。
- **D.** 此選項正確，因為 Amazon Bedrock Model Evaluations 可使用提示資料集並透過人工評估來比較候選基礎模型。當品質標準涵蓋領域專業術語、完整性、安全性以及其他無法完全靠簡單成本或延遲指標衡量的工作負載特定判斷時，人工審查員正是最適合的選擇。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為基礎模型選型評估方法（Amazon Bedrock Model Evaluations - Human Evaluation）。情境明確指出有提示資料集、內部領域審查員，且需要評估專業術語、準確性、完整性與安全性，而非只看成本或延遲，因此最契合人工審查評估。
- **🔍 各選項用途**：
  - **A.** Amazon Bedrock Guardrails 是執行階段的內容與安全防護工具，被封鎖次數少不代表摘要準確、完整或符合海事術語。
  - **B.** 比較 SageMaker AI 端點平均延遲僅衡量推論速度，直接違反「避免只依延遲選型」的條件，也未評估內容品質。
  - **C.** `CountTokens` API 用於事前估算 token 用量與費用，僅反映成本而不衡量生成品質與專業術語正確性。
  - **D.（✅ 正解）** Amazon Bedrock Model Evaluations（搭配人工審查員）專為結合提示資料集與領域專家審查設計，能全面比較候選模型在專業術語、完整性與安全性上的表現。

---

## 第 9 題｜複選題（選 2 項）
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家訂閱制影音平台的 ML 維運團隊正在正式環境推論服務後方，對兩個推薦排序模型執行 A/B 測試。即時觀眾請求會分流至現行模型與候選模型。觀眾互動標籤（例如是否實際觀看了推薦內容）會在每次預測數小時後才到達。團隊必須比較模型品質而非僅看端點健康狀態，且不能只依賴離線驗證結果。

團隊應採取哪兩項行動？（請選擇兩項。）

<details>
<summary>查看英文原題</summary>

A subscription video platform's ML operations team is running an A/B test for two recommendation-ranking models behind a production inference service. Live viewer requests are split between the current model and a candidate model. Viewer engagement labels, such as whether a recommendation was watched, arrive hours after each prediction. The team must compare model quality, not only endpoint health, without relying on offline validation results alone.

Which actions should the team take? (Select TWO.)

</details>

### 選項
- **A.** 使用驗證資料集對兩個模型進行重播（replay），並略過收集正式環境結果。
- **B.** 僅監控來自 CloudWatch 的彙總端點延遲與錯誤指標，以選出勝出的模型版本。
- **C.** 在標籤到達後，針對每個實驗組分別發布自訂品質指標。 ✅ **[正確答案]**
- **D.** 建立新的 SageMaker Model Monitor 排程作為主要的 A/B 測試機制。
- **E.** 將每筆預測與實驗組、模型版本、請求 ID 及後續結果標籤一同儲存。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`C, E`

在正式環境 A/B 測試中，最重要的監控設計是歸因（attribution）：每筆請求都必須攜帶足夠的中繼資料，以便將預測結果與提供服務的模型或提示版本，以及稍後到達的實際結果連結起來。呼叫次數、延遲與錯誤率等維運指標有助於確認某個實驗組是否安全可用，但本身無法回答排序模型是否提升了互動率或相關性。

針對延遲標籤（delayed labels），應儲存包含請求識別碼、實驗組、模型版本以及分析所需輸入或輸出參考的預測紀錄。當標籤到達後，將標籤與預測紀錄聯結（join），並發布區分各實驗組的自訂品質指標。SageMaker AI 支援透過變體（variants）進行正式環境驗證模式，並可使用 CloudWatch 監控端點指標，詳見 Validate models in production [https://docs.aws.amazon.com/sagemaker/latest/dg/model-validation.html] 與 Monitor Amazon SageMaker AI with Amazon CloudWatch [https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html]。

僅依賴彙總端點健康狀態、重播離線資料，或採用已進入維護模式的監控功能作為主要機制，都忽略了 A/B 測試的核心目標：在正常維運條件下評估真實流量上的模型品質。

**各選項官方回饋（中文）**：
- **A.** 離線驗證在部署前很有用，但本題需求是在 A/B 測試期間監控即時請求的表現。略過正式環境結果會讓團隊無法了解使用者在真實環境中對各模型的反應。
- **B.** 延遲與錯誤是重要的健康訊號，但彙總指標可能掩蓋各實驗組（experiment arms）之間的差異。此做法也無法衡量用來定義推薦工作負載模型品質的延遲互動標籤。
- **C.** 自訂指標可讓團隊在結果到達後，依實驗組比較互動率、準確率或其他工作負載特定的品質衡量標準。CloudWatch 端點指標涵蓋維運層面，但正式環境的模型品質往往需要應用程式層級或管線產生的指標。
- **D.** 以 SageMaker Model Monitor 作為新監控架構的核心並非首選做法，因為該服務已處於維護模式（maintenance mode）。它本身也不是 A/B 測試機制，無法取代明確的實驗組歸因與品質指標。
- **E.** 這能保留即時預測、產出該預測的模型以及後續業務結果之間的歸因關聯（attribution）。若缺少這組聯結鍵（join key），延遲到達的互動標籤就無法用來分別計算各實驗組的品質指標。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為正式環境 A/B 測試與延遲標籤（delayed ground truth）的品質監控設計。關鍵在於先為每筆預測紀錄保存可聯結的歸因中繼資料（請求 ID、實驗組、模型版本），等數小時後互動標籤到達再進行關聯，並依實驗組分別發布自訂品質指標。
- **🔍 各選項用途**：
  - **A.** 離線重播驗證資料集無法反映真實線上觀眾的互動行為，不符合題目「不能只依賴離線驗證」的要求。
  - **B.** CloudWatch 彙總端點延遲與錯誤率僅反映系統健康度，既無法區分各實驗組，也無法衡量觀看互動等業務品質。
  - **C.（✅ 正解）** 依實驗組分別發布自訂品質指標（例如 CloudWatch Custom Metrics），能在延遲標籤到位後直接比較現行與候選模型的推薦成效，為正確做法之一。
  - **D.** SageMaker Model Monitor 已進入維護模式且非專為 A/B 測試歸因設計，不適合作為新系統的主要 A/B 測試機制。
  - **E.（✅ 正解）** 記錄每筆預測的請求 ID、實驗組、模型版本並與後續標籤聯結，是處理延遲標籤歸因的必要基礎，為另一項正確做法。

---

## 第 10 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家法律證據開示（legal discovery）公司的 ML 工程團隊在 Amazon SageMaker AI 中託管一個文件分類模型。律師全天都會上傳大量掃描文件。每筆請求可能需要數分鐘才能處理完成，且入口網站可在結果就緒時通知使用者。團隊希望採用一個託管部署目標，能接收請求而不需要使用者保持互動式連線開啟。

哪個部署目標最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A legal discovery firm's ML engineering team hosts a document classification model in Amazon SageMaker AI. Attorneys upload large sets of scanned documents throughout the day. Each request can take several minutes to process, and the portal can notify users when results are ready. The team wants a managed deployment target that can accept requests without requiring users to keep an interactive connection open.

Which deployment target best meets these requirements?

</details>

### 選項
- **A.** 將模型部署至具備請求突增自動擴展功能的 SageMaker 即時端點（real-time endpoint）。
- **B.** 將模型部署至可容忍冷啟動呼叫的 SageMaker Serverless Inference。
- **C.** 針對所有提交的檔案，依固定排程執行 SageMaker Batch Transform 工作。
- **D.** 將模型部署至用於佇列處理的 SageMaker Asynchronous Inference 端點。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

當推論請求可以排隊並於稍後處理，而無需透過互動式連線即時回傳結果時，SageMaker Asynchronous Inference 是最佳選擇。其運作模式是應用程式提交推論工作、SageMaker 管理端點佇列與處理，而用戶端可在原始請求路徑之外處理完成通知與結果。

即時端點針對低延遲同步呼叫進行最佳化，因此當每筆請求可能執行數分鐘時並不合適。Serverless Inference 免除了執行個體管理，適合不規則的線上流量，但本題的決定性需求並非閒置期成本最佳化，而是長耗時的佇列式處理。Batch Transform 適用於離線批次評分工作，雖適合大型資料集，但不適合使用者期待每次上傳後能盡快透過託管推論佇列處理的情境。

務實的部署選擇應讓使用者互動模式對應推論類型：即時互動回應選 Real-time、可容忍冷啟動的零星線上呼叫選 Serverless、需排隊且處理時間較長的近即時工作負載選 Asynchronous Inference、離線大量評分則選 Batch Transform。更多部署指引請參閱 SageMaker AI inference deployment options [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html]。

**各選項官方回饋（中文）**：
- **A.** 即時端點適用於呼叫端等待回應的互動式、低延遲推論。自動擴展可協助應對流量變化，但不會改變該部署目標同步請求—回應的特性。
- **B.** Serverless Inference 適合具有閒置期間與不規則流量的線上推論工作負載，尤其是可接受偶爾冷啟動的情境。但本題強調的是不應長期佔用互動式連線的長耗時請求，這更適合非同步處理。
- **C.** Batch Transform 適合不需要在每次個別提交後立即產出預測的離線批次評分。固定排程會將工作延遲至下一個批次時段，無法提供情境中描述的託管近即時請求處理。
- **D.** 此選項正確，因為 SageMaker Asynchronous Inference 專為不需要立即回應且可能需要較長處理時間的請求而設計。它讓應用程式可先提交推論工作、稍後再取回結果，非常適合處理完成後通知使用者的入口網站。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 Amazon SageMaker AI 四大推論部署選項的選型。關鍵條件為「大量掃描文件」、「單筆處理需數分鐘」、「不維持互動式連線、完成後通知使用者」，這完全對應支援內部佇列與長處理時間（最高可達 1 小時）的 SageMaker Asynchronous Inference。
- **🔍 各選項用途**：
  - **A.** SageMaker Real-time endpoint 專為低延遲同步請求設計（預設逾時僅 60 秒），不適合需執行數分鐘且不保持連線的任務。
  - **B.** SageMaker Serverless Inference 用於間歇性、可容忍冷啟動的線上同步推論，仍有同步連線與短逾時限制，不適合數分鐘的長耗時處理。
  - **C.** SageMaker Batch Transform 用於離線整批資料評分，採固定排程會延誤律師全天隨時上傳的個別處理需求。
  - **D.（✅ 正解）** SageMaker Asynchronous Inference 內建請求佇列，支援大型負載與長耗時處理，並可透過 SNS 在完成時通知入口網站，完美符合需求。

---

## 第 11 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某區域劇院售票聯盟的 ML 團隊正在為觀眾流失模型製作原型。票務交易資料存放在 Amazon S3，觀眾基本資料存放在 Amazon Redshift，而特徵工程後的互動特徵存放在 Amazon SageMaker Feature Store。團隊需要以視覺化方式合併這些來源、檢視每個準備步驟，並將可重複執行的資料準備工作流程交給 SageMaker Processing 工作執行。團隊希望撰寫盡可能少的程式碼。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A regional theater ticketing consortium's ML team is prototyping an audience churn model. Ticket transactions are in Amazon S3, patron demographics are in Amazon Redshift, and engineered engagement features are in Amazon SageMaker Feature Store. The team needs to visually merge the sources, inspect each preparation step, and hand the repeatable preparation workflow to a SageMaker Processing job. The team wants to write as little code as possible.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 使用 Amazon QuickSight 分析 Athena 或 Redshift 資料集，在資料準備中加入計算欄位，並發布儀表板以供模型訓練。
- **B.** 使用 Amazon Athena 為各來源建立檢視表（views），在查詢編輯器中執行 SQL 聯結（joins），並手動將查詢結果複製到筆記本中。
- **C.** 使用 Amazon Data Firehose 接收串流交易事件，透過 Lambda 轉換紀錄，並將輸出傳送至 S3 字首路徑。
- **D.** 使用 SageMaker Data Wrangler 匯入這些來源，在資料流程（data flow）中加入 Join Datasets 步驟，並將該流程匯出至 SageMaker Processing。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

SageMaker Data Wrangler 非常適合這類早期 ML 資料準備工作，因為它讓 ML 工程師能建立視覺化資料流程、合併資料集、檢視各項轉換，接著將準備工作移轉至 SageMaker Processing 基礎架構執行。在本題情境中，關鍵不在於能否執行 join，而在於該工作流程是否為視覺化、可重複執行且低程式碼（low-code）的 ML 資料準備流程。

聯結（join）是透過比對索引鍵欄位（例如跨交易、基本資料與特徵資料的觀眾識別碼）來合併相關紀錄。Data Wrangler 將 Join Datasets 等操作呈現為資料流程中的步驟，而非一次性的筆記本指令，使其更容易審查與重新執行。Athena 適合 SQL 探索，但手動搬移結果至筆記本相當脆弱，也無法保留視覺化準備流程。Firehose 針對串流傳遞與輕量轉換最佳化，而 QuickSight 則針對商業分析儀表板最佳化，而非用來產生可重複使用的訓練資料準備工作。更多資訊請參閱 SageMaker Data Wrangler transforms [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html] 與 Data Wrangler data flows [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-data-flow.html]。

**各選項官方回饋（中文）**：
- **A.** QuickSight 可分析支援的資料來源，並為分析與視覺化提供有限的資料準備功能。儀表板工作流程無法滿足建立可重複使用 ML 準備流程並交由 SageMaker Processing 執行的需求。
- **B.** Athena 適合針對已編目的資料（特別是 Amazon S3 中的資料）進行 SQL 探索。然而，手動將查詢結果複製到筆記本無法提供題目要求的視覺化、可重複執行且可匯出至 SageMaker Processing 的準備工作流程。
- **C.** Amazon Data Firehose 可將串流資料傳送至 Amazon S3、Amazon Redshift、OpenSearch Service 與 HTTP 端點等目的地。此方法無法以視覺化方式聯結分佈在 Amazon S3、Amazon Redshift 與 SageMaker Feature Store 中的既有批次資料集，也無法建立 SageMaker Processing 準備流程。
- **D.** SageMaker Data Wrangler 專為從 Amazon S3、Amazon Redshift 與 SageMaker Feature Store 等來源進行視覺化資料準備而設計。在資料流程中加入聯結步驟可提供可重複執行的工作流程，且可匯出執行處理工作，將自訂程式碼降到最低。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為低程式碼視覺化 ML 資料準備工具選型。關鍵需求包含整合 S3、Redshift 與 SageMaker Feature Store 三種資料源、視覺化合併並檢視每步驟、最少程式碼，以及匯出為可重複執行的 SageMaker Processing 工作，這些正是 SageMaker Data Wrangler 的核心強項。
- **🔍 各選項用途**：
  - **A.** Amazon QuickSight 是 BI 商業智慧與視覺化儀表板服務，並非用於建立可匯出至 SageMaker Processing 的 ML 訓練資料準備管線。
  - **B.** Amazon Athena 適合無伺服器 SQL 查詢探索，但需要撰寫 SQL 且手動複製結果至筆記本，既不具視覺化資料流也不可自動重複執行。
  - **C.** Amazon Data Firehose 用於即時串流資料擷取與寫入目的地，不適用於跨多個既有批次資料源（S3、Redshift、Feature Store）進行視覺化聯結。
  - **D.（✅ 正解）** SageMaker Data Wrangler 原生支援匯入 S3、Redshift 與 Feature Store，提供無程式碼 Join Datasets 視覺化步驟並可直接匯出成 SageMaker Processing 工作，完全符合需求。

---

## 第 12 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家數位出版集團的 ML 工程團隊發布了一款使用微調（fine-tuned）基礎模型與結構化提示的寫作助理。該應用程式透過 CI/CD 管線部署。在一次復原（rollback）過程中，團隊雖能還原應用程式程式碼，卻無法確認先前正式環境版本使用了哪個提示與哪個微調模型。團隊需要讓未來的部署具備可重現性（reproducible），並且只升級發布預期的那組 AI 產出物（artifacts）。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A digital publishing group's ML engineering team releases a writing assistant that uses a fine-tuned foundation model and a structured prompt. The application is deployed through a CI/CD pipeline. During a rollback, the team can restore the application code, but cannot determine which prompt and fine-tuned model were used in the prior production release. The team needs future deployments to be reproducible and to promote only the intended set of AI artifacts.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 在 SageMaker Model Registry 中註冊每個微調 FM 版本，在 Amazon Bedrock Prompt Management 中對提示進行版本控制，並僅從管線部署鎖定版本（pinned）的產出物。 ✅ **[正確答案]**
- **B.** 將微調 FM 產出物與提示文字打包至部署容器中，重複使用可變動的正式環境映像檔標籤（mutable production image tag），並從管線重新部署該標籤。
- **C.** 將提示範本保留在應用程式儲存庫中，在部署期間動態選取最新核准的微調 FM，並在整合測試後從管線部署。
- **D.** 將每個微調 FM 產出物與提示範本儲存在 Amazon S3 中，在發布時覆寫固定的物件鍵（stable object keys），並從管線部署目前的物件。

### 正確答案與中文解析
**正確答案**：`A`

ML 與生成式 AI 的部署往往包含的不只是應用程式原始碼。可重現的發布需要為微調模型、提示範本，以及任何會影響輸出的 AI 專屬設定建立明確版本。SageMaker Model Registry 專為編目模型版本、關聯中繼資料、管理核准狀態以及支援自動化部署工作流程而設計，詳見 SageMaker Model Registry [https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html]。

針對基礎模型工作流程，管線應部署明確已知的產出物組合，而非在部署當下解析可變動參照（例如最新模型、目前 S3 物件或可覆寫的 production 映像檔標籤）。Amazon Bedrock 支援客製化模型工作流程以進行模型自訂與推論設定，包含使用自訂模型進行部署，詳見 Amazon Bedrock model customization [https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html] 與 Use a custom model for inference [https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-use.html]。核心思維是 CI/CD 應升級發布不可變（immutable）的發布組合，使復原能還原相同的模型與提示行為，而不只是還原相同的應用程式二進位檔。

**各選項官方回饋（中文）**：
- **A.** 此選項將微調模型與提示視為各自獨立版本控制的 AI 產出物，而非附屬的部署檔案。在管線中鎖定確切的產出物版本可確保發布具備可重現性，並支援受控的復原。
- **B.** 此選項仰賴可變動的部署參照，導致難以證明特定時間點實際運行的內容。將所有內容打包在一起也繞過了專為追蹤模型與提示演進而建置的登錄機制。
- **C.** 此選項僅將提示與應用程式程式碼綁定版本，並在發布時動態挑選模型。選取「最新」模型可能會意外將應用程式版本與未曾一起評估過的模型版本配對。
- **D.** 此選項雖可集中存放產出物，但覆寫固定物件鍵會削弱可重現性。未來的復原可能會在相同鍵值下取回較新的物件，而非先前版本實際使用的確切產出物。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為 GenAI／MLOps 的產出物版本治理與不可變部署（immutable release）。為了讓 CI/CD 部署與復原完全可重現，模型與提示都必須獨立版本控制，且管線必須鎖定（pin）確切版本號，絕對不能使用會漂移的可變參照（如 latest、覆寫 S3 key 或 mutable tag）。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** SageMaker Model Registry 管理模型版本與核准狀態，Amazon Bedrock Prompt Management 管理提示版本，搭配管線鎖定明確版本，可完整實現可重現部署與精準復原。
  - **B.** 重複使用可變動的容器標籤（mutable tag）會覆蓋歷史紀錄，無法追蹤特定時間點上線的實際模型與提示組合。
  - **C.** 部署時動態選取「最新核准」模型屬於非確定性解析，可能導致程式碼、提示與模型版本錯配，破壞可重現性。
  - **D.** 覆寫 Amazon S3 固定物件鍵會抹除舊版產出物參照，導致復原時取回的其實是新版檔案而非原先部署的版本。

---

## 第 13 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家區域公用事業的停電分析團隊在內部部署（on-premises）環境中訓練了一個梯度提升（gradient-boosted）模型。團隊希望將該模型遷移至 AWS，供每小時僅發送數次預測請求的內部儀表板使用。儀表板預期獲得線上回應，但使用者可容忍偶爾的冷啟動延遲。團隊希望避免管理推論執行個體。

哪種部署方法能以最少的維運負擔滿足這些需求？

<details>
<summary>查看英文原題</summary>

A regional utility's outage analytics team trained a gradient-boosted model in an on-premises environment. The team wants to move the model to AWS for use by an internal dashboard that sends prediction requests only a few times per hour. The dashboard expects an online response, but the users can tolerate occasional cold-start latency. The team wants to avoid managing inference instances.

Which deployment approach will meet these requirements with the LEAST operational overhead?

</details>

### 選項
- **A.** 使用 Bedrock Custom Model Import 匯入模型產出物，並透過 Bedrock 執行階段 API 呼叫該模型。
- **B.** 將預測請求送至 Amazon SQS 佇列，並使用手動管理的 Amazon EC2 機群處理該佇列。
- **C.** 將模型產出物與相容的推論容器打包，並部署至 SageMaker Serverless Inference。 ✅ **[正確答案]**
- **D.** 使用 SageMaker JumpStart 部署該模型，並為儀表板工作負載使用自動產生的預先設定端點。

### 正確答案與中文解析
**正確答案**：`C`

模型不需要在 Amazon SageMaker AI 中訓練才能於其上託管。常見的部署模式是將訓練好的模型產出物放進 Amazon S3、提供相容的推論映像檔或容器、建立 SageMaker 託管資源，再呼叫產生的端點。SageMaker AI 部署概覽在 SageMaker AI deployment overview [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-get-started.html] 說明了此產出物與容器流程，而自訂容器需求則詳見 Use your own inference code with hosting services [https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html]。

針對此工作負載，SageMaker Serverless Inference 是最佳選擇，因為流量不頻繁、儀表板仍需線上回應，且偶爾的冷啟動延遲可被接受。該服務免除了佈建與維運推論執行個體的需求，這也是相較於持續運行的即時端點的主要優勢。

Amazon Bedrock Custom Model Import 是另一條路徑，僅適用於支援的客製化基礎模型，不適用於傳統梯度提升模型。SageMaker JumpStart 適合快速部署現有的預訓練模型，但並非託管團隊自有外部模型產出物的正確機制。自管佇列搭配 EC2 工作機群雖是部分非同步系統的有效架構組件，但當託管的 SageMaker 選項已直接契合所述工作負載時，自管方式便屬於維運反模式。

**各選項官方回饋（中文）**：
- **A.** Bedrock Custom Model Import 適用於支援的客製化基礎模型，而非儀表板使用的傳統梯度提升模型。此選項並非題目所述模型類型的適當 AWS 託管途徑。
- **B.** 基於佇列的設計適合不在意延遲的非同步處理。但此選項增加了執行個體管理負擔，且不符合以最少維運負擔提供線上儀表板回應的需求。
- **C.** 此方法透過為 SageMaker AI 託管打包產出物與推論程式碼，支援在 AWS 外部訓練的模型。SageMaker Serverless Inference 非常適合可容忍冷啟動、間歇性線上流量且無需團隊管理執行個體的工作負載。
- **D.** SageMaker JumpStart 協助部署來自 SageMaker AI 模型中心與範本的預訓練模型。它並不直接適用於託管特定外部訓練模型及其專屬產出物與推論邏輯。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考點為外部訓練的傳統 ML 模型（Bring Your Own Model）遷移至 AWS 託管與低流量無伺服器部署。關鍵條件為「地端訓練的梯度提升模型」、「每小時僅數次線上請求」、「可容忍冷啟動」且「不管理執行個體」，因此將模型打包至相容容器並部署於 SageMaker Serverless Inference 維運負擔最低。
- **🔍 各選項用途**：
  - **A.** Amazon Bedrock Custom Model Import 僅支援特定架構的客製化基礎模型（如 Llama、Mistral 等），不支援傳統梯度提升樹模型。
  - **B.** Amazon SQS 加上自管 EC2 機群既屬於非同步佇列架構（不適合線上即時回應），又需要團隊自行維運 EC2 執行個體，負擔過重。
  - **C.（✅ 正解）** 將外部模型產出物與相容推論容器部署至 SageMaker Serverless Inference，完全支援 BYOM、免管理伺服器、按需計費並符合可容忍冷啟動的間歇性線上查詢需求。
  - **D.** SageMaker JumpStart 用於一鍵部署 AWS 提供的預訓練模型與解決方案範本，而非用來託管使用者在地端自行訓練的專屬模型檔案。

---

## 第 14 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家運動分析平台的 ML 維運團隊在 Amazon SageMaker AI 即時端點（real-time endpoint）上託管了一個卷積視訊影格分類模型（convolutional video-frame classification model）。該端點使用運算最佳化（compute optimized）CPU 執行個體。CloudWatch 指標顯示在正常流量下 CPU 持續飽和、記憶體壓力低，且請求量穩定。該模型框架支援 SageMaker Neo 編譯。團隊希望提升生產環境推論的吞吐量（throughput）並降低每次預測的成本。

ML 工程師應採取哪項行動？

<details>
<summary>查看英文原題</summary>

A sports analytics platform's ML operations team hosts a convolutional video-frame classification model on an Amazon SageMaker AI real-time endpoint. The endpoint uses compute optimized CPU instances. CloudWatch metrics show sustained CPU saturation during normal traffic, low memory pressure, and stable request volume. The model framework is supported by SageMaker Neo compilation. The team wants to improve throughput and reduce cost per prediction for production inference.

Which action should the ML engineer take?

</details>

### 選項
- **A.** 將模型移至記憶體最佳化（memory optimized）的 SageMaker 執行個體，對 R 執行個體進行基準測試（benchmark），並在載入時間改善後將其標準化。
- **B.** 將模型移至基於 AWS Trainium 的 SageMaker 執行個體，對 Trn 執行個體進行基準測試，並在延遲改善後將其標準化。
- **C.** 將模型移至配備 GPU 的 SageMaker 執行個體，對 P 執行個體進行基準測試，並在使用率改善後將其標準化。
- **D.** 使用 SageMaker Neo 針對 AWS Inferentia 編譯模型，對 Inf 執行個體進行基準測試，並在達成目標後將其標準化。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

針對 SageMaker AI 即時推論，選擇的執行個體系列應符合工作負載的瓶頸與經濟效益。在此情境中，端點受限於 CPU、記憶體沒有壓力，且工作負載為生產環境推論，因此遷移至基於 AWS Inferentia 的執行個體系列，是提升吞吐量並降低每次預測成本的精準做法。

SageMaker Neo 可針對推論加速器（例如 Inferentia）最佳化受支援的模型。實務上的最佳模式不是直接假設加速器一定更便宜或更快，而是視需要編譯或準備模型、執行基準測試，並在標準化為新端點組態前比較延遲、吞吐量與每次推論成本。

Trainium 主要針對深度學習訓練進行最佳化，而 Inferentia 則專為推論效率而設計。GPU 執行個體對某些神經網路服務工作負載來說是不錯的選擇，但當模型能在 Inferentia 上高效執行時，GPU 並非最以成本為導向的首選。由於記憶體壓力低，記憶體最佳化執行個體與所述瓶頸不符。

AWS 針對 SageMaker AI 成本最佳化的指引強調選擇合適的執行個體類型與大小，包括在符合模型與工作負載時採用 ML 最佳化晶片組。SageMaker 也提供工具與指引來比較推論組態，詳見 Optimize your inference costs using Amazon SageMaker AI [https://docs.aws.amazon.com/sagemaker/latest/dg/inference-cost-optimization.html] 與 Amazon SageMaker Inference Recommender [https://docs.aws.amazon.com/sagemaker/latest/dg/inference-recommender.html]。

**各選項官方回饋（中文）**：
- **A.** 記憶體最佳化執行個體適用於記憶體容量或記憶體頻寬成為限制因素的情況。指標顯示瓶頸為 CPU 飽和且記憶體壓力低，因此遷移至 R 執行個體無法直接解決觀察到的推論瓶頸。
- **B.** AWS Trainium 主要專為深度學習訓練而建置，因此不是最佳化生產環境推論端點的首選。雖然 Trainium 在某些推論情境下可能相關，但 Inferentia 才是專為低成本、低延遲推論工作負載最佳化的執行個體系列。
- **C.** GPU 執行個體可以提升神經網路工作負載的效能，在某些情況下進行基準測試也很有幫助。然而，當目標是降低每次推論成本且模型可針對 Inferentia 最佳化時，Inf 執行個體是比預設使用通用 GPU 容量更具針對性的選擇。
- **D.** AWS Inferentia 專為以低成本提供高效能推論而設計。由於此工作負載屬於生產環境推論、受限於 CPU（CPU-bound），且相容於 SageMaker Neo 編譯，因此在遷移前對 Inf 執行個體進行基準測試是最合適的下一步。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於依據瓶頸與成本目標選擇合適的 SageMaker AI 推論硬體加速器與最佳化流程。關鍵需求是生產環境即時推論呈現 CPU 飽和、低記憶體壓力且流量穩定，同時模型支援 SageMaker Neo 編譯，目標為提升吞吐量並降低單次預測成本，且遷移前應透過基準測試驗證。
- **🔍 各選項用途**：
  - **A.** 記憶體最佳化（R 系列）執行個體用於解決記憶體容量或頻寬瓶頸；本題瓶頸在 CPU 且記憶體壓力低，因此不符合需求。
  - **B.** AWS Trainium（Trn 系列）是專為大規模深度學習「訓練」最佳化的加速器；本題為生產環境「推論」成本最佳化，並非首選。
  - **C.** GPU（P 系列）執行個體適合通用深度學習運算與訓練/推論；但在模型支援 Neo 編譯且以降低單次推論成本為目標時，不如專為推論設計的 Inferentia 具成本效益。
  - **D.（✅ 正解）** SageMaker Neo 結合 AWS Inferentia（Inf 系列）專為高效能、低成本的生產推論設計，並透過基準測試確認達標後再標準化，完全契合本題需求。

---

## 第 15 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家再生能源設備製造商的 AI 團隊正在將大型基礎模型（foundation model）蒸餾（distilling）為較小的模型，用於現場技術人員支援。團隊收集了具代表性的生產提示（prompts），並使用教師模型（teacher model）產生用於微調（fine-tuning）的 JSONL 對話記錄。在訓練學生模型（student model）之前，ML 工程師必須提升合成訓練資料的完整性，並確保模型評估具有意義。

哪種解決方案最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A renewable energy equipment manufacturer's AI team is distilling a large foundation model into a smaller model for field technician support. The team collected representative production prompts and used the teacher model to generate JSONL conversation records for fine-tuning. Before the student model is trained, the ML engineer must improve the integrity of the synthetic training data and keep model evaluation meaningful.

Which solution will best meet these requirements?

</details>

### 選項
- **A.** 僅在部署後執行執行階段護欄（runtime guardrails）；只要 JSONL 檔案通過結構驗證，就接受產生的回應。
- **B.** 審查教師模型的回應以確認相關性、正確性與連貫性；修正或移除不良記錄；並保留獨立的評估提示（hold out evaluation prompts）。 ✅ **[正確答案]**
- **C.** 對 JSONL 檔案執行 Data Quality and Insights 報告；在修正遺漏欄位與離群值（outliers）後訓練學生模型。
- **D.** 將所有教師回應合併到單一訓練檔案中；微調後使用相同的提示評估學生模型。

### 正確答案與中文解析
**正確答案**：`B`

在模型蒸餾（model distillation）中，教師模型的輸出會成為較小學生模型的訓練資料。這使資料完整性顯得格外重要，因為不良的合成補全內容會直接教導學生模型產生錯誤、不安全或低品質的行為。

最佳的資料準備模式是從代表生產工作負載的提示開始，由教師模型產生回應，接著在微調前驗證並清理這些回應。驗證不應只停留在檔案語法層面，而應檢查每筆回應是否與提示相關、在該使用案例下是否符合事實，以及是否足夠連貫以作為高品質的補全內容。

評估資料應與微調資料保持分離。將相同提示重複用於訓練與評估是常見的反模式（anti-pattern），因為這會虛增表面效能並掩蓋泛化（generalization）問題。

Amazon Bedrock 文件說明了為模型自訂準備訓練與驗證資料集的方法（包含以 JSONL 為基礎的資料集準備）：Prepare datasets for model customization [https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html]。護欄有助於在應用程式流程中強制執行安全控制，詳見 Amazon Bedrock Guardrails [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html]，但執行階段控制無法取代微調前整理訓練資料集的必要性。

**各選項官方回饋（中文）**：
- **A.** 執行階段防護機制對已部署的應用程式很重要，但無法證明訓練範例是否正確或連貫。結構有效的 JSONL 檔案仍可能包含品質低落、自相矛盾或具誤導性的補全內容。
- **B.** 此方法能在合成回應教導學生模型之前，先檢查其是否適合作為訓練範例。保留獨立的評估提示可避免使用曾參與微調的相同範例來衡量學生模型表現。
- **C.** 資料集品質檢查有助於發現結構與統計問題（例如遺漏值或異常記錄），但無法取代對生成回應進行相關性、正確性與連貫性的語意審查。
- **D.** 將所有提示用於訓練雖能最大化訓練資料量，但會削弱評估效力，因為測試提示不再獨立。如果評估重複使用曾影響微調的範例，學生模型的表現可能會被高估。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是模型蒸餾（Model Distillation）與合成訓練資料的品質治理及評估設計。關鍵需求包含兩點：在微調前確保教師模型產生的合成 JSONL 資料具備語意完整性（而非僅格式正確），以及維持評估集的獨立性以防止資料洩漏（data leakage）。
- **🔍 各選項用途**：
  - **A.** Runtime guardrails（如 Bedrock Guardrails）用於部署後的即時輸出安全過濾，JSONL 結構驗證僅檢查語法；兩者都無法在訓練前過濾錯誤或低品質的合成資料。
  - **B.（✅ 正解）** 對合成回應進行語意品質審查（相關性、正確性、連貫性）並清理異常資料，同時保留獨立的評估集（hold-out），能同時確保訓練資料品質與客觀評估。
  - **C.** Data Quality and Insights 報告主要檢查表格或檔案的結構與統計特徵（如缺漏值、離群值）；它無法判斷生成式文字內容在語意與事實上是否正確。
  - **D.** 將全部資料用於訓練並以相同提示評估會導致嚴重的資料洩漏與過度擬合評估失真，無法真實反映學生模型的泛化能力。

---

## 第 16 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家製藥研究實驗室的 ML 平台團隊維運多個用於已驗證預測模型的 Amazon SageMaker AI 即時端點。檢視過去 3 個月的 CloudWatch 指標與 Cost Explorer 報告後，團隊發現 SageMaker 執行個體使用量具有穩定的 24x7 基準線（baseline）。團隊在效能調校期間偶爾會變更端點執行個體大小，且不希望重新設計推論應用程式。

哪種購買方案能在降低成本的同時，保留所需的維運彈性？

<details>
<summary>查看英文原題</summary>

A pharmaceutical research lab's ML platform team operates several Amazon SageMaker AI real-time endpoints for validated prediction models. After reviewing CloudWatch metrics and Cost Explorer reports for 3 months, the team finds a steady 24x7 baseline of SageMaker instance usage. The team occasionally changes endpoint instance sizes during performance tuning and does not want to redesign the inference applications.

Which purchasing approach will reduce cost while preserving the required operational flexibility?

</details>

### 選項
- **A.** 購買依據實測 SageMaker 基準線使用量規劃的 SageMaker AI Savings Plan。 ✅ **[正確答案]**
- **B.** 將 SageMaker AI 端點作為啟用檢查點（checkpointing）的 Managed Spot Training 作業來執行。
- **C.** 為這些模型購買具有固定模型單位（model-unit）承諾的 Amazon Bedrock Provisioned Throughput。
- **D.** 在每個啟用的區域（Region）中，為最大的端點執行個體系列購買 EC2 Reserved Instances。

### 正確答案與中文解析
**正確答案**：`A`

針對穩定的 SageMaker AI 使用量，成本最佳化的模式是先衡量實際使用率，再僅針對不太可能消失的基準線進行承諾。SageMaker AI Savings Plan 專為這類可預測的 SageMaker 執行個體使用量而設計，且不需要變更應用程式程式碼或端點架構。

干擾選項混淆了不同的購買或容量機制。Amazon Bedrock Provisioned Throughput 適用於 Bedrock 模型調用容量，而非 SageMaker 端點執行個體。Managed Spot Training 可降低可中斷訓練作業的成本，但即時推論端點需要穩定的服務容量。當受管服務本身已有專屬的 SageMaker 節省方案，且團隊在調校期間仍會變更端點規格時，EC2 Reserved Instances 並不適用。

實務判斷是避免過早最佳化：使用 CloudWatch 與 Cost Explorer 掌握工作負載的穩定部分，針對該基準線購買承諾額度，並將突發或實驗性用量留在承諾額度之外，直到其變得可預測。更多資訊請見 SageMaker AI inference cost optimization guidance [https://docs.aws.amazon.com/sagemaker/latest/dg/inference-cost-optimization.html] 與 AWS Savings Plans types [https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項正確，因為 Savings Plan 專為可預測的基準線使用量而設計，無需重新設計應用程式即可降低成本。依據實測使用量來決定承諾額度，也符合在承諾購買方案前先以資料為依據的成本最佳化原則。
- **B.** 此選項錯誤，因為 Managed Spot Training 用於可中斷的訓練作業，而非託管持續運作的即時端點。檢查點雖有助於訓練作業從中斷中復原，但無法為全天候運作的推論提供購買模式。
- **C.** 此選項錯誤，因為 Bedrock Provisioned Throughput 適用於 Amazon Bedrock 模型調用容量，而非 SageMaker AI 端點執行個體使用量，因此無法降低現有 SageMaker AI 即時端點的成本。
- **D.** 此選項錯誤，因為該工作負載執行於受管的 SageMaker AI 端點容量，而非自行管理的 EC2 執行個體。在每個區域都承諾購買最大系列也忽略了實測基準線，可能造成不必要的支出。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是 Amazon SageMaker AI 穩定推論工作負載的成本承諾方案選擇。情境關鍵條件包括：24x7 穩定基準線用量、偶爾需調整執行個體大小（需要規格彈性），以及不更動推論應用程式架構。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** SageMaker AI Savings Plan 針對 SageMaker 運算用量提供承諾折扣，能跨執行個體大小與系列自動套用，既省錢又保留調校規格的彈性，最符合本題需求。
  - **B.** Managed Spot Training 搭配 checkpointing 用於節省可中斷的模型「訓練」成本；它無法用來託管需要穩定服務的即時推論端點。
  - **C.** Amazon Bedrock Provisioned Throughput 用於預留 Bedrock 基礎模型的吞吐量單位；本題端點運行在 SageMaker AI 上，兩者計費機制完全無關。
  - **D.** EC2 Reserved Instances 僅適用於自管 EC2 執行個體，無法折抵 SageMaker 受管執行個體費用，且按最大規格全區購買會造成資源浪費。

---

## 第 17 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家區域性雜貨合作社的分析團隊每週處理數千則顧客產品評論。團隊需要識別情緒（sentiment）、關鍵片語（key phrases）以及主要語言（dominant language），以便採購人員優先處理重複出現的問題。團隊沒有已標註的訓練資料集，且工作流程必須在數天內上線。結果不需要特定領域的文字生成或自訂分類法（custom taxonomy）。

哪種方法能以最少的開發工作量滿足這些需求？

<details>
<summary>查看英文原題</summary>

A regional grocery cooperative's analytics team processes thousands of customer product-review comments each week. The team needs to identify sentiment, key phrases, and the dominant language so merchandisers can prioritize recurring issues. The team has no labeled training dataset, and the workflow must be available within days. The results do not require domain-specific text generation or a custom taxonomy.

Which approach will meet these requirements with the LEAST development effort?

</details>

### 選項
- **A.** 使用手動標註的評論在 SageMaker AI 中訓練自訂文字分類模型。
- **B.** 使用新標註的評論在 Amazon Bedrock 中微調基礎模型，並調用該模型進行分析。
- **C.** 使用 Amazon Comprehend 受管 API 分析評論文字，並儲存擷取出的結果。 ✅ **[正確答案]**
- **D.** 在 SageMaker AI 中建置自訂 NLP 容器，並將模型部署於即時端點後方。

### 正確答案與中文解析
**正確答案**：`C`

當任務直接對應到預先訓練好的能力時，受管 AI 服務通常是最快的路徑。在此案例中，情緒分析、關鍵片語擷取與語言偵測皆屬於標準文字處理需求，因此採用受管服務能讓團隊專注於將結果整合至採購工作流程，而非建置與維運模型。

當工作負載需要生成式行為、模型自訂、實驗控制或自訂 ML 生命週期時，Amazon Bedrock 與 SageMaker AI 才是更好的選擇。微調 FM 或訓練 SageMaker AI 模型雖然能提升特定任務的貼合度，但這些選項需要資料準備、評估、部署與持續監控。一個實用的思考模型是：先選擇能滿足業務需求且複雜度最低的方案，僅在受管或預先訓練方案無法滿足品質、成本、延遲或治理要求時，才轉向自訂化。關於這些取捨的更多指引，請見 AWS Decision Guide for machine learning [https://docs.aws.amazon.com/decision-guides/latest/decision-guides/ml-guide.html] 與 Amazon Bedrock or Amazon SageMaker AI decision guide [https://docs.aws.amazon.com/decision-guides/latest/decision-guides/bedrock-or-sagemaker.html]。

**各選項官方回饋（中文）**：
- **A.** 當業務問題需要特定任務模型或自訂標籤時，在 SageMaker AI 中建立自訂模型能提供彈性。但此情境沒有已標註資料集且不需要自訂分類法，因此手動標註並訓練不會是工作量最低的方法。
- **B.** 當工作負載需要提示工程或受管服務無法提供的專屬行為時，微調基礎模型可能很有用。在此情境中，所需的文字分析屬於標準 NLP 任務，建立標註資料只會增加不必要的時間與工作量。
- **C.** Amazon Comprehend 是一項預先訓練的受管 AI 服務，適用於情緒分析、關鍵片語擷取與語言偵測等常見文字分析任務。此方法避免了模型訓練與自訂部署工作，完全符合緊迫時程與缺乏標註資料的條件。
- **D.** 當團隊需要特殊程式庫、自訂推論邏輯或對服務堆疊擁有完整控制權時，適合使用自訂容器。對於必須快速交付的標準文字分析任務，此方法會帶來可避免的維運負擔。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是「受管 AI 服務 vs. 自訂 ML/FM 方案」的架構選型原則（最小開發工作量）。情境需求為標準 NLP 任務（情緒、關鍵片語、語言偵測），限制條件為無標註資料、數天內上線且不需生成文字或自訂分類法。
- **🔍 各選項用途**：
  - **A.** 在 SageMaker AI 訓練自訂分類模型適用於需要自訂標籤體系的任務；本題無標註資料且時程緊迫，開發成本過高。
  - **B.** Amazon Bedrock 基礎模型微調適合需要專屬生成風格或複雜語意行為的場景；本題僅為標準 NLP 擷取且無標註資料，屬於過度設計。
  - **C.（✅ 正解）** Amazon Comprehend 提供開箱即用的預訓練 NLP API，原生支援情緒分析、關鍵片語擷取與主要語言偵測，無需標註資料與模型維運，開發工作量最少。
  - **D.** 在 SageMaker AI 建立自訂 NLP 容器與即時端點適用於高度客製化的推論環境；對標準文字分析而言會帶來不必要的工程與維運負擔。

---

## 第 18 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某市交通局的 AI 工程團隊使用 Amazon Bedrock Knowledge Bases 執行一個面向市民的 RAG 助理。該知識庫擷取了維護公告、公共時刻表、重複通知、歷史政策附件以及現行路線例外規則。每月檢視顯示嵌入（embedding）作業與向量資料庫（vector store）的使用量持續增加，但檢索評估顯示答案幾乎總是依賴現行路線例外規則與維護公告。團隊必須在不實質降低回答品質的前提下，減少檢索相關成本。

哪種解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A city transportation department's AI engineering team runs a customer-facing RAG assistant by using Amazon Bedrock Knowledge Bases. The knowledge base ingests maintenance bulletins, public schedules, duplicate notices, historical policy attachments, and current route exception rules. Monthly reviews show that embedding jobs and vector store usage are increasing, but retrieval evaluations show that answers almost always depend on current route exceptions and maintenance bulletins. The team must reduce retrieval-related cost without materially reducing answer quality.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 評估候選的分塊（chunking）與嵌入設定，接著僅對與檢索相關的文字建立索引，並採用增量嵌入重新整理（incremental embedding refreshes）。 ✅ **[正確答案]**
- **B.** 立即採用成本最低的嵌入模型，然後在未進行比較測試的情況下，將所有來源頁面保留在向量資料庫中。
- **C.** 增加分塊大小（chunk size）與檢索結果數量，然後將每個來源欄位都加入向量資料庫以提供更廣泛的上下文。
- **D.** 在應用程式層快取（cache）產生的答案，然後在每次內容同步時繼續重建所有嵌入。

### 正確答案與中文解析
**正確答案**：`A`

RAG 系統中的檢索成本受多項因素影響，包括嵌入生成、向量資料庫大小、向量維度、索引內容總量，以及回傳給模型的上下文數量。實務上的最佳化路徑是以評估資料集衡量檢索品質、調整分塊與嵌入選擇，並移除對回答目標工作負載沒有幫助的內容。

正確方法遵循核心取捨原則：在維持檢索相關性的同時，減少冗餘運算與儲存的向量。對未變更的文件重複產生嵌入會浪費模型資源，而索引重複或低價值內容只會增加向量資料庫成本而不會改善答案品質。Amazon Bedrock Knowledge Bases 支援連接資料來源建立知識庫並設定分塊與嵌入方式，詳見 Build a knowledge base by connecting to a data source [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build.html] 與 Chunking options for knowledge bases [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html]。檢索設定與評估應依據工作負載進行調校，可參考 Test and configure knowledge base retrieval [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html] 與 Knowledge base evaluation metrics [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項將成本降低與量測後的檢索品質對齊，而非盲目更改系統。僅索引有用內容可縮小向量資料庫規模，而僅針對變更內容重新整理嵌入則可避免對未變更文件重複執行嵌入運算。
- **B.** 未經評估就選擇最便宜的嵌入模型屬於過早最佳化，可能會降低語意檢索品質。持續索引所有來源頁面也無法解決不必要的向量儲存空間與檢索雜訊問題。
- **C.** 更大的分塊與更多的檢索結果會增加提示大小與檢索成本。加入所有來源欄位與目標背道而馳，因為索引無關內容會增加儲存空間、搜尋負擔，並在檢索上下文中引入干擾資訊。
- **D.** 回應快取可減少針對相同或相似使用者請求的重複生成，但無法最佳化檢索索引或嵌入工作負載。每次同步都重建所有嵌入會保留團隊原本需要降低的主要成本驅動因素。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是 Amazon Bedrock Knowledge Bases（RAG）的檢索與嵌入成本最佳化。關鍵情境是向量庫包含大量重複與低價值歷史文件導致嵌入與儲存成本攀升，要求在不實質影響回答品質的前提下降低檢索相關成本。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 透過評估最佳化分塊與嵌入組態，排除無關文件並改採增量嵌入更新，能同時降低向量儲存、嵌入運算成本與檢索雜訊，且以評估確保品質。
  - **B.** 未經測試就換成最便宜的嵌入模型且保留所有無用文件，既可能傷害語意檢索品質，也未消除龐大的冗餘索引成本。
  - **C.** 加大 chunk 與檢索筆數並索引所有欄位會直接推高儲存、搜尋與推論 token 成本，同時引入更多雜訊，與降本目標完全相反。
  - **D.** 應用層回應快取只能減少重複查詢的生成推論成本；每次同步全量重建嵌入並未解決題目指出的嵌入作業與向量庫成本上升問題。

---

## 第 19 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家國際航運保險公司的 AI 團隊正在 Amazon Bedrock 上建置生成式 AI（GenAI）助理。該助理必須依據每週修訂的內部準則文件回答核保人員的問題，並須以保險公司偏好的語氣草擬簡短的風險備忘錄。團隊希望避免每次準則內容變更時都要重複進行模型訓練。團隊擁有一組包含已核准問題與風險備忘錄的評估資料集。

團隊應採用哪種微調（fine-tuning）策略？

<details>
<summary>查看英文原題</summary>

An international shipping insurer's AI team is building a GenAI assistant on Amazon Bedrock. The assistant must answer underwriter questions from internal guideline documents that are revised weekly, and it must draft short risk notes in the insurer's preferred tone. The team wants to avoid recurring model training whenever the guideline content changes. The team has an evaluation dataset of approved questions and risk notes.

Which fine-tuning strategy should the team use?

</details>

### 選項
- **A.** 對每個請求都選擇可用的最大基礎模型（FM）。以包含風格規則的較長提示取代微調與檢索。
- **B.** 對變動中的準則內容使用檢索（retrieval）。僅在評估顯示提示不足以達成要求時，才針對穩定的回應風格微調 FM。 ✅ **[正確答案]**
- **C.** 使用產生的風險備忘錄範例微調 FM。僅當輸出與測試集中的固定字串完全相符時才升級（promote）該模型。
- **D.** 每週使用所有準則文件微調 FM。將微調後的模型作為營運回答與引用的唯一來源。

### 正確答案與中文解析
**正確答案**：`B`

當期望的行為相對穩定時（例如特定領域的語氣、回應結構或任務慣例），微調最為有用。對於經常變動的事實資訊，微調通常不是最佳機制，因為這些事實會被嵌入模型權重中，一旦來源內容變更就需要再次進行自訂訓練週期。

對於變動中的企業知識，採用檢索模式（例如 Amazon Bedrock Knowledge Bases）更為合適，因為應用程式可以在推論階段即時檢索最新內容。團隊仍可先利用提示或提示範本控制格式，並僅在評估結果顯示模型無法穩定產出所需風格時，才考慮進行微調。

模型升級應依據評估資料集以及正確性、相關性、完整性與安全性等指標門檻，而非完全字串比對。Amazon Bedrock 支援模型評估工作流程，可協助針對特定任務資料集比較候選模型或提示。詳見 Knowledge bases for Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html]、Customize models in Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html] 與 Model evaluation [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html]。

**各選項官方回饋（中文）**：
- **A.** 較大的模型雖能改善某些推理與語言任務，但無法自動提供最新的內部準則內容。過長的提示也會增加 token 成本，且在知識來源每週變動時難以擴展。
- **B.** 此方法將變動的事實內容與穩定的行為適應分開處理。檢索可將每週更新的準則保留在模型權重之外，而微調則可保留給語氣、風格與任務格式等持久模式，且僅在評估顯示單靠提示不足時才使用。
- **C.** 使用未經適當驗證的生成範例可能會強化錯誤或風格偏差。要求完全字串比對（exact string match）對 GenAI 而言也是薄弱的品質閘道，因為正確答案可能使用不同措辭但保留相同語意。
- **D.** 針對頻繁變動的文件進行微調，會讓每次內容更新都必須依賴另一次自訂訓練週期。當業務需求是在不重複訓練模型的情況下保持答案最新時，此方法非常不合適。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是區分 RAG（檢索增強生成）、Prompt Engineering 與 Fine-tuning（微調）的適用邊界。情境同時包含「每週變動的內部準則（動態事實）」與「固定偏好的語氣風格（穩定行為）」，且限制避免因文件變更而反覆訓練模型。
- **🔍 各選項用途**：
  - **A.** 單純選用最大模型並塞入長提示無法有效管理每週變動的大量準則文件，且會大幅增加 token 延遲與成本。
  - **B.（✅ 正解）** 以檢索（RAG）處理頻繁更新的準則知識，並以評估結果為依據，僅在提示工程無法滿足穩定語氣需求時才微調模型，是兼顧新鮮度與成本的最佳架構。
  - **C.** 以未驗證的生成樣本微調容易放大錯誤，且以固定字串完全比對（exact match）作為 GenAI 升級門檻不切實際，無法衡量語意正確性。
  - **D.** 每週以準則文件重做微調不僅成本高且缺乏可靠引用能力，更直接違反題目「避免因內容變更而反覆訓練」的限制條件。

---

## 第 20 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家醫療器材新創公司的 ML 平台團隊為設備支援入口網站維護三個小型推論工作負載。其中一個模型使用 scikit-learn、一個使用 PyTorch，另一個使用 XGBoost。應用程式會獨立調用每個模型，團隊希望在減少全天候運作（always-on）端點數量的同時，保持各框架相依性（framework dependencies）相互隔離。

團隊應採取哪項行動？

<details>
<summary>查看英文原題</summary>

A medical device startup's ML platform team maintains three small inference workloads for a device support portal. One model uses scikit-learn, one model uses PyTorch, and one model uses XGBoost. The application calls each model independently, and the team wants to keep framework dependencies isolated while reducing the number of always-on endpoints.

Which action should the team take?

</details>

### 選項
- **A.** 在單一 SageMaker AI 多模型端點（multi-model endpoint）上，對這些模型使用一個自訂的共用框架容器。
- **B.** 在單一 SageMaker AI 多容器端點（multi-container endpoint）上，對這些模型使用各自專屬框架的獨立容器。 ✅ **[正確答案]**
- **C.** 使用序列推論管線（serial inference pipeline），在單一共用 SageMaker AI 端點後方執行這些模型容器。
- **D.** 為這些模型分別使用獨立的 SageMaker AI 即時端點，並改用較小的服務執行個體類型。

### 正確答案與中文解析
**正確答案**：`B`

SageMaker AI 託管支援多種部署模式，容器的選擇應配合模型的調用方式。多容器端點（multi-container endpoint）允許在單一端點後方執行多個獨立容器，非常適合模型需要不同框架或相依性堆疊，但在維運上希望加以整合的情況。

多模型端點（multi-model endpoint）在眾多模型能共用同一服務容器時可最佳化使用率，但不適用於需要隔離 scikit-learn、PyTorch 與 XGBoost 環境的模型。序列推論管線（serial inference pipeline）是為分階段串行處理而設計，而非獨立模型調用。維護獨立的即時端點雖然簡單，但仍會保留團隊試圖縮減的全天候運作端點數量。更多關於選擇與建置 SageMaker AI 容器的指引，請見 SageMaker AI container overview and decision guidance [https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers.html]。

**各選項官方回饋（中文）**：
- **A.** 多模型端點最適合多個模型可共用相同服務容器與框架的情境。此選項無法滿足在不同容器間將不相容框架相依性隔離的需求。
- **B.** 此方法能將每個模型的框架與相依性隔離在各自的容器中，同時讓團隊將託管整合至單一端點。當獨立調用的模型需要不同的執行階段環境時，SageMaker AI 多容器端點非常適合。
- **C.** 推論管線會依序執行容器，前一步驟的輸出會成為下一步驟的輸入。此情境中的模型是獨立調用的，將它們串聯會在工作負載之間增加不必要且錯誤的相依性。
- **D.** 獨立端點雖然能維持相依性隔離，但此選項並未減少端點數量膨脹的問題。使用較小的執行個體在某些情況下或許能降低成本，但團隊仍需維護三個全天候運作的端點部署。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是區分 Amazon SageMaker AI 的多種端點整合託管模式（Multi-Model Endpoint、Multi-Container Endpoint、Serial Inference Pipeline）。關鍵需求為：三個不同框架（scikit-learn、PyTorch、XGBoost）的模型需各自隔離相依環境、可被獨立調用（direct invocation），且要減少常駐端點數量。
- **🔍 各選項用途**：
  - **A.** SageMaker Multi-Model Endpoint（MME）讓大量模型共用單一推論容器以節省成本；但無法為三個不同框架提供彼此隔離的容器執行環境。
  - **B.（✅ 正解）** SageMaker Multi-Container Endpoint（MCE）允許在單一端點上部署最多 15 個不同容器並支援直接獨立調用，完美兼顧環境隔離與減少端點數量。
  - **C.** Serial Inference Pipeline 用於將多個容器串聯成線性處理流程（如前處理→推論→後處理）；本題三個模型是獨立調用，不應串聯。
  - **D.** 為每個模型建立獨立即時端點雖可隔離環境，但並未達成題目要求「減少 always-on 端點數量」的目標。

---

## 第 21 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家線上教育平台的 ML 維運團隊執行一個 Amazon SageMaker AI 端點，用於預測學員是否會完成課程。完課標籤（completion label）會在預測數週後才取得，但團隊希望在目前的請求母體開始偏離模型驗證所用資料時獲得早期預警。團隊正在建置新的監控機制，且必須避免採用處於維護模式（maintenance mode）的服務。

哪種解決方案最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

An online education platform's ML operations team runs an Amazon SageMaker AI endpoint that predicts whether learners will complete a course. The completion label arrives weeks after prediction time, but the team wants early warning when the current request population begins to differ from the data used to validate the model. The team is building new monitoring and must avoid adopting services that are in maintenance mode.

Which solution will best meet these requirements?

</details>

### 選項
- **A.** 使用 AWS 發布的 MLflow Apps 與 Evidently AI 監控解決方案，將即時特徵分佈（live feature distributions）與驗證基準線進行比較。 ✅ **[正確答案]**
- **B.** 為 SageMaker API 活動啟用 CloudTrail Insights，以在每次部署與回滾後識別異常的端點組態變更。
- **C.** 建置具 ML 異常偵測功能的 QuickSight 儀表板，監控端點日誌中的每日預測量與平均信心分數。
- **D.** 建立新的 SageMaker Model Monitor 資料品質排程，將擷取的端點輸入與每個端點的訓練資料基準線進行比較。

### 正確答案與中文解析
**正確答案**：`A`

針對尚未取得真實標籤的生產推論流量，資料分佈漂移（data distribution drift）監控會聚焦於輸入特徵（有時也包含預測分佈），而非最終準確度。實用的監控器會保留來自訓練或驗證資料的代表性基準線，對即時請求計算統計數據，並在即時分佈偏移到足以展開調查時發出報告。AWS 針對 SageMaker Model Monitor 的文件在 Data quality monitoring [https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-data-quality.html] 與 Creating a baseline [https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-create-baseline.html] 中說明了使用基準線、擷取生產資料、報告與 CloudWatch 整合的一般模式。在此考試情境的新建專案中，課程教材指向以 MLflow Apps 與 Evidently AI 建置的 AWS 發布監控參考解決方案，因為 SageMaker Model Monitor 已處於維護模式。

CloudTrail Insights 與組態控制對於維運稽核很重要，但它們回答的是不同問題：誰變更了資源以及組態是否合規。QuickSight 可視覺化漂移指標並凸顯指標異常，但除非特徵層級的檢驗由其他系統產生，否則不應作為主要的統計漂移引擎。偵測到分佈變化後應串接儀表板與警報，引導工程師檢查上游資料管線，並在確認模型風險後進行重新訓練、重新驗證或回滾。

**各選項官方回饋（中文）**：
- **A.** 此方法符合課程教材中針對新建 SageMaker AI 監控工作的現行 AWS 發布監控模式。Evidently AI 可產生特徵分佈與漂移報告，而 MLflow 則將指標與模型上下文整合在一起，便於比較與根本原因分析。
- **B.** CloudTrail Insights 偵測的是管理寫入事件（management write events）中的異常模式，例如 API 活動激增或資源佈建變更。它不會分析推論酬載（payloads）或特徵分佈，因此無法提供資料漂移的早期預警。
- **C.** QuickSight ML 異常偵測有助於發現業務指標或儀表板量值的意外變化。然而，僅監控彙總預測量或信心分數並無法直接檢驗即時輸入特徵是否已偏離驗證基準線。
- **D.** SageMaker Model Monitor 資料品質監控旨在比較擷取的生產資料與基準線並發出漂移相關警報。然而，團隊正在建置新監控且必須避免採用維護模式的服務，因此建立新的 Model Monitor 排程違反了這項限制。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是在真實標籤延遲（delayed ground truth）的情況下進行特徵資料漂移（data drift）早期偵測，同時注意 AWS 服務的生命週期限制。題目明確要求「新建監控且不可採用處於維護模式（maintenance mode）的服務」，因此必須避開 SageMaker Model Monitor。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** AWS 發布的 MLflow Apps 搭配 Evidently AI 是目前推薦的新一代監控參考架構，可比較即時輸入特徵與驗證基準線的統計漂移並整合實驗脈絡，完全符合需求。
  - **B.** CloudTrail Insights 用於偵測 AWS 帳戶中異常的管理 API 寫入活動（資安與稽核）；它不檢查推論請求的特徵內容，無法偵測資料漂移。
  - **C.** QuickSight ML 異常偵測適用於 BI 指標趨勢分析；僅看彙總預測量與平均信心分數無法直接驗證輸入特徵分佈是否偏移。
  - **D.** SageMaker Model Monitor 雖具備資料品質漂移監控功能，但已進入維護模式，直接違反本題「避免採用維護模式服務」的明確限制。

---

## 第 22 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家保險經紀公司的資料科學團隊在 Amazon SageMaker AI 中訓練了多個版本的表格型風險模型（tabular risk model）。團隊需要一種可重複的方式來記錄超參數（hyperparameters）、純量訓練指標（scalar training metrics）、模型成品（model artifacts）與執行歷史，以便分析師比較實驗並支援稽核請求。團隊不需要檢查梯度（gradients）、激活值（activations）或權重直方圖（weight histograms）。

團隊應採取哪項行動？

<details>
<summary>查看英文原題</summary>

An insurance brokerage's data science team trains many versions of a tabular risk model in Amazon SageMaker AI. The team needs a repeatable way to record hyperparameters, scalar training metrics, model artifacts, and run history so analysts can compare experiments and support audit requests. The team does not need to inspect gradients, activations, or weight histograms.

Which action should the team take?

</details>

### 選項
- **A.** 使用 Amazon CloudWatch 監控每次執行的 CPU、GPU、記憶體、磁碟、延遲、錯誤與節流（throttling）。
- **B.** 在 SageMaker AI 上使用 MLflow，為每次執行記錄參數、純量指標、成品與模型譜系。 ✅ **[正確答案]**
- **C.** 使用 SageMaker Debugger 作為主要工具來分析張量（tensors）、訓練指標與資源瓶頸。
- **D.** 在 SageMaker AI 上使用 TensorBoard 檢查梯度、激活值、權重直方圖與訓練曲線。

### 正確答案與中文解析
**正確答案**：`B`

當工程問題屬於實驗管理（experiment management）而非底層模型除錯時，MLflow 是最佳選擇。在 SageMaker AI 訓練工作流程中，實務目標是保存每次執行的輸入與輸出——包括超參數、如損失值（loss）等純量指標、成品以及模型上下文——讓工程師日後能夠比較不同執行並重現決策。

TensorBoard 與 CloudWatch 解決的是開發生命週期中的不同環節。TensorBoard 最擅長視覺化深度學習內部狀態（如曲線、梯度、激活值與直方圖），而 CloudWatch 最擅長基礎設施與維運指標（如資源使用率與錯誤）。不應將 SageMaker Debugger 選為新的主要工作流程，因為其過去的職責現已由 MLflow、TensorBoard 與 CloudWatch 等現行工具妥善取代。更多關於在 SageMaker AI 中使用受支援框架與受管訓練環境的資訊，請見 Frameworks and languages [https://docs.aws.amazon.com/sagemaker/latest/dg/frameworks.html] 與 Pre-built SageMaker Docker images [https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers-prebuilt.html]。

**各選項官方回饋（中文）**：
- **A.** CloudWatch 適用於基礎設施指標、警報、儀表板與維運可見度。它不提供能記錄超參數、成品與模型譜系（lineage）以進行並排模型比較的實驗追蹤工作流程。
- **B.** 此選項正確，因為 SageMaker AI 上的 MLflow 專為實驗追蹤與可重現性而設。它能記錄執行層級的指標、參數、成品與模型上下文，讓團隊得以比較模型版本並保留稽核證據。
- **C.** SageMaker Debugger 因處於維護模式，已不是新建實驗追蹤工作流程的推薦前進方案。其過去的重點在於訓練行為的除錯與效能剖析，而非作為管理執行歷史、成品與稽核譜系的主要系統。
- **D.** 當團隊需要檢查深度學習工作負載的模型內部結構並視覺化訓練行為時，TensorBoard 非常有用。但此情境要求的是實驗追蹤、成品譜系與可稽核性，而非梯度或激活值分析。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是區分 ML 訓練生命週期中不同追蹤與監控工具的職責（MLflow、TensorBoard、CloudWatch、SageMaker Debugger）。情境需求為記錄超參數、純量指標、模型成品、執行歷史與稽核譜系，且明確排除深度學習內部張量／梯度檢查需求。
- **🔍 各選項用途**：
  - **A.** Amazon CloudWatch 用於監控基礎設施資源（CPU/GPU/記憶體）與系統維運指標；無法提供實驗參數、成品版本比較與模型譜系管理。
  - **B.（✅ 正解）** SageMaker AI 搭配 MLflow 是標準的實驗追蹤與治理工具，專門記錄超參數、純量指標、成品與模型譜系，最符合比較與稽核需求。
  - **C.** SageMaker Debugger 已進入維護模式，且過去主要用於張量除錯與資源剖析，不適合做為新建的實驗與稽核追蹤系統。
  - **D.** TensorBoard 主要用於視覺化深度學習內部張量（梯度、激活值、權重直方圖）；題目已明確指出不需要此類分析，且它不擅長稽核譜系管理。

---

## 第 23 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某博物館聯盟的數位典藏團隊在 Amazon Bedrock 上執行一個公開研究助理。策展人回報在修改提示（prompt revision）後，部分使用者工作階段開始出現回應緩慢或失敗的情況。團隊需要生產環境遙測資料（production telemetry），以將模型調用與請求追蹤（request traces）、token 用量、延遲、節流（throttling）及錯誤趨勢建立關聯。團隊也需要儀表板與警報以支援持續維運。

哪種解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A museum consortium's digital archives team runs a public research assistant on Amazon Bedrock. Curators report that some user sessions now return slow or failed responses after a prompt revision. The team needs production telemetry that can correlate model invocations with request traces, token use, latency, throttling, and error trends. The team also needs dashboards and alarms for ongoing operations.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 使用 CloudWatch generative AI observability 建立儀表板並針對調用、延遲、錯誤、token 與節流趨勢設定警報。 ✅ **[正確答案]**
- **B.** 使用 CloudTrail Insights 搭配 EventBridge 規則，針對應用程式帳戶中的異常管理 API 寫入活動發出警報。
- **C.** 使用 AWS Cost Explorer 報告依成本分攤標籤（cost allocation tag）預測 Bedrock 支出，並檢視每月用量異常。
- **D.** 使用 AWS Config 彙總器（aggregators），在所有應用程式區域中以儀表板呈現資源組態變更與合規歷史。

### 正確答案與中文解析
**正確答案**：`A`

GenAI 工作負載的生產監控包含多個層面。CloudWatch generative AI observability 是對應維運遙測的正確層級，涵蓋模型調用量、延遲、錯誤、節流、token 用量、追蹤記錄、儀表板與警報。這能協助 ML 工程師判斷提示或應用程式變更是否影響了生產環境的執行階段行為。詳見 CloudWatch generative AI observability overview [https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/GenAI-observability.html] 與 CloudWatch Model Invocations dashboard [https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/model-invocations.html]。

CloudTrail、AWS Config 與 Cost Explorer 各有用處，但回答的是不同的維運問題：CloudTrail 稽核 API 活動、AWS Config 追蹤資源組態與合規歷史，而 Cost Explorer 分析支出。針對模型品質、安全性或漂移問題，團隊可另外加入 Amazon Bedrock 評估或漂移偵測管線，但當使用者回報工作階段緩慢或失敗時，這些工具無法取代執行階段可觀測性的需求。

**各選項官方回饋（中文）**：
- **A.** 此選項正確，因為 CloudWatch generative AI observability 專為 GenAI 工作負載的維運可見度而設計。它支援監控調用量、延遲、錯誤、token 用量、節流、追蹤記錄與儀表板，以支援生產環境維運。
- **B.** CloudTrail Insights 有助於偵測管理 API 寫入事件中的異常模式，例如 AWS 資源變更或管理動作激增。它不提供每次調用的 GenAI 執行階段遙測資料，例如 token 用量、延遲、節流或模型請求追蹤。
- **C.** Cost Explorer 有助於分析與預測 AWS 成本與用量。它能支援成本治理，但並非透過請求追蹤、延遲、token 用量或節流指標來診斷緩慢或失敗模型工作階段的正確工具。
- **D.** AWS Config 會記錄資源組態並隨時間評估合規性。它適用於稽核組態漂移，但不會監控 GenAI 應用程式的模型調用行為或執行階段效能趨勢。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是 Amazon Bedrock 生產環境的 GenAI 執行階段可觀測性（Observability）。情境關鍵需求是在提示變更導致延遲與失敗後，需要關聯模型調用、請求追蹤（traces）、token 用量、延遲、節流與錯誤趨勢，並提供儀表板與警報。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** CloudWatch generative AI observability 專為 GenAI 應用提供執行階段遙測、請求追蹤、token/延遲/節流/錯誤指標、專屬儀表板與警報，完全切合本題需求。
  - **B.** CloudTrail Insights 監控的是帳戶管理層（control plane）API 寫入異常，無法追蹤推論執行階段的 token 用量、延遲與模型請求軌跡。
  - **C.** AWS Cost Explorer 用於財務支出分析與費用異常檢視，無法即時診斷推論失敗、節流或延遲等效能問題。
  - **D.** AWS Config 用於記錄資源組態歷史與合規性稽核，與模型推論效能監控及請求追蹤無關。

---

## 第 24 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家野生動物保育非營利組織的 ML 團隊正在準備來自自動相機（camera traps）的已標註影像資料集，以進行物種分類。資料集檔案已通過必要中繼資料（metadata）欄位與有效 S3 物件路徑的結構描述（schema）檢查。剩下的問題是數個物種外觀相似、標註人員有時意見分歧，且稀有物種必須保留在訓練集中。團隊需要在訓練前驗證資料品質，同時避免將稀有但有效的範例視為錯誤。

哪項行動最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A wildlife conservation nonprofit's ML team is preparing a labeled image dataset from camera traps for species classification. The dataset files have already passed schema checks for required metadata fields and valid S3 object paths. The remaining issue is that several species are visually similar, annotators sometimes disagree, and rare species must remain in the training set. The team needs to validate data quality before training without treating rare but valid examples as errors.

Which action will best meet these requirements?

</details>

### 選項
- **A.** 對中繼資料執行 AWS Glue crawler，使用 Athena 查詢遺漏欄位，並核准具備有效結構描述的資料列。
- **B.** 為每張影像指派多位標註人員、比較標籤一致性（label agreement）、裁決衝突，並抽查不確定的標籤。 ✅ **[正確答案]**
- **C.** 建立 AWS Glue DataBrew recipe 來重新命名欄位、轉換中繼資料型別，並匯出轉換後的資料集。
- **D.** 將低頻率物種標籤視為統計離群值（statistical outliers）予以移除，平衡其餘類別，並在縮減後的資料集上進行訓練。

### 正確答案與中文解析
**正確答案**：`B`

資料品質驗證分為兩個層面：結構有效性（structural validity）與語意可信度（semantic trustworthiness）。結構描述檢查、型別檢查與必填欄位規則可以確認記錄格式良好，但無法證明自動相機影像被標註了正確的物種。當主要風險是標註不一致或錯誤時，品質控制應採用多位標註人員、一致性檢查、分歧裁決，以及對不確定項目的針對性審查。

當問題屬於表格資料的規則型驗證（例如空值檢查、範圍檢查與資料剖析）時，AWS Glue Data Quality 與 AWS Glue DataBrew 等工具非常有價值，例如 AWS 在 AWS Glue Data Quality overview [https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html] 與 Validating data quality rules with AWS Glue DataBrew [https://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules.html] 中所述的規則型方法。在此情境中，檔案已通過結構檢查，剩下的問題是標籤品質。將稀有物種視為離群值加以刪除會降低代表性，並直接損害分類任務。

**各選項官方回饋（中文）**：
- **A.** Glue crawler 與 Athena 查詢有助於驗證中繼資料結構與發現結構描述問題，但此行動無法判斷在標註人員意見分歧時，影像是否被指派了正確的物種標籤。
- **B.** 此行動驗證的是標籤的語意品質，而不僅是中繼資料結構。比較標註人員一致性與裁決衝突有助於找出錯誤或不一致的標籤，同時保留稀有但有效的範例。
- **C.** DataBrew recipes 適用於視覺化資料準備工作，例如修改欄位與套用轉換。重新命名欄位與轉換型別並不能解決標籤分歧，也無法驗證標籤在語意上是否正確。
- **D.** 當稀有類別屬於有效且為模型目標所需的範例時，移除它們是一種反模式。此做法會降低資料集的代表性，並使模型無法學習重要的少數類別。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是區分「結構型資料驗證」與「語意／標籤品質驗證（Label Quality Control）」。情境中資料已通過 schema 檢查，真正痛點在於相似物種的人工標註分歧，且必須完整保留稀有物種（不可當作離群值刪除）。
- **🔍 各選項用途**：
  - **A.** AWS Glue Crawler 與 Athena 用於自動探索 schema 與查詢結構化缺漏欄位；無法解決影像分類的標籤語意正確性與人工標註分歧。
  - **B.（✅ 正解）** 透過多人標註、計算一致性（inter-annotator agreement）、衝突裁決與抽查，能有效提升標籤語意品質，且不會誤刪珍貴的稀有物種樣本。
  - **C.** AWS Glue DataBrew 用於視覺化的表格欄位清理與型別轉換；無法驗證影像標註內容是否正確。
  - **D.** 將低頻物種當作統計離群值刪除會破壞資料代表性，並直接違反題目「稀有物種必須保留在訓練集中」的硬性限制。

---

## 第 25 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家區域性律師事務所的知識管理團隊使用 Amazon Bedrock Knowledge Bases 執行內部研究助理。來源文件儲存在 Amazon S3 中，包含整週都會變動的法規、訴狀與政策備忘錄。律師必須在無需手動重新建立索引（manual reindexing）的情況下，取得依據新增、修改與移除文件所產生的答案。團隊也必須避免在具代表性的法律研究查詢回傳相關結果之前，將重新整理後的檢索索引暴露給使用者。

哪種解決方案能以最少的維運負擔滿足這些需求？

<details>
<summary>查看英文原題</summary>

A regional law firm's knowledge management team runs an internal research assistant by using Amazon Bedrock Knowledge Bases. The source documents are stored in Amazon S3 and include statutes, briefs, and policy memos that change throughout the week. Attorneys must receive answers based on added, modified, and removed documents without manual reindexing. The team also must avoid exposing a refreshed retrieval index until representative legal research queries return relevant results.

Which solution will meet these requirements with the LEAST operational overhead?

</details>

### 選項
- **A.** 針對每個使用者請求對現有知識庫調用兩次 RetrieveAndGenerate，比較回傳的引用來源，並僅在輸出不同時才啟動手動同步。
- **B.** 執行事件驅動（event-driven）或排程工作流程，調用 StartIngestionJob、等待完成、使用測試查詢驗證檢索結果，再升級（promote）重新整理後的知識庫。 ✅ **[正確答案]**
- **C.** 更新 Bedrock 提示範本以指示模型優先採用最新文件、發布提示版本，並延後擷取直到有人回報過時答案。
- **D.** 每次來源更新後都從完整的 S3 語料庫重建知識庫與向量資料庫，在擷取開始時就將使用者導向新索引，並封存舊索引。

### 正確答案與中文解析
**正確答案**：`B`

Amazon Bedrock Knowledge Bases 為 RAG 應用程式提供受管的檢索管線：來源文件會經過擷取、分塊、嵌入並儲存於向量資料庫，使應用程式能在推論階段檢索相關上下文。當底層文件變更時，必須先同步檢索索引，模型才能以最新內容作為回答依據。

在此情境下，實務模式是透過事件驅動或排程工作流程自動調用 StartIngestionJob 進行同步，等待擷取完成，接著執行一組固定的代表性檢索測試，確認通過後再將生產流量切換至更新後的知識庫。此作法兼顧新鮮度與可靠性：管線避免了手動重新索引，同時將檢索品質視為發布閘道（release gate），而不是假設單靠擷取完成就足夠。

當已有受管同步工作流程可用時，每次文件變更就重建整個知識庫與向量資料庫屬於維運負擔沉重的反模式。提示變更與重複檢索調用都無法修復過時的嵌入或缺少的索引項目，因為模型只能從已擷取至知識庫的內容中進行檢索。更多資訊請見 Overview of Amazon Bedrock Knowledge Bases [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html] 與 Build a knowledge base [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build.html]。

**各選項官方回饋（中文）**：
- **A.** 對同一個過時索引執行兩次檢索並不會讓助理取得來源文件的變更。此做法只會增加推論與檢索成本，同時仍依賴手動同步步驟。
- **B.** 此選項運用 Amazon Bedrock Knowledge Bases 的受管擷取能力，讓檢索索引與來源文件變更保持同步。等待擷取作業完成並在升級前驗證檢索品質，符合避免暴露未經驗證之更新索引的需求。
- **C.** 更改提示並不會更新知識庫用於檢索的嵌入或向量資料庫。延後擷取直到使用者回報過時答案，也違反了在無需手動介入下反映新增、修改與移除文件的需求。
- **D.** 每次變更就重建整個知識庫與向量資料庫，相較於受管同步作業會增加不必要的維運負擔。在擷取剛開始時就導流使用者，則會因為新索引尚未完成或驗證而暴露不完整的檢索結果。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是 Amazon Bedrock Knowledge Bases 的自動化增量同步與發布前檢索品質閘道（release gate）。關鍵需求為：自動反映 S3 文件的增刪修（免手動重索引）、維運負擔最低，以及必須先通過代表性查詢驗證才能對外提供新索引。
- **🔍 各選項用途**：
  - **A.** RetrieveAndGenerate 僅用於查詢既有索引並生成回答，重複呼叫兩次不會同步 S3 變更，還會加倍推論成本且仍需手動同步。
  - **B.（✅ 正解）** 透過事件驅動或排程自動呼叫 StartIngestionJob 執行受管增量同步，待完成並以代表性測試查詢驗證品質後再切換發布，完全滿足自動化、低維運與品質把關要求。
  - **C.** 修改提示範本無法更新向量庫中的嵌入資料，且等使用者回報過時才擷取，違反免手動介入且即時反映變更的要求。
  - **D.** 每次變更全量重建知識庫與向量庫會造成極高維運與運算成本，且在擷取尚未完成與驗證時就導流會導致使用者拿到不完整的錯誤結果。

---

## 第 26 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家農業機械製造商的 ML 團隊在 Amazon SageMaker AI 即時端點上託管一個小型 scikit-learn 模型。該模型支援提供給維修技術人員的內部診斷工具。使用量難以預測：端點可能連續數小時沒有任何請求，接著出現短暫的突發請求。每個請求都必須在技術人員等待時回傳結果，但業務上可容忍偶爾的冷啟動延遲（cold-start latency）。團隊希望在無需持續管理執行個體的情況下降低閒置容量成本。

團隊應進行哪項變更？

<details>
<summary>查看英文原題</summary>

An agricultural equipment manufacturer's ML team hosts a small scikit-learn model on an Amazon SageMaker AI real-time endpoint. The model supports an internal diagnostic tool for support technicians. Usage is unpredictable: the endpoint receives no requests for several hours, then receives short bursts of requests. Each request must return while the technician is waiting, but the business can tolerate occasional cold-start latency. The team wants to reduce idle capacity cost without managing instances continuously.

Which change should the team make?

</details>

### 選項
- **A.** 使用 SageMaker Serverless Inference 為該診斷端點部署模型。 ✅ **[正確答案]**
- **B.** 使用 SageMaker 非同步推論（asynchronous inference）為該診斷端點部署模型。
- **C.** 在技術人員輪班期間將即時端點調整為較大的執行個體類型。
- **D.** 保留即時端點，並針對技術人員的尖峰突發流量啟用自動擴展（automatic scaling）。

### 正確答案與中文解析
**正確答案**：`A`

當模型需要同步調用（synchronous invocation），但流量呈間歇性且應用程式可容忍冷啟動時，SageMaker Serverless Inference 是非常合適的選擇。該服務免除了選擇與持續運作端點執行個體的需求，直接解決為閒置即時容量付費的成本問題。

非同步推論（asynchronous inference）同樣有助於節省成本與提升可靠性，但適用於請求可排入佇列並稍後處理的工作負載。在此情境中，技術人員正在等待診斷結果，因此應用程式仍需要即時的請求與回應互動。標準即時端點生產變體的自動擴展有助於因應流量波動，但 Serverless Inference 更直接符合簡單、間歇性且可容忍冷啟動的工作負載。當真正問題是資源使用率過低時，調整為更大的執行個體屬於常見反模式，因為這是在未確認是否需要持續佈建運算資源前，就先針對尖峰突發進行過度配置。

進行容量決策時，應使推論模式與流量型態及延遲容忍度相符：持續低延遲工作負載選用即時端點、流量不均且可接受冷啟動選用 Serverless Inference、可排隊處理選用非同步推論、離線批次作業則選用 Batch Transform。詳見 AWS 指引 SageMaker AI inference cost optimization best practices [https://docs.aws.amazon.com/sagemaker/latest/dg/inference-cost-optimization.html] 與 automatic scaling for SageMaker AI hosted models [https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項正確，因為 SageMaker Serverless Inference 專為具有閒置期間與不均勻流量的工作負載而設計。它免除了持續執行端點執行個體的需求，同時仍支援可容忍冷啟動之互動式請求的同步回應。
- **B.** 此選項錯誤，因為非同步推論會將請求排入佇列並於稍後回傳結果。診斷工具需要在技術人員等待時即時回應，因此佇列式非同步模式不符合此互動模式。
- **C.** 此選項錯誤，因為改用較大的執行個體著重於尖峰效能，而非閒置容量成本。這還會增加維運排程負擔，並在端點沒有流量時進一步推高成本。
- **D.** 此選項錯誤，因為標準即時端點生產變體（production variant）的自動擴展主要用於隨流量變化調整容量。雖然推論元件（inference components）可支援縮減至零（scale-to-zero）模式，但對這個簡單情境而言，標準自動擴展無法像 Serverless Inference 那樣直接消除閒置容量成本並免除執行個體管理。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是依據流量模式、互動方式與延遲容忍度選擇 Amazon SageMaker AI 推論選項。情境關鍵條件為：小型模型、長時間閒置伴隨短暫突發流量、需要同步回應（技術人員在線上等待）、可容忍冷啟動，且希望消除閒置成本與執行個體管理負擔。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** SageMaker Serverless Inference 支援同步推論並依實際使用量計費，免管理執行個體且自動處理閒置期，專為可容忍冷啟動的間歇性流量設計，最契合本題。
  - **B.** SageMaker Asynchronous Inference 透過內部佇列非同步處理大型酬載或長處理時間請求，不適合需要當場等待回傳的互動式診斷工具。
  - **C.** 在輪班期間擴大即時端點規格不僅增加維運管理，還會大幅增加數小時無流量時的閒置成本，與降本目標背道而馳。
  - **D.** 標準即時端點的 Auto Scaling 仍需維持基礎執行個體管理與閒置成本（無法直接像 Serverless Inference 一樣免管執行個體並零閒置費）。

---

## 第 27 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某體育媒體網路的資料營運團隊每週都會在 Amazon S3 中收到來自廣告合作夥伴的 CSV 檔案。商業分析師需要以互動方式清理欄位名稱、標準化資料型態、將已儲存的轉換步驟序列套用到每週交付的檔案，並將轉換後的檔案寫回 Amazon S3。該團隊希望撰寫最少的自訂程式碼，且不想管理叢集。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A sports media network's data operations team receives weekly CSV files in Amazon S3 from advertising partners. Business analysts need to interactively clean column names, standardize data types, apply a saved sequence of transformations to each weekly delivery, and write the transformed files back to Amazon S3. The team wants the least custom code and does not want to manage clusters.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 使用 AWS Glue DataBrew 建立可重複使用的 recipe，每週執行一次 recipe job，並將清理後的輸出寫入 Amazon S3。 ✅ **[正確答案]**
- **B.** 使用 SageMaker Data Wrangler 在流程中將匯出的資料進行分詞（tokenize），啟動處理作業，並將特徵儲存到 Feature Store 中。
- **C.** 使用 AWS Glue Studio 撰寫自訂 PySpark 作業，每週執行一次 ETL 作業，並將整理後的輸出寫入 Amazon S3。
- **D.** 在 Amazon EMR 上使用 Spark，於 EMR 筆記本中清理檔案、提交依序執行的步驟，並將結果寫入 Amazon S3。

### 正確答案與中文解析
**正確答案**：`A`

AWS Glue DataBrew 非常適合此情境，因為它是一款視覺化資料準備工具，無需撰寫轉換程式碼即可清理並標準化大型資料集。分析師可以建立 recipe（即已儲存的轉換步驟序列），然後執行 recipe job 將相同的資料準備邏輯套用到新的輸入資料，並將輸出寫入 Amazon S3。當工作內容是可重複的資料清理（data wrangling），而非自訂分散式應用程式開發時，此模式特別實用。

當工程師需要對 Spark ETL 邏輯、關聯（joins）、自訂程式碼或大規模處理工作流程擁有更高控制權時，AWS Glue Studio 與 Amazon EMR 上的 Spark 會是更佳選擇。這些服務雖然也能轉換資料，但會帶來超出本題需求的額外工程負擔。SageMaker Data Wrangler 同樣是有效的轉換工具，特別適合 ML 特徵工程與模型準備流程，但該選項中進行分詞並儲存至 Feature Store 的做法不符合每週表格資料清理流程的需求。更多資訊請參閱 Creating and using AWS Glue DataBrew recipes [https://docs.aws.amazon.com/databrew/latest/dg/recipes.html] 與 Creating recipe jobs in AWS Glue DataBrew [https://docs.aws.amazon.com/databrew/latest/dg/jobs.recipe.html]。

**各選項官方回饋（中文）**：
- **A.** AWS Glue DataBrew 專為視覺化資料準備而設計，支援由多個轉換步驟組成的可重複使用 recipe。DataBrew recipe job 可以將這些步驟套用到資料集，並將轉換後的輸出寫入 Amazon S3，能以最少的自訂程式碼滿足分析師的工作流程。
- **B.** SageMaker Data Wrangler 可用於清理、轉換 ML 工作流程的資料並進行特徵工程。但此選項提出的分詞處理與 Feature Store 儲存方式，與套用一般表格資料清理步驟並將轉換後的合作夥伴檔案寫回 Amazon S3 的需求不符。
- **C.** AWS Glue Studio 是無伺服器 Spark ETL 工作流程的有效工具，包含視覺化作業開發功能。然而，撰寫自訂 PySpark 作業並不是最能滿足「由分析師主導的互動式準備且最少自訂程式碼」需求的方案。
- **D.** Amazon EMR 上的 Spark 適用於大規模分散式處理與互動式分析。但此方法需要管理 EMR 叢集容量，且相較於視覺化 recipe 工作流程需要更多工程投入，因此較不符合營運限制。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查在無伺服器且最少自訂程式碼的前提下，選擇適合商業分析師使用的視覺化資料清理與重複套用轉換工具。關鍵需求包括：互動式清理 CSV 欄位與資料型態、儲存並每週重複套用轉換步驟、輸出回 S3，且不管理叢集。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** AWS Glue DataBrew 提供無程式碼的視覺化資料清理介面與可重複執行的 recipe job，無需管理叢集，完全符合商業分析師每週清理 CSV 並寫回 S3 的需求。
  - **B.** SageMaker Data Wrangler 偏向 ML 特徵工程與前處理流程，且此選項將資料分詞並存入 Feature Store，偏離了單純表格清理並輸出回 S3 的需求。
  - **C.** AWS Glue Studio 適合開發無伺服器 Spark ETL 作業，但撰寫自訂 PySpark 程式碼不符合「最少自訂程式碼」與分析師互動式操作的限制。
  - **D.** Amazon EMR 上的 Spark 適用於大規模客製化分散式運算，但需要管理叢集與較多工程開發，違反不管理叢集與低程式碼的條件。

---

## 第 28 題｜複選題（選 2 項）
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某製藥研究團隊的 ML 工程師正在微調（fine-tune）一個基礎模型（foundation model），以回答關於臨床試驗計畫書的問題。目前的正式環境模型也能摘要已發表的學術論文，且使用者在更新後仍需要這項能力。團隊希望建立一個自動化的模型升級（promotion）流程，以降低新微調模型喪失重要既有行為的風險。

團隊應採取哪兩項行動？（選擇兩項）

<details>
<summary>查看英文原題</summary>

A pharmaceutical research group's ML engineering team fine-tunes a foundation model to answer questions about clinical trial protocols. The current production model also summarizes published research papers, and users still need that capability after the update. The team wants an automated promotion process that reduces the risk of the new fine-tuned model losing important existing behavior.

Which actions should the team take? (Select TWO)

</details>

### 選項
- **A.** 設定 CI/CD 品質閘門（quality gates），將評估分數與驗收門檻進行比較，並阻擋顯著的效能退化（regressions）。 ✅ **[正確答案]**
- **B.** 當新任務的驗證損失（validation loss）改善時便升級候選模型，並在部署後監控端點延遲（latency）與錯誤指標。
- **C.** 透過精確字串比對（exact string matching）將每個候選回應與先前核准的回應比較，並拒絕語意相同但措辭不同的變更。
- **D.** 在微調期間從評估資料集中移除舊任務的提示詞（prompts），並僅針對當前任務最佳化驗收標準。
- **E.** 在升級前，使用同時包含保留的舊任務與新任務提示詞的評估資料集來測試每個候選模型版本。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`A, E`

災難性遺忘（catastrophic forgetting）是一種模型開發風險，指針對新能力進行訓練或微調時，導致模型在先前學過的能力上效能下降。實務上的緩解措施是將每個候選模型都放在同時涵蓋新任務與必須保留之既有行為的評估資料集上進行測試。

在 CI/CD 工作流程中，品質閘門應比較評估分數與驗收門檻，而不是要求精確字串比對。生成式模型對同樣正確的答案可能會產出不同措辭，因此測試應著重於正確性、完整性、相關性、安全性及特定任務品質等指標，而非逐位元組（byte-for-byte）完全一致。

部署後的營運監控依然重要，但延遲、錯誤、CPU 或 GPU 使用率等基礎設施指標無法揭露模型是否遺忘了舊任務。同樣地，僅靠新微調任務的較低驗證損失是不夠的，驗證與評估流程必須涵蓋不可退化的既有能力。SageMaker AI 關於訓練與驗證曲線的指南 [https://docs.aws.amazon.com/sagemaker/latest/dg/train-valid-curve.html] 說明了利用驗證表現推論泛化能力的廣義原則，這與此處透過回歸測試確保保留既有模型行為的思維一致。

**各選項官方回饋（中文）**：
- **A.** 這項行動將模型評估轉化為自動化的發布控制，而非一次性的人工檢查。以門檻為基礎的閘門非常適合生成式 AI，因為語意正確的回應在措辭上可能有所不同，但仍能滿足正確性、完整性、相關性與安全性的預期標準。
- **B.** 新微調任務的驗證損失改善並不能證明原有的能力獲得保留。延遲與錯誤指標雖然是實用的營運訊號，但無法衡量模型是否仍能正確摘要研究論文。
- **C.** 精確輸出比對對生成式模型來說過於脆弱，因為許多正確答案可以有不同的表達方式。這種做法可能會阻擋無害的變更，同時卻遺漏更深層的品質問題，例如推理不完整或不安全的內容。
- **D.** 從評估中移除舊任務會導致在發布前難以偵測災難性遺忘（catastrophic forgetting）。只專注於新任務可能會產出在狹隘測試中表現良好，卻在使用者仍依賴的既有行為上退化的模型。
- **E.** 這項行動有助於偵測災難性遺忘，因為候選模型同時接受了必須保留的既有能力與新訓練任務的測試。如果模型只在新的臨床試驗提示詞上表現良好，此評估能在部署前揭露原有論文摘要行為已經退化。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查微調基礎模型（FM）時如何防範「災難性遺忘（catastrophic forgetting）」，並建立自動化的 CI/CD 模型發布品質把關機制。關鍵在於評估集必須同時涵蓋新舊任務，且自動化品質閘門應採用適合生成式 AI 的評分門檻，而非嚴格字串比對。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** CI/CD 品質閘門透過評估指標門檻自動阻擋效能退化，能兼顧生成式 AI 回應多樣性與自動化發布安全，符合本題需求。
  - **B.** 驗證損失與基礎設施監控（延遲、錯誤率）僅反映新任務收斂與系統健康度，無法偵測舊有論文摘要能力的退化，因此不適用。
  - **C.** 精確字串比對適用於確定性輸出測試，但對措辭多變的生成式模型過於嚴苛且容易誤殺正確回答，不適合此情境。
  - **D.** 從評估集中移除舊任務提示詞會完全掩蓋災難性遺忘問題，與保留既有功能的目標背道而馳。
  - **E.（✅ 正解）** 在升級前以涵蓋新舊任務的回歸評估集測試候選模型，能直接驗證舊有論文摘要功能是否退化，是防範災難性遺忘的核心做法。

---

## 第 29 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某區域航空公司的營收最佳化團隊正在為自訂的 PyTorch 需求預測模型設定 Amazon SageMaker AI 自動模型調校（automatic model tuning）。訓練腳本已能接收超參數作為引數並回報驗證準確率（validation accuracy）指標。審查人員需要在數個月後比較每一次調校試驗（tuning trial），包括超參數值、驗證指標與模型成品（model artifact），且不依賴筆記本（notebook）歷史紀錄。

ML 工程師應採取哪一項額外行動？

<details>
<summary>查看英文原題</summary>

A regional airline's revenue optimization team is configuring Amazon SageMaker AI automatic model tuning for a custom PyTorch demand-forecasting model. The training script already accepts hyperparameters as arguments and reports a validation accuracy metric. Reviewers need to compare every tuning trial months later, including the hyperparameter values, the validation metric, and the model artifact, without relying on notebook history.

Which additional action should the ML engineer take?

</details>

### 選項
- **A.** 在調校完成後，僅將最終選定的超參數與模型成品儲存至 S3 的 README 檔案中。
- **B.** 使用 SageMaker Debugger 擷取梯度與權重直方圖，以便日後比較所有調校試驗。
- **C.** 將每次調校試驗的參數、驗證指標與模型成品記錄至 SageMaker AI with MLflow。 ✅ **[正確答案]**
- **D.** 僅將調校作業的 CPU、GPU、記憶體、磁碟與限流（throttling）指標發佈至 Amazon CloudWatch。

### 正確答案與中文解析
**正確答案**：`C`

SageMaker AI 中的自動模型調校（Automatic model tuning, AMT）會以不同的超參數值執行多個訓練作業，並使用目標指標（objective metric）進行評估。調校服務能協助自動化搜尋過程，但實務上的 ML 工程工作流程還需要持久的實驗紀錄，讓團隊在調校作業完成後能比較各試驗結果。關於 AMT 工作流程背景，請參閱 Perform automatic model tuning with SageMaker AI [https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning.html]。

SageMaker AI with MLflow 非常適合此稽核與比較需求，因為它能追蹤每次執行的參數、指標與成品。在超參數最佳化（HPO）中，每次試驗都是一次候選實驗，保留超參數值、驗證指標與模型成品有助於審查人員理解為何選定某個模型，並在日後重現結果。

CloudWatch 對於系統與訓練基礎設施訊號（如資源使用率與錯誤）仍然重要，但這些指標無法取代實驗追蹤。SageMaker Debugger 類型的張量（tensor）檢查不適合新建的 HPO 紀錄保存需求，而僅在 S3 筆記中記錄最終模型的值則會遺失比較所有候選模型所需的依據。

**各選項官方回饋（中文）**：
- **A.** 儲存最終選定的設定雖可記錄勝出的模型，但並未保存所有試驗的完整結果。審查人員需要比較每一次候選執行紀錄，只記錄最終結果會遺失重要脈絡。
- **B.** 梯度與權重資訊有助於診斷模型訓練行為，但並非日後比較超參數試驗所需的主要紀錄。此外，SageMaker Debugger 目前處於維護模式，因此不是新建實驗追蹤工作流程的首選方案。
- **C.** 此行動保留了審查人員進行重現性驗證、比較與稽核所需的資訊。SageMaker AI with MLflow 能跨訓練執行追蹤實驗參數、純量指標與成品，非常符合超參數調校工作流程的需求。
- **D.** CloudWatch 適用於基礎設施可視性、警示以及排解訓練期間的資源瓶頸。然而，基礎設施指標不會保存審查人員比較調校試驗所需的模型超參數、驗證分數與模型成品。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查在 SageMaker AI 自動模型調校（HPO）中進行長期實驗追蹤（experiment tracking）與可稽核性的最佳實務。核心需求是脫離筆記本歷史紀錄，持久保存每次調校試驗的超參數、驗證指標與模型成品以便數月後比較。
- **🔍 各選項用途**：
  - **A.** 手動將最終設定寫入 S3 README 只能記錄單一勝出模型，缺乏完整的試驗比較與自動化稽核能力，不符合需求。
  - **B.** SageMaker Debugger 主要用於監控訓練張量（梯度、權重）以除錯模型收斂問題，且已進入維護模式，並非實驗管理與試驗比較工具。
  - **C.（✅ 正解）** SageMaker AI with MLflow 是託管的實驗追蹤服務，能完整記錄每次試驗的超參數、指標與模型成品並支援長期比較，完全契合本題需求。
  - **D.** Amazon CloudWatch 負責收集系統與硬體資源指標（如 GPU、記憶體、限流），無法保存模型超參數與模型成品，不能取代實驗追蹤。

---

## 第 30 題｜複選題（選 2 項）
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某機器人模擬實驗室使用 Amazon SageMaker AI 訓練視覺導航模型。該團隊有一個已存放在共享檔案系統中的訓練資料集，且必須在 VPC 內的多次重複訓練作業中持續可用。此外，團隊還有另一個短期訓練活動，需要為單一可用區域（single-AZ）工作負載提供極高吞吐量與低延遲的檔案系統。

團隊應使用哪兩種儲存設定？（選擇兩項）

<details>
<summary>查看英文原題</summary>

A robotics simulation lab trains visual navigation models by using Amazon SageMaker AI. The team has one training dataset that already resides in a shared file system and must remain available across repeated training jobs in a VPC. The team has another short-term training campaign that needs a file system with very high throughput and low latency for a single-AZ workload.

Which storage configurations should the team use? (Select TWO)

</details>

### 選項
- **A.** 針對 VPC 中的共享 POSIX 資料集，將 Amazon EFS 掛載至訓練作業。 ✅ **[正確答案]**
- **B.** 將兩個資料集都儲存在附加的 EBS 磁碟區上，並在作業啟動後附加磁碟區。
- **C.** 針對高吞吐量的單一可用區域（single-AZ）訓練活動，使用 Amazon FSx for Lustre。 ✅ **[正確答案]**
- **D.** 對兩個資料集都使用 S3 File mode，讓每個作業將所有檔案複製到本機儲存空間。
- **E.** 對共享 POSIX 資料集使用 S3 Pipe mode，讓作業能夠就地（in place）更新檔案。

### 正確答案與中文解析
**正確答案**：`A, C`

SageMaker AI 訓練可根據資料結構及訓練程式碼存取資料的方式，採用不同的儲存方案。當資料已位於共享 POSIX 檔案系統中且訓練作業在 VPC 內執行時，Amazon EFS 是非常合適的選擇。而對於需要極高吞吐量與低延遲的效能敏感型檔案工作負載（特別是可使用單一可用區域檔案系統時），Amazon FSx for Lustre 則更為適用。

S3 輸入模式解決的是不同類型的問題。File mode 會將物件從 Amazon S3 複製到訓練容器，操作簡單但對大型資料集而言可能延遲啟動時間，且不提供共享檔案系統語意。Pipe mode 則是從 S3 串流資料，能減少本機儲存需求，但它本質上仍是 S3 串流模式而非掛載式共享檔案系統。如需選擇 S3 輸入模式、EFS 與 FSx for Lustre 用於 SageMaker AI 訓練工作負載的更多指引，請參閱 Best practices for accessing training data [https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data-best-practices.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項正確，因為當訓練資料已存放在 EFS 中且訓練作業需要從 VPC 進行檔案系統存取時，Amazon EFS 是合適的選擇。EFS 提供可獨立於任何單一訓練作業而持久存在的共享檔案系統。
- **B.** 此選項不正確，因為任意 EBS 磁碟區並不適合這些 SageMaker AI 訓練資料存取模式。它既無法滿足多次作業共享檔案系統的需求，也無法為短期訓練活動提供高效能檔案系統。
- **C.** 此選項正確，因為 Amazon FSx for Lustre 專為需要極高吞吐量、高 IOPS 與低延遲的高效能檔案工作負載而設計。它非常適合在單一可用區域中執行的臨時、對效能敏感的 SageMaker AI 訓練工作負載。
- **D.** 此選項不正確，因為 S3 File mode 會在訓練前將資料從 Amazon S3 複製到訓練容器的本機儲存空間。這種方法無法為已存放在共享檔案系統中的資料集保留共享檔案系統的存取模式。
- **E.** 此選項不正確，因為 Pipe mode 是將訓練資料從 Amazon S3 串流（stream）至訓練容器。它並未提供可供多次訓練作業重複使用的掛載式共享 POSIX 檔案系統。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查為 Amazon SageMaker AI 訓練作業選擇適當的檔案系統儲存方案。核心情境包含兩個不同需求：一是 VPC 內跨多次訓練重複使用的既有共享 POSIX 檔案系統，二是單一 AZ、短期且需極高吞吐量與低延遲的高效能訓練檔案系統。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon EFS 提供全託管、持久且可在 VPC 內跨多個訓練作業共享的 POSIX 檔案系統，符合第一個長期共享資料集的需求。
  - **B.** Amazon EBS 屬於區塊儲存，不適合在 SageMaker 訓練作業啟動後動態附加作為多作業共享或極高吞吐量的分散式檔案系統。
  - **C.（✅ 正解）** Amazon FSx for Lustre 是專為高效能運算與 ML 訓練設計的平行檔案系統，提供極高吞吐量與低延遲，完美符合第二個短期 single-AZ 高效能訓練需求。
  - **D.** S3 File mode 會將整個資料集下載到訓練容器本機，既無法直接沿用共享 POSIX 檔案系統，也不適合追求極低啟動與讀取延遲的高效能訓練。
  - **E.** S3 Pipe mode 僅支援從 S3 單向串流讀取資料，不提供掛載式 POSIX 檔案系統，也無法讓作業就地更新檔案。

---

## 第 31 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某市大眾運輸局的分析團隊每晚會在 Amazon S3 中收到寬表格格式的 CSV 搭乘人次資料。團隊使用 Amazon Athena 查詢資料，並在 Amazon QuickSight 中視覺化結果。大多數查詢會依服務日期（service date）與路線（route）篩選，接著從數年的歷史資料中讀取少數幾個欄位。該團隊希望在繼續使用 Amazon S3 作為資料湖的同時，降低 Athena 查詢成本並提升查詢效能。

哪個解決方案最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A municipal transit authority's analytics team receives nightly ridership extracts as wide CSV files in Amazon S3. The team queries the data with Amazon Athena and visualizes the results in Amazon QuickSight. Most queries filter by service date and route, then read a small subset of columns across several years of history. The team wants to reduce Athena query cost and improve query performance while continuing to use Amazon S3 as the data lake.

Which solution will best meet these requirements?

</details>

### 選項
- **A.** 在 Amazon S3 中以 GZIP 壓縮 CSV 檔案，並在壓縮後的前綴（prefix）上建立 Athena 資料表。
- **B.** 使用 AWS Glue 將 Amazon S3 中的 CSV 檔案轉換為 Apache Parquet，並依服務日期進行分區（partition）。 ✅ **[正確答案]**
- **C.** 將 CSV 檔案載入長期執行的 Amazon EMR 叢集上的 HDFS，並使用 Spark SQL 查詢資料。
- **D.** 使用 AWS Glue 將 Amazon S3 中的 CSV 檔案轉換為換行分隔的 JSON（newline-delimited JSON），並依服務日期進行分區。

### 正確答案與中文解析
**正確答案**：`B`

對於 Athena 工作負載而言，Amazon S3 中檔案的實體儲存格式是影響成本與效能的關鍵決策。Athena 依據掃描的資料量計費，因此當使用者通常只需讀取少數欄位時，寬表格 CSV 格式效率極低。Apache Parquet 與 ORC 屬於欄式（columnar）格式，分析引擎可以跳過無關的欄位，而不必讀取每一整列資料。

AWS Glue 是合適的託管 ETL 服務，可將批次資料從 CSV 轉換為欄式格式並寫回 Amazon S3。依頻繁篩選的欄位（如服務日期）對輸出進行分區，能為 Athena 提供另一種在掃描前裁剪資料的方式。JSON 與壓縮 CSV 雖仍是有效的資料擷取格式，但不及 Parquet 或 ORC 適合此查詢存取模式。更多資訊請參閱 Use columnar storage formats in Athena [https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html] 與 AWS Glue for Spark data format options [https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-format.html]。

**各選項官方回饋（中文）**：
- **A.** 壓縮可以減少儲存空間並可能降低掃描的位元組數。然而，維持 CSV 格式無法解決查詢只需從寬表格紀錄中讀取少數欄位的存取模式問題。
- **B.** 此選項正確，因為 Parquet 是一種欄式（columnar）格式，能讓 Athena 僅讀取查詢所需的欄位。依服務日期分區可在使用日期篩選時進一步減少掃描的資料量，進而降低成本並提升效能。
- **C.** Spark SQL 雖能查詢大型資料集，但此選項增加了叢集管理負擔，且將主要查詢路徑移離了既有的 S3 資料湖。HDFS 儲存空間與 EMR 叢集生命週期綁定，因此不適合本情境中的長期歷史資料。
- **D.** JSON 適用於半結構化資料，且分區有助於依日期篩選資料。但 JSON 並非欄式格式，因此 Athena 無法在寬表格分析查詢中獲得同等的欄位裁剪（column-pruning）效益。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查在 S3 資料湖上最佳化 Amazon Athena 查詢效能與成本的經典做法。由於查詢為寬表格且多數依日期篩選、只讀取少數欄位，最佳策略是轉換為欄式格式（Parquet/ORC）以實現欄位裁剪，並依篩選鍵分區以減少掃描資料量。
- **🔍 各選項用途**：
  - **A.** GZIP 壓縮 CSV 雖能縮小檔案體積，但仍屬列式（row-based）儲存，查詢時依然必須掃描整列的所有無關欄位，最佳化效果有限。
  - **B.（✅ 正解）** 透過 AWS Glue 轉為 Apache Parquet（欄式格式）並依服務日期分區，能同時達到欄位裁剪與分區裁剪，大幅降低 Athena 掃描量與成本，並保留 S3 資料湖架構。
  - **C.** 將資料移至 Amazon EMR 的 HDFS 會偏離 S3 資料湖架構，並帶來長期維運叢集的成本與資料持久性風險，不符合需求。
  - **D.** 換行分隔 JSON 雖然配合分區可依日期過濾，但同樣不是欄式格式，且解析開銷大，無法針對寬表格只讀取少數欄位進行最佳化。

---

## 第 32 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某大學圖書館的 AI 平台團隊執行一項會呼叫 Amazon Bedrock 的文件摘要服務。該服務執行於私有子網路中的 Amazon ECS 任務（tasks）。這些摘要 ECS 任務使用專屬的安全性群組（security group），且該群組未附加至任何其他工作負載。共享 VPC 中已設有啟用私有 DNS 的 Amazon Bedrock 介面 VPC 端點（interface VPC endpoint）。VPC 中同時還執行著多個無關的分析工作負載。資安團隊要求在網路層級進行隔離，確保只有摘要任務能連線至該 Bedrock 端點。

ML 工程師應為該端點使用哪種安全性群組設定？

<details>
<summary>查看英文原題</summary>

A university library's AI platform team runs a document summarization service that invokes Amazon Bedrock. The service runs on Amazon ECS tasks in private subnets. The summarization ECS tasks use a dedicated security group that is not attached to any other workload. The shared VPC already has an interface VPC endpoint for Amazon Bedrock with private DNS enabled. Several unrelated analytics workloads also run in the VPC. The security team requires network-level isolation so only the summarization tasks can connect to the Bedrock endpoint.

Which security group configuration should the ML engineer use for the endpoint?

</details>

### 選項
- **A.** 附加專屬的端點安全性群組，僅允許來自 ECS 任務安全性群組的 HTTPS 傳入流量。 ✅ **[正確答案]**
- **B.** 將預設 VPC 安全性群組附加至該端點，並保留其自我參照（self-referencing）傳入規則為啟用狀態。
- **C.** 附加專屬的端點安全性群組，允許來自整個私有子網路 CIDR 範圍的 HTTPS 傳入流量。
- **D.** 附加允許來自 0.0.0.0/0 的 HTTPS 傳入流量的端點安全性群組，並仰賴私有 DNS。

### 正確答案與中文解析
**正確答案**：`A`

對於介面 VPC 端點而言，端點由選定子網路中的彈性網路介面（ENI）所代表，並透過安全性群組控制哪些用戶端可以連線至這些端點介面。在共享 VPC 中，最乾淨的網路隔離模式是為端點附加專屬的安全性群組，並僅允許來自應用程式工作負載安全性群組的 TCP 443 傳入流量。

安全性群組參照比子網路 CIDR 規則更精確，因為它是依據工作負載所附加的安全性群組身分來授權，而不是信任整個位址範圍內的所有資源。安全性群組是有狀態的（stateful），因此已建立連線的回傳流量會自動獲得允許。私有 DNS 與 AWS PrivateLink 能讓 Bedrock API 流量保持在 AWS 私有網路上，但它們本身不會限制 VPC 中哪些工作負載可以使用該端點。

使用預設安全性群組或允許 0.0.0.0/0 會削弱隔離邊界並違反最小權限原則。更多資訊請參閱 Use interface VPC endpoints with Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html] 與 Control traffic to your AWS resources using security groups [https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html]。

**各選項官方回饋（中文）**：
- **A.** 此設定運用安全性群組參照（security group referencing），僅允許預期的目標工作負載連線至介面端點。它在網路層實踐了最小權限原則，無需依賴寬鬆的 CIDR 範圍或公網連線。
- **B.** 在共享 VPC 中，預設安全性群組並非良好的隔離邊界，因為無關的工作負載也可能使用它。保留寬鬆的預設行為比為端點建立專屬安全性群組來得不安全。
- **C.** 此設定會允許私有子網路範圍內的任何資源存取該端點。本題需求是將存取隔離至摘要任務，而非所有剛好使用相同私有位址空間的工作負載。
- **D.** 允許所有 IPv4 位址的傳入流量是過於寬鬆的網路規則，違反最小權限原則。私有 DNS 協助用戶端將服務名稱解析為 VPC 端點，但不能取代嚴格的安全性群組規則。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查在共享 VPC 中透過介面 VPC 端點（PrivateLink）存取 Amazon Bedrock 時的網路最小權限隔離設計。核心在於利用「安全性群組參照（security group referencing）」將端點傳入流量嚴格限制在特定 ECS 任務的專屬安全性群組。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 為端點建立專屬安全性群組並僅允許來源為 ECS 任務安全性群組的 HTTPS（TCP 443）流量，是最精確且符合最小權限的網路隔離做法。
  - **B.** VPC 預設安全性群組常被同一個共享 VPC 內的其他無關資源共用，無法確保只有摘要服務能存取端點。
  - **C.** 開放整個私有子網路 CIDR 範圍會讓同一子網路中無關的分析工作負載也能連線至 Bedrock 端點，隔離粒度過粗。
  - **D.** 允許 0.0.0.0/0 違反最小權限原則，且私有 DNS 僅負責名稱解析，並不具備存取控制或網路隔離功能。

---

## 第 33 題｜複選題（選 2 項）
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某製造業品質檢測團隊使用 AWS CodePipeline，將電腦視覺模型從 GitHub 儲存庫升級至測試與正式環境。團隊要求每個環境都能將相同的編排（orchestration）工作流程作為基礎設施進行佈建。該工作流程必須協調 SageMaker AI 模型部署步驟，並在先前的工作流程狀態完成前阻止後續步驟執行。團隊希望避免在 Lambda 函式或 shell 腳本中撰寫自訂輪詢（polling）程式碼。

ML 工程師應採取哪兩項行動來滿足這些需求？（選擇兩項）

<details>
<summary>查看英文原題</summary>

A manufacturing quality inspection team uses AWS CodePipeline to promote computer vision models from a GitHub repository into test and production. The team needs each environment to provision the same orchestration workflow as infrastructure. The workflow must coordinate SageMaker AI model deployment steps and prevent later steps from running until prior workflow states have completed. The team wants to avoid custom polling code in Lambda functions or shell scripts.

Which TWO actions should the ML engineer take to meet these requirements?

</details>

### 選項
- **A.** 在 AWS CodeBuild 中執行 SageMaker AI CLI 指令，並加入 shell 迴圈來輪詢每個作業的狀態。
- **B.** 將端點執行個體設定儲存於 Amazon Bedrock Prompt Management，並在部署時讀取。
- **C.** 使用 Step Functions 服務整合（service integrations）來協調 SageMaker AI 工作流程任務。 ✅ **[正確答案]**
- **D.** 建立 SageMaker AI 筆記本生命週期腳本（notebook lifecycle scripts），在使用者啟動時建置端點。
- **E.** 在 AWS CloudFormation 或 AWS SAM 範本中定義 Step Functions 狀態機（state machine）。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`C, E`

在此發布流程中，編排層應被視為可部署的成品（artifact）。Step Functions 狀態機可以定義在基礎設施即程式碼（IaC）範本中，因此能透過 CodePipeline 將相同的工作流程定義升級至各個環境，無需手動重新建立。AWS 文件在 Developing workflows with Step Functions [https://docs.aws.amazon.com/step-functions/latest/dg/developing-workflows.html] 中說明了工作流程定義如何融入 CloudFormation 與 AWS SAM 範本。

當工作流程需要協調 SageMaker AI 部署任務時，Step Functions 也比自訂腳本更為合適。託管服務整合讓狀態機可直接從工作流程狀態呼叫 SageMaker AI 操作，同時在工作流程定義中保留狀態管理、重試、失敗路徑與步驟順序。工程師應針對每項 SageMaker AI 操作選擇文件記載的整合行為，而非假設所有操作都具有相同的阻塞（blocking）行為。關於託管整合選項，請參閱 Connect Step Functions to SageMaker AI [https://docs.aws.amazon.com/step-functions/latest/dg/connect-sagemaker.html]。

使用 CodeBuild shell 迴圈或 Lambda 輪詢在簡單原型中雖可行，但在此需求下屬於營運反模式，因為團隊明確希望避免維護輪詢程式碼。筆記本生命週期腳本是為筆記本啟動行為而設計，並非受控的發布編排機制。Prompt Management 屬於生成式 AI 的提示詞成品生命週期管理，與 SageMaker AI 端點的運算資源佈建無關。

**各選項官方回饋（中文）**：
- **A.** 此選項不正確，因為它會產生團隊想避免的自訂輪詢邏輯。CodeBuild 雖能在管線中執行指令，但以 shell 腳本進行編排比採用具服務整合功能的託管工作流程更難維護。
- **B.** 此選項不正確，因為 Prompt Management 是用於管理可重複使用且具版本控制的提示詞，而非用於佈建 SageMaker AI 端點運算資源。它無法編排長時間執行的 SageMaker AI 部署作業。
- **C.** 此選項正確，因為 Step Functions 可以將 SageMaker AI 操作作為託管的工作流程狀態進行編排。ML 工程師應依據文件說明為每項操作使用對應的整合行為，而不是在 Lambda 函式或 shell 腳本中維護自訂輪詢邏輯。
- **D.** 此選項不正確，因為筆記本生命週期腳本是與筆記本環境啟動綁定的，並非可重複的正式環境編排工具。它不是協調測試與正式環境部署步驟的正確機制。
- **E.** 此選項正確，因為工作流程本身可作為基礎設施進行佈建，而不必在每個環境中手動建立。將狀態機定義保留在基礎設施即程式碼（IaC）範本中，有助於透過發布管線進行可重複的部署。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查在 MLOps CI/CD 發布流程中，以基礎設施即程式碼（IaC）佈建工作流程並以託管方式編排 SageMaker AI 部署步驟。關鍵限制是「跨環境可重複佈建」與「避免撰寫自訂輪詢程式碼」。
- **🔍 各選項用途**：
  - **A.** 在 CodeBuild 中寫 shell 迴圈輪詢作業狀態屬於自訂輪詢程式碼，維護成本高且直接違反題目限制。
  - **B.** Amazon Bedrock Prompt Management 用於版本化管理生成式 AI 提示詞，與 SageMaker 端點基礎設施設定及部署編排無關。
  - **C.（✅ 正解）** AWS Step Functions 服務整合提供原生狀態管理與步驟相依控制，能直接協調 SageMaker AI 任務而無需撰寫 Lambda 或 shell 輪詢程式碼。
  - **D.** SageMaker 筆記本生命週期腳本用於自訂開發環境啟動設定，不適合用於測試與正式環境的自動化部署編排。
  - **E.（✅ 正解）** 使用 CloudFormation 或 AWS SAM 範本定義 Step Functions 狀態機，可將編排工作流程納入 IaC，確保測試與正式環境能透過 CodePipeline 一致佈建。

---

## 第 34 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某信用合作社的 AI 工程團隊維護一個 Amazon Bedrock 代理程式（agent），協助員工回答會員服務問題。該代理程式使用編排指令（orchestration instructions）、AWS Lambda 工具與知識庫（knowledge base）。團隊希望建立一個自動化管線，僅在固定的生成式 AI 回歸測試套件（regression test suite）通過後，才將代理程式變更從測試環境升級至正式環境。正式環境應用程式必須呼叫穩定的目標，且回復（rollback）時不得要求重建代理程式套件或重新部署用戶端應用程式。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A credit union's AI engineering team maintains an Amazon Bedrock agent that helps employees answer member service questions. The agent uses orchestration instructions, AWS Lambda tools, and a knowledge base. The team wants an automated pipeline to promote agent changes from testing to production only after a fixed GenAI regression test suite passes. Production applications must invoke a stable target, and rollback must not require rebuilding the agent package or redeploying client applications.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 在管線中建立新的代理程式版本（version），測試該版本，並在核准後重新指向正式環境別名（alias）。 ✅ **[正確答案]**
- **B.** 僅透過管線升級具版本控制的提示詞範本，維持代理程式草稿（draft）為啟用狀態，並重複使用現有工具。
- **C.** 在管線中建立新的代理程式版本，在用戶端中寫死（hardcode）其版本 ID，並透過重新部署用戶端來進行回復。
- **D.** 在管線中更新代理程式草稿，以正式環境流量進行測試，並讓用戶端持續呼叫該草稿。

### 正確答案與中文解析
**正確答案**：`A`

AI 部署管線需要管理的不僅僅是應用程式原始碼。對於代理程式（agent）應用程式而言，代理程式版本（versions）與別名（aliases）就如同提示詞版本、模型版本與檢索設定一樣，都是部署成品。CI/CD 工作流程可以建立或準備候選版本，針對該候選版本執行固定的生成式 AI 回歸資料集測試，並僅在品質閘門通過時才升級發布。

別名能為正式環境的呼叫端提供穩定的呼叫目標，同時讓底層版本在該目標背後切換。這種設計將用戶端應用程式與發布識別碼解耦，因此升級與回復都只需變更別名關聯，而不必重建代理程式或重新部署每個呼叫端。直接更新草稿代理程式是受控升級的反模式，因為未完成的變更可能會混入正式環境行為中。

相同的核心思維適用於所有 ML 與生成式 AI 部署：為不可變（immutable）成品建立版本、在升級前完成測試，並在核准後才移動穩定的正式環境指標。關於 Amazon Bedrock 代理程式，請參閱 Deploy an Amazon Bedrock agent [https://docs.aws.amazon.com/bedrock/latest/userguide/deploy-agent.html] 與 Create and manage Amazon Bedrock agent aliases [https://docs.aws.amazon.com/bedrock/latest/userguide/deploy-agent-proc.html]。

**各選項官方回饋（中文）**：
- **A.** 此方法將代理程式設定視為具版本控制的部署成品，並在升級前驗證候選版本。正式環境別名為用戶端應用程式提供穩定的目標，可切換至核准的新版本，或切回先前版本以進行回復。
- **B.** 提示詞範本固然是重要的 AI 成品，但發布內容也可能包含代理程式指令、工具與檢索設定的變更。維持代理程式草稿為啟用狀態無法為完整的代理程式設定提供版本化升級與回復能力。
- **C.** 建立新版本有助於區隔發布，但在用戶端應用程式中寫死版本 ID 會提高部署耦合度。如此一來回復就需要重新部署用戶端，違反了「不得重新部署用戶端應用程式」的需求。
- **D.** 直接更新草稿無法提供與進行中變更隔離的穩定正式環境目標。在核准前就以正式環境流量進行測試，也與「僅在回歸測試通過後才升級」的需求衝突。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon Bedrock Agents 的 CI/CD 版本管理與安全發布/回復機制。核心設計模式是將整個代理程式設定打包為不可變版本（version）進行回歸測試，再透過別名（alias）提供穩定的呼叫端點，使升級與回復皆無需異動用戶端。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 建立不可變的代理程式版本進行測試，通過後切換正式環境別名指向，既能隔離測試與正式環境，又能透過重新指向別名快速回復而不必重新部署用戶端。
  - **B.** 僅版本化提示詞範本而直接使用草稿（draft），會遺漏代理程式指令、Lambda 工具與知識庫設定的變更管控，無法完整回復。
  - **C.** 在用戶端寫死版本 ID 會造成高度耦合，每次升級或回復都必須重新部署用戶端，直接違反題目要求。
  - **D.** 讓正式環境用戶端直接呼叫草稿並以正式流量測試，會將未驗證的變更直接暴露給正式使用者，缺乏隔離與品質把關。

---

## 第 35 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某海運物流公司的 ML 團隊正在準備客戶支援逐字稿，以微調一個用於分派港口延誤案件的文字分類器。原始文字包含大小寫混雜、標點符號雜訊、航運縮寫以及描述危險貨物延誤的罕見片語。在早期實驗中，團隊發現相似片語的 token 數量不一致，且對罕見延誤類型的分派效果不佳。團隊希望在不改變範例原意的情況下改善訓練資料。

團隊應採用哪種前處理方法？

<details>
<summary>查看英文原題</summary>

A maritime logistics firm's ML team is preparing customer support transcripts to fine-tune a text classifier that routes port delay cases. The raw text contains mixed case, punctuation noise, shipping acronyms, and rare phrases that describe hazardous cargo delays. In early experiments, the team sees inconsistent token counts for similar phrases and poor routing for rare delay types. The team wants to improve the training data without changing the intended meaning of examples.

Which preprocessing approach should the team use?

</details>

### 選項
- **A.** 使用通用單字分割器（generic word splitter）對工單文字進行分詞，移除不常見的縮寫，並僅使用剩餘的常見片語進行訓練。
- **B.** 將每個領域術語轉換為廣義同義詞，複製常見的工單範例，並移除包含罕見措辭的紀錄。
- **C.** 略過工單文字的標準化（normalization），增加最大上下文長度（maximum context length），並仰賴模型自行學習拼寫變化。
- **D.** 標準化文字、使用目標模型的分詞器（tokenizer）進行分詞，並加入涵蓋專業術語與罕見延誤片語的領域特定範例。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

進階文字前處理應在保留原意的前提下，使訓練資料更具一致性與代表性。標準化（normalization，例如轉為小寫與處理多餘字元）能減少表面上的變異。分詞（tokenization）應與模型或前處理管線保持一致，因為字詞級（word-level）、子詞級（subword-level）與模型專用的分詞器會產生不同的 token 數量與輸入表示。

當重要案例樣本不足時，特別是正式環境工作負載包含專業術語、縮寫或罕見措辭時，領域特定資料擴增非常有用。目標並非將領域特色改寫掉，而是新增或調整範例，讓模型見到它在正式環境中必須處理的術語與情境。移除罕見詞彙、過度擬合常見片語或仰賴更大的上下文視窗，都無法修正訓練覆蓋率不足的問題。

Amazon SageMaker Data Wrangler 包含文字特徵化與自訂轉換功能，可用於前處理階段，請參閱 SageMaker Data Wrangler transforms [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html]。對於微調資料，準備好的範例也必須符合模型客製化工作流程的格式要求（例如適用的 JSONL prompt/completion 或對話紀錄），詳見 Prepare datasets for model customization [https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html]。

**各選項官方回饋（中文）**：
- **A.** 通用單字分割器產生的表示方式可能與模型實際使用的分詞器（tokenizer）不同。移除不常見的縮寫與罕見片語，會丟棄分類器辨識危險貨物及其他低頻延誤類別所需的關鍵領域訊號。
- **B.** 將精確的領域術語替換為廣義同義詞可能會改變範例原意，並掩蓋重要的分派訊號。複製常見範例並移除罕見措辭會使資料集更無法代表正式環境的工作負載。
- **C.** 增加上下文長度無法解決雜亂的大小寫、標點符號或分詞不一致的問題。仰賴模型從有限範例中自行學習本可避免的變化屬於反模式，因為這會浪費訓練容量並可能降低泛化能力。
- **D.** 此方法同時解決了資料表示品質與資料集覆蓋率的問題。標準化能減少不必要的變化，使用目標模型的分詞器能讓 token 數量與輸入表示更可預測，而領域特定資料擴增（augmentation）則能在不改變原意的前提下，協助分類器學習罕見但重要的片語。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 NLP 分類模型微調前的文字前處理與資料覆蓋最佳實務。針對大小寫與標點雜訊、token 數不一致以及罕見關鍵片語（如危險貨物延誤）辨識不佳的問題，應結合文字標準化、對齊模型分詞器以及保留原意的領域特定資料擴增。
- **🔍 各選項用途**：
  - **A.** 通用單字分割器與模型實際分詞器不匹配，且刪除不常見縮寫與罕見片語會直接移除關鍵的延誤分類訊號，不適合此情境。
  - **B.** 將專業術語替換成廣義同義詞會扭曲原意，複製常見樣本並刪除罕見措辭更會惡化對罕見延誤類別的辨識能力。
  - **C.** 拉大上下文長度只能容納更長輸入，無法解決文字雜訊、分詞不一致與罕見類別樣本不足的根本問題。
  - **D.（✅ 正解）** 文字標準化可消除表面雜訊，使用模型專屬分詞器可統一 token 計算，而補充領域特定範例則能在不改變原意下強化罕見延誤片語的學習。

---

## 第 36 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某居家照護機構的 ML 團隊正在為多模態傷口檢傷分類模型準備訓練資料集。每筆範例都包含數值型生命徵象量測、護理師筆記與傷口照片，並附有臨床醫師指定的序數型（ordinal）嚴重程度分級。團隊將病患年齡層儲存為一個分面（facet）。在訓練之前，團隊必須針對資料集的每個模態切片（modality-specific slice），識別某一年齡層的嚴重程度分級分佈是否在累積分佈（cumulative distribution）的任何位置與另一年齡層產生分離。接著，團隊必須在不改變紀錄臨床意義的情況下改善資料集。

哪種方法能滿足這些需求？

<details>
<summary>查看英文原題</summary>

An in-home care provider's ML team is preparing a training dataset for a multimodal wound-triage model. Each example includes numeric vital-sign measurements, nurse notes, and wound photos, with an ordinal severity grade assigned by clinicians. The team stores patient age band as a facet. Before training, the team must identify whether the severity-grade distribution for one age band separates from another age band anywhere across the cumulative distribution for each modality-specific slice of the dataset. The team must then improve the dataset without altering the clinical meaning of the records.

Which approach will meet these requirements?

</details>

### 選項
- **A.** 針對每個年齡層計算護理師筆記與生成的照片說明之間的 BERTScore，然後在比較模態切片數量前移除低相似度範例。
- **B.** 將嚴重程度分級二元化後計算標籤比例差異（Difference in Proportions of Labels），接著針對每個年齡層比較與模態切片對不利範例進行過採樣（oversample）。
- **C.** 透過計算合併資料集中的年齡層紀錄數來計算類別不平衡（Class Imbalance），然後複製數量較少的範例，直到每個年齡層與模態切片的總數相等。
- **D.** 針對每個年齡層與模態切片計算 Kolmogorov-Smirnov 指標，然後在差異較高處加入有效樣本或保留領域意義的資料擴增。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

不同的偏差指標（bias metrics）回答不同的問題，因此選擇指標必須與欲測試的分佈問題相符。類別不平衡（Class Imbalance, CI）關注的是紀錄筆數；標籤比例差異（Difference in Proportions of Labels, DPL）關注的是有利結果比例的差異，通常需先將標籤縮減為二元分類框架。

Kolmogorov-Smirnov（KS）指標更符合比較累積分佈並找出不同分面值之間最大分離程度的需求。在多模態資料集中，ML 工程師應在相關的數值、文字與影像切片上一致地套用所選指標，避免某一模態掩蓋了另一模態的分佈問題。

改善資料集時應保留原有意義。對於文字與影像而言，這可以包括保留領域意義的資料擴增，或有針對性地收集額外有效範例；而草率的複製或任意過濾只會讓資料集表面上看起來平衡，卻無助於提升泛化能力。

AWS 在 Amazon SageMaker 偏差指標文件 [https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html] 中記載了常見的訓練前偏差指標，包括 Class Imbalance、Difference in Proportions of Labels 與 Kolmogorov-Smirnov。考試中的重要判斷力不僅在於認識指標名稱，更在於將各指標與資料準備工作流程需要偵測的偏差模式正確配對。

**各選項官方回饋（中文）**：
- **A.** BERTScore 衡量的是生成文字與參考文字之間的語意相似度。它並非用於比較不同分面值結果分佈的訓練前偏差（pre-training bias）指標，且移除低相似度紀錄可能會引入額外的抽樣偏差。
- **B.** 標籤比例差異衡量的是不同分面值之間有利結果的不平衡程度。將序數型嚴重程度分級二元化會遺失分佈資訊，因此此方法無法滿足在累積分佈任意位置找出分離程度的需求。
- **C.** 類別不平衡用於識別某個分面值的紀錄數是否少於另一個。它不會衡量嚴重程度分級分佈的差異，且單純複製紀錄可能會增加過擬合（overfitting）風險，而無法真正提升代表性。
- **D.** 當團隊需要識別不同分面值之間分佈的最大分離程度時，Kolmogorov-Smirnov 指標非常合適。加入有效樣本或保留領域意義的資料擴增，可以在不改變紀錄原有臨床意義的前提下改善資料覆蓋率。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon SageMaker Clarify 訓練前資料偏差指標（pre-training bias metrics）的選用，以及不扭曲臨床意義的資料改善方法。題目明確要求偵測序數標籤在不同年齡層的「累積分佈任意位置的最大分離」，這正是 Kolmogorov-Smirnov（KS）指標的定義。
- **🔍 各選項用途**：
  - **A.** BERTScore 是衡量生成文字與參考文字語意相似度的 NLP 評估指標，並非偏差指標，且任意刪除低相似度紀錄可能造成新的抽樣偏差。
  - **B.** Difference in Proportions of Labels（DPL）衡量二元有利標籤的比例差異，將序數分級二元化會丟失完整累積分佈的資訊，不符需求。
  - **C.** Class Imbalance（CI）僅比較各分面的樣本數量多寡，未衡量標籤分佈差異；單純複製樣本也容易導致過擬合。
  - **D.（✅ 正解）** Kolmogorov-Smirnov（KS）指標專門衡量兩個分面累積分佈之間的最大距離（分離度），搭配補充有效樣本或保義擴增，完全符合多模態偏差偵測與改善要求。

---

## 第 37 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某專業保險公司的自動化團隊正在為理賠專員部署一個 Amazon Bedrock AgentCore 代理程式。該代理程式必須透過呼叫現有的內部 REST API 來查詢理賠狀態與準備金金額。這些 API 已經具備 OpenAPI 定義，團隊希望代理程式能夠自動探索可用的操作並呼叫正確的操作，而不必為每個 API 建置 Lambda 包裝函式（wrapper），也不必在應用程式中加入路由程式碼。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A specialty insurance carrier's automation team is deploying an Amazon Bedrock AgentCore agent for claims adjusters. The agent must check claim status and reserve amounts by calling existing internal REST APIs. The APIs already have OpenAPI definitions, and the team wants the agent to discover the available operations and invoke the right one without building a Lambda wrapper for each API or adding routing code to the application.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 從 OpenAPI 定義建立 Bedrock 知識庫（knowledge base）。設定代理程式從該知識庫檢索 API 路由。
- **B.** 使用 OpenAPI 定義設定具 REST API 目標的 AgentCore Gateway。透過 MCP 將代理程式連接至該閘道。 ✅ **[正確答案]**
- **C.** 將 OpenAPI 定義儲存於 Bedrock Prompt Management。為理賠識別碼與 API 名稱設定提示詞變數。
- **D.** 為每個 REST API 建立獨立的 Lambda 包裝函式。設定應用程式將每個理賠專員的請求路由至選定的包裝函式。

### 正確答案與中文解析
**正確答案**：`B`

AgentCore Gateway 旨在為代理程式提供託管方式來存取工具與資源。在此情境中，現有的 REST API 已經具備 OpenAPI 定義，因此實務做法是從這些定義設定 API 型的閘道目標，並讓 AgentCore 代理程式透過 MCP（Model Context Protocol）進行存取。

重要的核心觀念在於：提示詞可以告訴基礎模型何時該使用工具，但工具本身仍需要結構化介面。Gateway 提供了這層介面，使代理程式能夠列出並呼叫工具，而不是將 API 描述當作普通文字處理。API 結構描述（schema）協助定義操作與參數，而 MCP 則提供代理程式與這些工具互動的通訊模式。

知識庫適用於代理程式需要檢索文件上下文以進行 RAG 的情境，而非對理賠系統執行操作。Prompt Management 協助團隊版本化管理可重複使用的提示詞與變體，但提示詞變數不能取代工具執行層。當需要自訂程式碼時，Lambda 包裝函式固然有效，但不符合本題避免包裝函式與自訂路由的目標。

更多資訊請參閱 Create an AgentCore Gateway [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-create.html]、Use an AgentCore Gateway through MCP [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-using.html] 與 Create and configure Amazon Bedrock agents [https://docs.aws.amazon.com/bedrock/latest/userguide/agents-create.html]。

**各選項官方回饋（中文）**：
- **A.** 知識庫透過檢索相關上下文來支援檢索增強生成（RAG）回應，但並不提供用於呼叫 REST API 操作的託管工具執行層。
- **B.** 此選項將 AgentCore Gateway 作為工具的託管進入點，並透過 MCP 將 REST API 操作公開給代理程式。OpenAPI 定義可描述 API 目標，讓代理程式直接利用工具中繼資料，而無需仰賴自訂應用程式路由。
- **C.** Prompt Management 適合儲存、版本化並重複使用帶有變數的提示詞，但無法將 REST API 公開為可呼叫的工具，也不提供代理程式執行所需的工具通訊協定。
- **D.** 在某些代理程式設計中可使用 Lambda 包裝函式實作工具，但此做法會為每個 API 增加額外的包裝函式，並且依賴應用程式路由程式碼，這正是本情境明確希望避免的。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查如何透過 Amazon Bedrock AgentCore Gateway 與 MCP（Model Context Protocol）將現有具 OpenAPI 定義的 REST API 暴露給代理程式探索與呼叫。核心限制是免去逐一撰寫 Lambda wrapper 及應用程式路由程式碼。
- **🔍 各選項用途**：
  - **A.** Bedrock Knowledge Base 用於 RAG 文件檢索提供文本上下文，無法作為結構化的 API 工具呼叫執行層。
  - **B.（✅ 正解）** AgentCore Gateway 可直接依據 OpenAPI 定義建立 REST API 目標，並透過 MCP 讓代理程式自動探索與呼叫工具，無需 Lambda 包裝或自訂路由，完全符合需求。
  - **C.** Bedrock Prompt Management 用於提示詞版本管理與變數替換，無法執行 REST API 呼叫或提供工具探索協定。
  - **D.** 為每個 API 建置 Lambda 包裝函式並由應用程式路由，會增加大量維護負擔，且直接違反題目明確避免的要求。

---

## 第 38 題｜複選題（選 2 項）
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某博物館典藏部門的數位保存團隊使用 Amazon Bedrock Knowledge Bases 搭配存放在 Amazon S3 的文件，為內部研究助理提供支援。策展人員整天都會新增、修訂與移除展覽筆記。使用者回報更新後仍收到過時的答案，且隨著館藏增長，每晚的完整重建（full rebuild）已開始超出維護視窗。團隊需要一個可擴展的更新（refresh）流程，且僅在更新成功後才將知識庫視為已更新。

團隊應採取哪兩項行動？（選擇兩項）

<details>
<summary>查看英文原題</summary>

A museum archive's digital preservation team uses Amazon Bedrock Knowledge Bases with documents stored in Amazon S3 for an internal research assistant. Curators add, revise, and remove exhibit notes throughout the day. Users report stale answers after updates, and the nightly full rebuild is beginning to exceed the maintenance window as the collection grows. The team needs a scalable refresh process that treats the knowledge base as updated only after the refresh is successful.

Which actions should the team take? (Select TWO.)

</details>

### 選項
- **A.** 使用事件驅動（event-driven）或排程工作流程，針對知識庫資料來源觸發 StartIngestionJob。 ✅ **[正確答案]**
- **B.** 提高嵌入向量維度（embedding vector dimension），並在更新期間繼續提供先前的知識庫服務。
- **C.** 針對變更的檔案更新 S3 物件標籤（object tags），並仰賴檢索機制自動找到新的文件版本。
- **D.** 在推廣（promote）更新後的知識庫前，驗證擷取作業（ingestion job）已完成並確認檢索品質。 ✅ **[正確答案]**
- **E.** 每次來源內容變更後，重新建置向量儲存庫（vector store）並為所有來源文件重新產生嵌入向量。

### 正確答案與中文解析
**正確答案**：`A, D`

對於 RAG 應用程式而言，檢索層與來源文件儲存區是彼此獨立的系統。Amazon Bedrock Knowledge Bases 會擷取來源內容、進行前處理與切塊（chunk）、使用嵌入模型產生嵌入向量，並將向量存入向量儲存庫。當來源文件變更時，在同步或擷取作業更新索引表示之前，檢索索引就會變得過時。

具擴展性的做法是透過自動化流程（在來源內容變更時或依符合更新頻率的排程）觸發知識庫資料來源的 StartIngestionJob。只有在擷取作業成功完成，且團隊驗證代表性查詢的檢索品質達標後，才應將更新視為完成。Amazon Bedrock 文件在 Sync your data source with your Amazon Bedrock knowledge base [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html] 中說明了知識庫資料來源的擷取與同步行為。

每次變更就重建整個向量儲存庫對持續成長的館藏來說是反模式，因為它會針對未變更的內容重複執行嵌入運算。增加向量維度屬於嵌入表示與成本的調校選擇，而非修復過時索引的方法。S3 物件標籤在某些管線中可作為中繼資料使用，但僅加上標籤並不會促使知識庫擷取變更內容或更新向量。

**各選項官方回饋（中文）**：
- **A.** 此選項正確，因為來源文件變更後，知識庫的檢索索引必須同步更新。StartIngestionJob 可以重新整理知識庫資料來源並處理文件變更，無需每次重新建立整個架構。
- **B.** 此選項不正確，因為增加向量維度並不會同步已變更、新增或刪除的來源文件。較大的向量還可能增加儲存與處理成本，卻無法解決檢索結果過時的問題。
- **C.** 此選項不正確，因為變更 S3 物件標籤不會更新知識庫所使用的嵌入向量（embeddings）或向量索引。檢索仰賴的是已擷取至知識庫中的索引區塊（chunks）與中繼資料，而非僅依賴 S3 儲存貯體的當前狀態。
- **D.** 此選項正確，因為不能僅因 Amazon S3 中的來源檔案已變更就認定更新成功。團隊應先確認擷取作業已完成，並驗證檢索能回傳預期內容，再依賴更新後的知識庫。
- **E.** 此選項不正確，因為每次更新都重建整個向量儲存庫在館藏成長時不具擴展性。相較於增量同步流程，完整重建會大幅增加擷取時間與嵌入運算成本。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon Bedrock Knowledge Bases 在來源文件頻繁異動時的可擴展同步更新與驗證機制。核心觀念是透過事件驅動或排程自動觸發 `StartIngestionJob` 進行增量同步，並在確認作業完成與檢索品質達標後才認定更新成功。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** `StartIngestionJob` API 可自動增量同步 S3 資料來源的新增、修改與刪除，解決過時回答與全量重建超時的問題，完全符合需求。
  - **B.** 提高嵌入向量維度僅改變向量表達能力與儲存成本，完全不會觸發資料同步，無法解決內容過時問題。
  - **C.** 更新 S3 物件標籤不會自動重建向量索引，知識庫檢索仍會讀到舊的索引區塊。
  - **D.（✅ 正解）** 在視為更新完成前驗證擷取作業狀態與檢索品質，能直接滿足「僅在更新成功後才視為已更新」的可靠性需求。
  - **E.** 每次異動都全量重建向量儲存庫與重新產生所有嵌入向量，成本高昂且在資料量成長時無法擴展。

---

## 第 39 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某線上二手交易平台的信任與安全團隊會在商品上架前審查賣家上傳的商品照片。團隊需要識別包含禁止視覺內容的影像，並驗證照片中確實呈現相關的實體物品。團隊希望使用託管的 AWS AI 服務，並將自訂 ML 開發降至最低。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

An online resale marketplace's trust and safety team reviews seller-uploaded product photos before listings go live. The team needs to identify images that contain prohibited visual content and verify that the photos show relevant physical items. The team wants to use a managed AWS AI service with the least custom ML development.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 使用 Amazon Textract 從上傳的影像檔案中擷取文字與表格。
- **B.** 使用 Amazon Comprehend 偵測商品描述中的實體（entities）與情緒（sentiment）。
- **C.** 使用 Amazon Rekognition 分析上傳的影像以偵測物體與不安全內容。 ✅ **[正確答案]**
- **D.** 使用 Amazon Transcribe 將商品音訊片段轉換為可搜尋的文字。

### 正確答案與中文解析
**正確答案**：`C`

選擇 AWS 託管 AI 服務的實用方法是先辨識輸入模態（input modality）與業務任務。商品照片屬於影像輸入，而任務則是視覺內容審核（moderation）與物體偵測（object detection）。Amazon Rekognition 是這些選項中的託管電腦視覺服務，因此當團隊希望以最少自訂 ML 開發獲得預訓練影像分析能力時，它是最合適的選擇。

Amazon Textract、Amazon Comprehend 與 Amazon Transcribe 解決的是不同類別的問題。Textract 專注於文件理解，Comprehend 專注於文字的 NLP 洞察，而 Transcribe 則專注於語音轉文字。關於物體、場景、文字、人臉與不安全內容偵測等影像及影片分析能力，請參閱 Amazon Rekognition Developer Guide overview [https://docs.aws.amazon.com/rekognition/latest/dg/what-is.html]。

**各選項官方回饋（中文）**：
- **A.** Amazon Textract 專為從文件（包含表單與表格）中擷取文字與結構化資料而設計。它並非用於偵測禁止視覺內容或辨識商品照片中物體的合適服務。
- **B.** Amazon Comprehend 提供文字的自然語言處理洞察，例如實體、關鍵片語、個人識別資訊（PII）與情緒分析。它不分析影像像素，因此無法驗證商品照片或偵測不安全的視覺內容。
- **C.** Amazon Rekognition 是一款用於影像與影片分析的託管 AI 服務。它能分析視覺內容中的物體、場景、概念與不安全內容，無需建置自訂電腦視覺模型即可滿足審查商品照片的需求。
- **D.** Amazon Transcribe 可將音訊中的語音轉換為文字，適用於批次或串流轉錄工作流程。本題需求是審查上傳的影像，因此語音辨識服務不符合視覺分析需求。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查依據輸入資料模態（影像）與任務類型（不安全視覺內容審核與物體辨識），挑選免自訂開發的 AWS 託管 AI 服務。核心判斷點在於區分視覺、文件、文字與語音四大類託管 AI 服務。
- **🔍 各選項用途**：
  - **A.** Amazon Textract 專攻文件 OCR 與表單、表格結構化擷取，不具備商品物體偵測與違規視覺內容審核功能。
  - **B.** Amazon Comprehend 是文字自然語言處理（NLP）服務，用於實體與情緒分析，無法處理影像資料。
  - **C.（✅ 正解）** Amazon Rekognition 提供預訓練的影像與影片分析能力，內建內容審核（不安全內容偵測）與標籤/物體偵測，無需自訂訓練即可滿足需求。
  - **D.** Amazon Transcribe 是語音轉文字（ASR）服務，僅處理音訊資料，不適用於審查商品照片。

---

## 第 40 題｜複選題（選 2 項）
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家全國性連鎖藥局的 ML 平台團隊將處方需求特徵以每日夜間產出的 Parquet 檔案儲存在 Amazon S3 中。團隊已經建立了一個 Amazon SageMaker Feature Store 特徵群組（feature group），用來在訓練工作與模型之間共享這些特徵。團隊希望在資料轉換後，從 S3 資料進行批次擷取（batch ingestion），並且不希望為了這項夜間工作負載建置自訂的逐列串流生產者（row-by-row streaming producer）。

團隊應該採用哪兩種擷取方式？

<details>
<summary>查看英文原題</summary>

A national pharmacy chain's ML platform team keeps prescription demand features in nightly Parquet files in Amazon S3. The team has already created an Amazon SageMaker Feature Store feature group for sharing those features across training jobs and models. The team wants batch ingestion from the S3 data after transformation. The team does not want to build a custom row-by-row streaming producer for this nightly workload.

Which TWO ingestion approaches should the team use?

</details>

### 選項
- **A.** 在 SageMaker Processing 或 Amazon EMR 上執行 Spark 批次工作，轉換 S3 檔案並將紀錄寫入 Feature Store 特徵群組。 ✅ **[正確答案]**
- **B.** 撰寫自訂腳本掃描每個夜間檔案，對每一列呼叫 PutRecord，並以串流生產者的方式管理重試機制。
- **C.** 為該 S3 前綴建立 AWS Glue crawler，並依靠 Data Catalog 資料表將紀錄載入 Feature Store 特徵群組。
- **D.** 設定 Amazon Data Firehose 來轉換紀錄，並直接將 Feature Store 特徵群組作為目的地進行傳送。
- **E.** 使用 SageMaker Data Wrangler 讀取 S3 匯出檔案、轉換特徵，並將資料集擷取至 Feature Store 特徵群組。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`A, E`

Amazon SageMaker Feature Store 支援串流與批次兩種方式將特徵紀錄寫入特徵群組。針對每日夜間的 S3 資料集，實務上的選擇是使用能讀取檔案、將欄位轉換為模型可用特徵，再將準備好的紀錄寫入特徵群組的批次工具。

當團隊希望使用具備內建轉換功能且可直接匯入 Feature Store 的受管資料準備工作流程時，SageMaker Data Wrangler 非常合適。而當特徵工程邏輯需要對大型檔案進行分散式處理時，在 SageMaker Processing 或 Amazon EMR 上執行 Spark 工作則是良好的選擇。

當團隊明確希望避免自訂串流生產者時，對每一列個別呼叫 PutRecord 的串流 API 模式並不適合排定的夜間批次載入。同樣地，AWS Glue crawler 與 AWS Glue Data Catalog 有助於描述資料，但中繼資料探索不等於擷取特徵紀錄。Amazon Data Firehose 雖是受管傳送服務，但 Feature Store 特徵群組並非其原生的直接傳送目的地。

更多資訊請參閱 Ingest data into Feature Store [https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-ingest-data.html] 與 Set up batch ingestion using the Spark connector [https://docs.aws.amazon.com/sagemaker/latest/dg/batch-ingestion-spark-connector-setup.html]。

**各選項官方回饋（中文）**：
- **A.** 此方式正確，因為 Spark 非常適合對 S3 中的資料進行大規模批次轉換。基於 Spark 的批次擷取工作可以準備特徵值並將其寫入目標特徵群組，而無須建立串流生產者。
- **B.** 此方式不正確，因為它對夜間批次工作負載採用了逐列串流擷取模式。PutRecord 適用於串流紀錄，但題目明確要求避免建置與維運這類自訂生產者。
- **C.** 此方式不正確，因為 AWS Glue crawler 的用途是探索結構描述（schema）並在 AWS Glue Data Catalog 中建立中繼資料。目錄中繼資料能讓資料更易於查詢，但並不會將特徵紀錄擷取至 Feature Store 特徵群組。
- **D.** 此方式不正確，因為 Amazon Data Firehose 並未提供可直接寫入 SageMaker Feature Store 特徵群組的原生傳送目的地。Data Firehose 適用於受管傳送至 S3、Redshift、OpenSearch、HTTP 端點與合作夥伴目的地等目標。
- **E.** 此方式正確，因為 SageMaker Data Wrangler 可用於特徵準備並擷取至 SageMaker Feature Store。由於來源資料已儲存於 S3 且在擷取前需要轉換，這非常符合批次工作流程。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon SageMaker Feature Store 的批次擷取（batch ingestion）模式。情境關鍵需求是將 S3 中的夜間 Parquet 檔案進行特徵轉換後批次匯入既有特徵群組，且明確限制「不建置自訂的逐列串流生產者」。因此應選擇原生支援轉換與批次寫入 Feature Store 的受管工具或分散式批次運算方式。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** SageMaker Processing / Amazon EMR 搭配 Spark connector 用於大規模分散式資料轉換與批次寫入 Feature Store，完全符合本題夜間批次轉換與擷取需求。
  - **B.** PutRecord API 用於即時或串流逐筆寫入 Feature Store，需要自行維護生產者與重試邏輯，違反題目避免自訂逐列串流生產者的限制。
  - **C.** AWS Glue crawler 與 Data Catalog 用於自動探索資料結構並建立中繼資料目錄以利查詢，無法執行資料轉換或將紀錄實際寫入 Feature Store。
  - **D.** Amazon Data Firehose 用於將串流資料受管傳送至 S3、Redshift、OpenSearch 等目標，但不支援將 SageMaker Feature Store 作為原生目的地。
  - **E.（✅ 正解）** SageMaker Data Wrangler 是受管視覺化資料準備工具，支援讀取 S3、套用特徵轉換並直接批次匯入 Feature Store，符合本題需求。

---

## 第 41 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家臨床研究實驗室在 Amazon SageMaker AI 中訓練神經網路以分類顯微鏡影像。每次訓練工作都使用固定數量的 epoch。最近的實驗執行顯示，驗證指標（validation metric）在訓練中途就停止改善，而剩餘的 epoch 增加了數小時的運算時間，有時甚至會降低驗證表現。實驗室希望在不更改資料集或不增加基礎設施成本的情況下縮短訓練時間。

ML 工程師應該採取哪一項行動？

<details>
<summary>查看英文原題</summary>

A clinical research lab trains a neural network in Amazon SageMaker AI to classify microscopy images. Each training job uses a fixed number of epochs. Recent experiment runs show that the validation metric stops improving midway through training, while the remaining epochs add hours of compute time and sometimes reduce validation performance. The lab wants to shorten training runs without changing the dataset or increasing infrastructure cost.

Which action should the ML engineer take?

</details>

### 選項
- **A.** 將工作遷移至跨越多個額外 GPU 執行個體的分散式資料平行訓練（distributed data parallel training）。
- **B.** 在後續的訓練執行中增加最大 epoch 數量並使用較低的學習率（learning rate）。
- **C.** 根據驗證指標加入提前停止（early stopping），並儲存最佳檢查點（best checkpoint）以供後續推廣部署。 ✅ **[正確答案]**
- **D.** 僅在 CloudWatch 中追蹤基礎設施指標，並維持目前的訓練排程。

### 正確答案與中文解析
**正確答案**：`C`

當訓練在驗證指標停止改善後仍持續進行時，提前停止（early stopping）是最佳解決方案。這項技術透過在達到預定最大 epoch 數前終止執行來縮短訓練時間，並有助於避免選用到已開始過度擬合（overfit）的後期模型狀態。在實務上，訓練工作流程應追蹤驗證指標、定義容忍次數（patience）或停止規則，並保留最佳檢查點以供評估與推廣部署。

分散式訓練則是另一種最佳化手段。它透過將工作分散到多個加速器來縮短大型模型或大型資料集的實際執行時間，但通常會增加基礎設施成本與通訊開銷，因此當浪費來自於無效益的額外 epoch 時，它並非首選。CloudWatch 與實驗追蹤工具對於診斷資源使用率及比較執行結果依然重要，但觀察本身並不是縮短訓練時間的機制。更多資訊請參閱 Stop training jobs early [https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-early-stopping.html] 與 Distributed training in Amazon SageMaker AI [https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training.html]。

**各選項官方回饋（中文）**：
- **A.** 分散式資料平行訓練對於能良好橫向擴展的大型工作負載確實能縮短實際執行時間（wall-clock time）。然而，此方法會增加基礎設施使用量，且並未解決驗證表現趨於平緩後仍執行多餘 epoch 的問題。
- **B.** 增加 epoch 數量通常會延長而非縮短訓練時間。較低的學習率有時能穩定最佳化過程，但情境已指出後期的 epoch 並未改善驗證表現。
- **C.** 此行動會在驗證指標不再改善時停止訓練，避免將運算資源浪費在不太可能提升模型的 epoch 上。儲存最佳檢查點可保留訓練過程中泛化能力最佳的模型狀態，而非使用後期表現退化的檢查點。
- **D.** CloudWatch 指標適合在訓練期間觀察 CPU、GPU、記憶體等系統行為。但僅靠監控無法在驗證品質停止改善時縮短訓練工作或終止無效益的 epoch。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查模型訓練最佳化與防止過度擬合的技巧。情境核心問題是固定 epoch 導致驗證指標中途停滯甚至退化，浪費數小時算力；限制條件為不更動資料集且不增加基礎設施成本。因此應使用 early stopping 搭配保留最佳檢查點，直接終止無效訓練並守住模型泛化表現。
- **🔍 各選項用途**：
  - **A.** 分散式資料平行訓練用於透過多台 GPU 加速大型資料集訓練，但會增加運算資源成本，且未消除無效 epoch 的浪費，不符合本題限制。
  - **B.** 調高最大 epoch 數與調降學習率通常用於協助未收斂模型細調，反而會延長訓練時間，與縮短訓練的目標背道而馳。
  - **C.（✅ 正解）** Early stopping 會在驗證指標停止改善時自動終止訓練，搭配儲存最佳 checkpoint 可避免過度擬合並節省算力，完全符合本題需求。
  - **D.** Amazon CloudWatch 用於監控系統與硬體指標（如 GPU/CPU 使用率），僅具備觀測能力，無法主動縮短訓練或停止無效 epoch。

---

## 第 42 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家區域航空公司的客服中心團隊在 Amazon Bedrock 上執行客戶自助服務助理。該助理使用基礎模型（foundation model）回答關於行李、退款與航班異動的問題。團隊觀察到推論成本持續上升，因為提示詞（prompt）經常包含冗長的對話歷史與大量檢索到的段落。團隊必須在維持常見客戶情境回應品質的前提下降低推論成本。

哪一項解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A regional airline's contact center team runs a customer self-service assistant on Amazon Bedrock. The assistant uses a foundation model to answer questions about baggage, refunds, and flight disruptions. The team observes that inference cost is increasing because prompts often include long conversation history and large retrieved passages. The team must reduce inference cost while preserving response quality for common customer scenarios.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 在呼叫前估算 token 使用量、精簡提示詞與檢索到的上下文（retrieved context）、限制輸出長度，並使用 Bedrock Evaluations 進行驗證。 ✅ **[正確答案]**
- **B.** 將請求移至非同步推論（asynchronous inference）、保留完整對話歷史、提高輸出上限，並使用延遲圖表進行驗證。
- **C.** 將所有提示詞路由至最小的模型、移除檢索到的上下文、限制輸出長度，並使用每月成本報表進行驗證。
- **D.** 為目前模型啟用佈建輸送量（provisioned throughput）、保留完整提示詞與上下文，並使用 Bedrock Evaluations 進行驗證。

### 正確答案與中文解析
**正確答案**：`A`

對於 Amazon Bedrock 工作負載而言，token 使用量是最關鍵的成本驅動因素之一，因為提示詞、對話歷史、檢索到的上下文以及生成的回應都會計入推論用量。實務上有效的最佳化路徑是在呼叫前先估算 token 數量（在所選模型支援時使用 CountTokens，必要時採用其他支援的 token 計算方法）。團隊應移除不必要的提示詞文字、將檢索上下文修剪至模型真正需要的內容，並在使用者體驗允許的範圍內限制回應長度。

Amazon Bedrock Evaluations 或固定評估資料集可協助團隊避免盲目壓低成本的反模式（anti-pattern）。如果助理開始遺漏退款規定或誤判航班異動政策，降低成本便失去意義，因此團隊在調整提示詞長度與輸出控制時，應以具代表性的提示詞衡量回應品質。

佈建輸送量與非同步處理各自解決不同問題：可預測的容量與非即時性處理。它們可以是合理的部署選擇，但本身並不會減少過於冗長的提示詞或過長的回應。更多詳細資訊請參閱 Amazon Bedrock capacity and performance options [https://docs.aws.amazon.com/bedrock/latest/userguide/capacity-limits-cost-optimization.html] 與 Amazon Bedrock runtime metrics [https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項直接針對 token 使用量著手，而 token 使用量正是基礎模型推論的主要成本驅動因素。在所選模型支援時可使用 CountTokens，若不支援則可使用供應商支援的 token 計算方法。
- **B.** 非同步推論適用於對延遲不敏感的情境，但本身並不會降低 token 消耗。保留完整對話歷史並提高輸出上限反而可能增加 token 使用量與成本。
- **C.** 使用較小的模型確實可以降低成本，但將每個提示詞都送往最小模型並移除上下文可能會損害回答品質。此外，每月成本報表無法在變更影響客戶之前提供提示詞層級的品質驗證。
- **D.** 佈建輸送量適合需要穩定高流量效能的工作負載，但不會減少每次請求消耗的 token 數。保留完整提示詞與上下文並未解決主要的成本驅動問題。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon Bedrock 生成式 AI 應用的成本最佳化與品質把關。情境中推論成本上升的主因是過長的對話歷史與大量檢索段落導致 token 消耗過高，且必須兼顧回應品質。正確做法是從減少輸入與輸出 token 著手，並透過 Bedrock Evaluations 驗證品質未退化。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 透過 CountTokens 等方式估算用量、精簡提示詞與檢索上下文並限制輸出長度，直接削減主要成本來源，再以 Bedrock Evaluations 確保品質不降級，完全符合需求。
  - **B.** 非同步推論用於處理非即時或大型佇列請求，但保留完整歷史與提高輸出上限反而會增加 token 費用，且延遲圖表無法驗證回答品質。
  - **C.** 全面改用最小模型並移除檢索上下文雖能省錢，但會嚴重傷害專業客服問答的準確性，且月度成本報表無法在事前把關品質。
  - **D.** Provisioned Throughput 用於確保高併發、低延遲的預留算力，無法減少單次請求的 token 消耗，對解決冗長輸入造成的成本浪費無直接幫助。

---

## 第 43 題｜複選題（選 2 項）
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家法律研究平台的 ML 團隊正在比較兩個基礎模型版本，這些模型會從長篇法院判決書生成簡短的判例摘要。領域專家（SME）已為評估資料集建立了參考摘要。團隊需要用於 CI 品質閘門（CI quality gate）的自動化指標：該閘門必須獎勵在用詞與參考摘要不同時仍能保留原意的摘要，同時也要衡量生成的摘要是否以連貫的順序保留主要重點。

團隊應該採取哪兩項行動？（選擇兩項。）

<details>
<summary>查看英文原題</summary>

A legal research platform's ML team is comparing two foundation model versions that generate short case-law summaries from long court opinions. Subject matter experts created reference summaries for the evaluation dataset. The team wants automated metrics for a CI quality gate. The gate should reward summaries that preserve the intended meaning even when the wording differs from the reference. The gate should also measure whether the generated summary keeps the main points in a coherent order.

Which actions should the team take? (Select TWO.)

</details>

### 選項
- **A.** 使用 ROUGE-L 將候選摘要與 SME 參考摘要進行評估。 ✅ **[正確答案]**
- **B.** 在評估提示詞集中選擇 token 數量最低的模型。
- **C.** 要求與 SME 參考摘要完全字串比對（exact string matches）一致，否則阻擋推廣部署。
- **D.** 使用 BERTScore 將候選摘要與 SME 參考摘要進行評估。 ✅ **[正確答案]**
- **E.** 套用 Amazon Bedrock Guardrails 來衡量與參考摘要之間的語意相似度。

### 正確答案與中文解析
**正確答案**：`A, D`

進行摘要評估時，團隊需要選用符合測試目標的指標。BERTScore 非常適合評估語意保留度，因為它比較生成文字與參考文字的上下文嵌入，對無害的改寫或同義詞替換較不敏感。ROUGE-L 則非常適合評估摘要結構，因為它採用最長共同子序列（longest common subsequence），能捕捉重要概念是否以連貫的順序出現。

ROUGE 與 BERTScore 等指標廣泛應用於自動化基礎模型評估，包含 SageMaker AI 的準確度評估與 Amazon Bedrock 模型評估報告。詳細資訊可參閱 SageMaker AI 準確度評估文件 [https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-accuracy-evaluation.html] 與 Bedrock 程式化模型評估報告指標文件 [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-report-programmatic.html]。在 CI 品質閘門中，實務模式是針對評估資料集執行每個候選提示詞或模型版本，並將指標分數與門檻值比較。完全字串比對是 GenAI 回歸測試的反模式，因為實用的語言模型常會產出有效但不完全相同的答案。Guardrails 與 token 計數在正式系統中固然重要，但它們分別處理執行時期政策管控與成本估算，而非衡量摘要品質。

**各選項官方回饋（中文）**：
- **A.** ROUGE-L 使用生成文字與參考文字之間的最長共同子序列（longest common subsequence）。這項指標適合評估摘要是否保留了連貫的順序與關鍵概念的排列脈絡。
- **B.** Token 數量適合用來估算或監控推論成本，尤其是針對基礎模型工作負載。然而，token 使用量無法衡量生成的摘要是否在語意上正確或順序連貫。
- **C.** 完全字串比對對生成式 AI 輸出而言過於脆弱，因為多份有效摘要都能以不同措辭表達相同意義。生成文字的 CI 品質閘門應將品質分數與門檻比較，而非要求完全相同的輸出字串。
- **D.** BERTScore 透過上下文嵌入（contextual embeddings）與語意相似度來比較生成文字與參考文字。當生成的摘要即使使用同義詞或改寫仍屬正確時，此方法非常適用。
- **E.** Amazon Bedrock Guardrails 是執行時期防護機制，用於強制執行內容篩選、禁止主題與敏感資訊保護等政策。Guardrails 並不能取代將生成摘要與參考摘要相比對的評估指標。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查生成式 AI 摘要任務的自動化評估指標選擇。情境要求在 CI 品質閘門中同時滿足兩大條件：一是即使措辭不同也能獎勵「語意保留」，二是衡量主要重點是否維持「連貫順序」。因此需分別搭配語意嵌入指標（BERTScore）與最長共同子序列指標（ROUGE-L）。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** ROUGE-L 透過計算最長共同子序列（LCS）衡量生成摘要與參考摘要的結構與重點順序連貫性，符合題目第二項要求。
  - **B.** Token 數量僅能反映長度與推論成本，無法評估摘要內容的語意正確性或邏輯順序，不適合作為品質閘門指標。
  - **C.** 完全字串比對無法容忍合法的同義詞替換與改寫，會誤擋高品質摘要，與題目允許不同措辭的要求相違背。
  - **D.（✅ 正解）** BERTScore 利用上下文向量嵌入計算語意相似度，能有效評估改寫後是否保留原意，符合題目第一項要求。
  - **E.** Amazon Bedrock Guardrails 用於執行時期的安全防護與合規政策過濾，並非用來計算摘要與參考文本的語意相似度指標。

---

## 第 44 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家再生能源營運商的 AI 平台團隊在 Amazon Bedrock Knowledge Bases 上維護一個用於風力發電機維護程序的 RAG 助理。團隊經常變更分塊設定（chunking settings）與中繼資料篩選條件（metadata filters）。每次發布前，團隊希望使用一套受版本控管的測試問題與預期來源資料來偵測檢索回歸（retrieval regressions）。由於不同模型版本生成的回答措辭可能有所不同，發布檢查不得依賴完全字串比對。

哪一項解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A renewable energy operator's AI platform team maintains a RAG assistant on Amazon Bedrock Knowledge Bases for turbine maintenance procedures. The team frequently changes chunking settings and metadata filters. Before each release, the team wants to detect retrieval regressions by using a versioned set of test questions and expected source material. Generated answer wording can vary between model versions, so the release check must not depend on exact string matches.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 為每組檢索設定執行 Bedrock RAG evaluations，當檢索分數未達門檻時阻擋推廣部署。 ✅ **[正確答案]**
- **B.** 追蹤 Retrieve 呼叫的 CloudWatch 延遲與錯誤指標，當 p95 延遲超過基準線時阻擋推廣部署。
- **C.** 對每次知識庫查詢套用 Bedrock Guardrails，當安全篩選器變更模型回應時阻擋推廣部署。
- **D.** 針對每個提示詞版本將生成的回答與參考文字比對，當措辭與參考文字不同時阻擋推廣部署。

### 正確答案與中文解析
**正確答案**：`A`

對於 RAG 發布閘門而言，監控訊號必須對應實際風險：即使模型產出的文字很流暢，檢索器仍可能回傳過時、不相關或不完整的上下文。相較於完全輸出比對，使用版本化提示詞資料集進行門檻式評估更為合適，因為生成式回應即便措辭不同仍可能是正確的。

Amazon Bedrock 支援可聚焦於檢索行為的 RAG 評估工作流程，並可利用其結果在推廣部署前比較候選檢索設定。Amazon Bedrock RAG evaluations 文件 [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html] 說明了針對 Knowledge Bases 與其他 RAG 來源的評估工作，而 RAG evaluation metrics [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html] 則說明了上下文相關性（context relevance）與上下文覆蓋率（context coverage）等檢索導向指標。

Guardrails 與營運指標同樣重要，但它們回答的是不同問題。Guardrails 負責執行時期安全政策，CloudWatch 指標呈現延遲、錯誤與其他執行時期行為，兩者都無法證明檢索器為發布測試集找到了預期的佐證資料。

**各選項官方回饋（中文）**：
- **A.** 此選項利用可重複執行的測試集直接評估檢索行為，而非將完全相同的生成措辭當作品質訊號。基於門檻的品質閘門非常適合 CI/CD，因為它能在允許生成文字正常變化的同時，捕捉顯著的檢索回歸。
- **B.** 延遲與錯誤指標對 RAG 系統而言是有用的營運訊號，特別是在可用性與效能監控方面。但它們無法評估回傳的段落對測試問題是否相關或完整。
- **C.** Guardrails 是用於安全與政策強制執行的執行時期防護機制，例如過濾有害內容或受限主題。Guardrails 並不會衡量檢索器是否針對測試問題集回傳了預期的來源資料。
- **D.** 完全字串比對對生成式 AI 系統而言過於脆弱，因為正確答案可以有多種合理的表達方式。這種方式可能因無害的改寫而導致發布失敗，且無法單獨確認檢索到的上下文是否正確。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 RAG 系統在 CI/CD 流程中的檢索品質回歸測試。情境核心在於頻繁調整 chunking 與 metadata filters 時，需要利用固定測試集驗證檢索來源是否退化，且不可依賴脆弱的完全字串比對。最佳做法是透過 Bedrock RAG evaluations 直接量化檢索品質並設下門檻閘門。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon Bedrock RAG evaluations 提供針對 Knowledge Bases 的檢索評估指標（如 context relevance、context coverage），能搭配門檻在發布前攔截檢索回歸，完全符合需求。
  - **B.** CloudWatch 延遲與錯誤指標用於監控系統效能與可用性，無法判斷檢索回傳的文本段落是否正確或遺漏關鍵資訊。
  - **C.** Amazon Bedrock Guardrails 用於執行時期的內容安全與合規防護，並非用來評估檢索品質與參考來源匹配度的工具。
  - **D.** 完全字串比對無法適應生成式模型合理的措辭差異，且直接違反題目不得依賴 exact string matches 的限制。

---

## 第 45 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家運動媒體分析團隊的正式環境生成式 AI 服務，以 EC2 啟動類型（EC2 launch type）在 Amazon ECS 服務上執行。該服務會呼叫 Amazon Bedrock 來摘要球迷留言。同幾台 EC2 容器執行個體上也執行著多個無關的 ECS 服務。安全審查發現 Bedrock 權限是附加在 EC2 執行個體設定檔（instance profile）上，這使得這些執行個體上的所有任務（task）都擁有相同的 AWS 權限。團隊必須將 Bedrock 存取權限制為僅供摘要服務使用，且必須避免使用靜態憑證（static credentials）。

哪一項解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A sports media analytics team's production generative AI service runs as an Amazon ECS service on the EC2 launch type. The service calls Amazon Bedrock to summarize fan comments. Several unrelated ECS services run on the same EC2 container instances. A security review finds that Bedrock permissions are attached to the EC2 instance profile, which gives every task on those instances the same AWS permissions. The team must restrict Bedrock access to only the summarization service and must avoid static credentials.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 為摘要服務建立一個 IAM 使用者，並將加密後的存取金鑰以環境變數形式傳遞給容器。
- **B.** 將 Bedrock 權限移至摘要服務專用的 ECS 任務角色（ECS task role），並從 EC2 執行個體設定檔中移除這些權限。 ✅ **[正確答案]**
- **C.** 將 Bedrock 權限保留在 EC2 執行個體設定檔上，並為每個 ECS 服務使用獨立的安全群組（security groups）來隔離容器。
- **D.** 在 AWS Secrets Manager 中儲存長期的 Bedrock API 金鑰，並僅將該機密注入摘要容器中。

### 正確答案與中文解析
**正確答案**：`B`

在正式環境的 AWS 工作負載中，較安全的模式是使用具備臨時憑證的 IAM 角色，而非靜態金鑰或持有者權杖（bearer-token）型式的 API 金鑰。在 Amazon ECS 中，任務角色（task role）負責授予應用程式容器所需的 AWS 權限，而 EC2 執行個體設定檔（instance profile）則是供容器主機與代理程式所需權限使用。

當多個服務共享相同的 EC2 容器執行個體時，將 Bedrock 權限附加在執行個體設定檔上會造成權限過度共享的問題。將這些權限移至執行 Bedrock 呼叫的特定任務角色，可在工作負載邊界落實最小權限原則，並在其他容器遭入侵時縮小影響範圍（blast radius）。

安全群組等網路控制雖然重要，但無法取代 AWS API 呼叫的 IAM 授權。將 API 金鑰或存取金鑰存放在 Secrets Manager、加密環境變數或原始碼產物中雖可降低意外外洩風險，但在已有角色型臨時憑證可用的情況下，仍會迫使團隊管理靜態憑證。關於 Amazon Bedrock 相關的憑證保護指引，請參閱 Data protection in Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html]。

**各選項官方回饋（中文）**：
- **A.** IAM 使用者存取金鑰屬於靜態憑證，在容器化的正式環境工作負載中較難安全控管。即使將環境變數加密，也無法提供與直接將權限指派給 ECS 任務相同的最小權限隔離效果。
- **B.** 此選項使用臨時 AWS 憑證，並將權限範圍限定在需要存取 Bedrock 的特定 ECS 任務上。從 EC2 執行個體設定檔移除 Bedrock 權限，可防止同一台容器執行個體上的其他無關任務繼承這些權限。
- **C.** 安全群組控制的是網路流量，而非任務從執行個體設定檔取得的 AWS API 權限。此選項仍會讓容器執行個體上共享的執行個體憑證保留 Bedrock 權限。
- **D.** Secrets Manager 可以保護靜態儲存中的機密，但此選項對正式環境的 AWS 工作負載仍依賴長期的持有者憑證（bearer credential）。採用具備最小權限的 IAM 角色臨時憑證更能滿足需求。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon ECS（EC2 launch type）的最小權限 IAM 隔離設計。核心問題是 Bedrock 權限掛在共享的 EC2 instance profile 上導致同主機所有容器都能存取；限制條件為僅授權給摘要服務且禁用靜態憑證。正確架構是改用 ECS task role 提供任務層級的臨時憑證，並移除 instance profile 上的權限。
- **🔍 各選項用途**：
  - **A.** IAM 使用者存取金鑰屬於長期靜態憑證，即使透過加密環境變數傳遞，仍違反避免靜態憑證的要求且輪替管理不易。
  - **B.（✅ 正解）** ECS task role 為個別任務提供自動輪替的臨時 IAM 憑證，搭配移除 EC2 instance profile 的權限，能精準實現容器間的最小權限隔離，完全符合需求。
  - **C.** 安全群組（Security Groups）負責控管網路層的進出流量，無法限制容器透過主機執行個體設定檔繼承的 IAM API 權限。
  - **D.** AWS Secrets Manager 用於安全儲存與管理機密，但存放長期 Bedrock API 金鑰本質上仍是靜態憑證，不如 IAM task role 臨時憑證安全且符合最佳實務。

---

## 第 46 題｜複選題（選 2 項）
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家線上教育平台的 AI 工程團隊維護一條基於 Git 的 CI/CD 管線，用於支援生成式 AI 家教應用程式的 Python 檢索 API。該管線會將每個候選發布版本建置為 Docker 映像檔，並在部署至 Amazon ECS 前儲存於 Amazon ECR。安全團隊要求在發布流程中自動檢查程式碼儲存庫中具漏洞的開源 Python 相依套件，以及已儲存容器映像檔中的漏洞。團隊希望使用受管 AWS 服務，且不希望開發人員在本地執行掃描工具。

AI 工程團隊應該採取哪兩項行動？（選擇兩項。）

<details>
<summary>查看英文原題</summary>

An online education platform’s AI engineering team maintains a Git-based CI/CD pipeline for a Python retrieval API that supports a generative AI tutoring application. The pipeline builds each release candidate into a Docker image and stores the image in Amazon ECR before deployment to Amazon ECS. The security team requires automated release checks for vulnerable open-source Python dependencies in the repository and vulnerabilities in stored container images. The team wants managed AWS services and does not want developers to run local scanners.

Which actions should the AI engineering team take? (Select TWO.)

</details>

### 選項
- **A.** 為檢索 API 的映像檔儲存庫啟用整合 Amazon Inspector 的 Amazon ECR 增強型映像檔掃描（enhanced image scanning）。 ✅ **[正確答案]**
- **B.** 在建置工作前，使用 SSE-KMS 加密 Amazon S3 中的建置產物，並封鎖管線產物儲存貯體的公開存取。
- **C.** 在每次映像檔建置後加入手動核准動作，並要求開發人員在發布前檢視相依套件清單。
- **D.** 在 AWS CloudTrail 中記錄管線與儲存庫的 API 活動，並將未授權變更警示傳送至安全佇列。
- **E.** 在 CI 工作流程中對檢索 API 儲存庫執行 Amazon Inspector Code Security SCA（軟體組成分析）掃描。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`A, E`

在這條管線中，兩項安全檢查分別針對發布產物的不同層級。Amazon Inspector Code Security 可評估應用程式程式碼與相依套件，包含針對第三方套件的軟體組成分析（SCA），這正是找出 Python 套件相依性漏洞的合適方式。相關程式碼安全評估功能請參閱 Amazon Inspector Code Security [https://docs.aws.amazon.com/inspector/latest/user/code-security-assessments.html]。

容器映像檔則需要另一項獨立控制，因為映像檔可能包含作業系統套件、語言函式庫與執行時期元件，這些並未完全反映在應用程式相依清單中。Amazon ECR 增強型掃描與 Amazon Inspector 整合，可掃描 ECR 儲存庫中的映像檔，使其適合在部署前執行受管的映像檔漏洞檢查。請參閱 Scanning images for software vulnerabilities in Amazon ECR [https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html] 與 Integrating Amazon Inspector scans into CI/CD pipelines [https://docs.aws.amazon.com/inspector/latest/user/scanning-cicd.html]。

加密、封鎖公開存取與 API 稽核對安全的 CI/CD 環境仍然重要，但它們解決的是不同的安全問題：保護產物與記錄操作；而漏洞掃描則是檢視程式碼或映像檔是否含有應阻止或延後發布的已知弱點。手動審查清單也不合適，因為它容易不一致且不符合受管自動化檢查的要求。

**各選項官方回饋（中文）**：
- **A.** 此行動透過 Amazon Inspector 與 Amazon ECR 掃描儲存於儲存庫中的容器映像檔。它能在 CI/CD 管線建置並推送檢索 API 容器映像檔後，處理映像檔內容中的漏洞問題。
- **B.** 此行動提升了管線產物的機密性與存取控管，但不會檢查原始碼相依套件或容器映像檔中的已知漏洞，因此無法滿足自動化漏洞檢查的需求。
- **C.** 此行動仰賴人工審查，未提供受管的自動化漏洞掃描。手動核准閘門雖有助於治理，但無法取代 CI/CD 中可重複執行的程式碼與映像檔安全檢查。
- **D.** 此行動為 API 呼叫提供稽核軌跡，有助於調查交付流程中的變更。CloudTrail 僅記錄活動，並不會執行程式碼相依性掃描或容器映像檔漏洞分析。
- **E.** 此行動會在交付流程中直接檢查檢索 API 所依賴的第三方套件。軟體組成分析（SCA）專門用於識別開源相依套件中的漏洞，因此能滿足應用程式套件檢查需求。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 AI 應用 CI/CD 管線中，針對「程式碼開源相依套件」與「ECR 容器映像檔」兩層級的受管自動化漏洞掃描。限制條件為使用受管 AWS 服務、免開發者本地掃描。對應解法為使用 Amazon Inspector 的 Code Security SCA 掃描程式碼相依性，並啟用 ECR enhanced scanning 掃描容器映像檔。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon ECR 整合 Amazon Inspector 的增強型掃描，能自動偵測儲存於 ECR 容器映像檔中的作業系統與套件漏洞，符合映像檔掃描需求。
  - **B.** S3 SSE-KMS 加密與封鎖公開存取用於保護建置產物的靜態資料機密性，無法偵測程式碼相依性或映像檔內的軟體漏洞。
  - **C.** 手動核准與人工檢視清單屬於治理流程，缺乏自動化與準確性，不符合題目要求受管自動掃描的條件。
  - **D.** AWS CloudTrail 用於記錄帳戶與管線的 API 操作稽核軌跡，不具備掃描軟體相依套件或容器漏洞的功能。
  - **E.（✅ 正解）** Amazon Inspector Code Security SCA（軟體組成分析）專門在 CI 流程中自動掃描開源第三方相依套件（如 Python 套件）的已知漏洞，符合程式碼層級需求。

---

## 第 47 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家半導體設計公司的 ML 工程團隊正在 Amazon SageMaker AI 中訓練一個 PyTorch transformer 模型。訓練工作在前向傳播（forward pass）與反向傳播（backward pass）期間失敗，因為模型參數、激活值（activations）與最佳化器狀態（optimizer state）無法全部放入任何單一核准 GPU 的記憶體中。團隊必須保留原本的模型架構，並且可以接受額外的運算量，只要訓練工作能使用較少的 GPU 記憶體即可。

工程師應該為訓練工作採用哪一種設定？

<details>
<summary>查看英文原題</summary>

A semiconductor design firm's ML engineering team is training a PyTorch transformer model in Amazon SageMaker AI. The training job fails during the forward and backward passes because the model parameters, activations, and optimizer state do not fit in memory on any single approved GPU. The team must keep the model architecture and can accept extra computation if the training job uses less GPU memory.

Which configuration should the engineer use for the training job?

</details>

### 選項
- **A.** 為 PyTorch 設定 SageMaker 資料平行處理（data parallelism），並啟用更大的 mini-batch 與更多工作節點。
- **B.** 為 PyTorch 設定 SageMaker 模型平行處理（model parallelism），並搭配激活值檢查點（activation checkpointing）與最佳化器狀態分片（optimizer state sharding）。 ✅ **[正確答案]**
- **C.** 在 SageMaker AI 上設定 TensorBoard 以檢視梯度（gradients）並調降學習率排程。
- **D.** 為已註冊的模型設定 SageMaker 多模型端點（multi-model endpoint）與端點自動擴展（endpoint auto scaling）。

### 正確答案與中文解析
**正確答案**：`B`

當模型無法放入單一 GPU 時，關鍵的區分在於模型平行處理（model parallelism）與資料平行處理（data parallelism）。資料平行訓練會建立相同模型的多個副本並跨工作節點拆分批次資料，這有助於提升訓練輸送量，但每個工作節點仍需容納完整模型。模型平行訓練則適用於模型本身、其激活值或最佳化器狀態必須分散或縮減，以維持在 GPU 記憶體限制內的場景。

針對 SageMaker AI 中的大型 PyTorch 模型，激活值檢查點（activation checkpointing）與最佳化器狀態分片（optimizer state sharding）屬於記憶體導向的設定。激活值檢查點在前向傳播時捨棄選定的中間激活值，並在反向傳播時重新計算，因此其權衡是以額外運算換取較低的記憶體使用量。最佳化器狀態分片則減少每張裝置必須儲存的最佳化器資料量，對搭配大型神經網路的有狀態最佳化器特別有效。

TensorBoard 與 MLflow 等可觀測性工具可用於診斷收斂狀況、比較實驗與檢視模型內部細節，但本身不會改變訓練工作的記憶體配置。多模型端點與端點自動擴展等推論功能則屬於錯誤的系統層級，因為它們是在訓練完成後託管模型進行預測時才套用。關於受管 SageMaker AI 訓練工作與容器設定的更多資訊，請參閱 Train a Model with Amazon SageMaker AI [https://docs.aws.amazon.com/sagemaker/latest/dg/train-model.html] 與 How Amazon SageMaker AI Runs Your Training Image [https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-training-algo-running-container.html]。

**各選項官方回饋（中文）**：
- **A.** 資料平行處理是透過在多個工作節點上複製完整模型並拆分訓練資料來提升輸送量。由於每個工作節點仍需要一份完整的模型狀態副本，這種方法無法解決模型無法放入單一 GPU 的問題。
- **B.** 此設定透過分散模型訓練工作負載的部分內容，並減少激活值與最佳化器狀態所佔用的記憶體，有效解決記憶體上限問題。激活值檢查點在反向傳播時以額外運算換取更低的記憶體用量，而最佳化器狀態分片則可減輕有狀態最佳化器的記憶體壓力。
- **C.** TensorBoard 適合用於視覺化訓練與驗證曲線、梯度、權重及其他模型內部狀態。調整學習率會影響收斂行為，但這兩項操作都無法減少在 GPU 上存放模型與最佳化器狀態所需的記憶體。
- **D.** 多模型端點是一種在共享基礎設施上託管多個模型的推論託管模式。端點自動擴展是針對推論流量做出反應，並不會改變訓練工作在 GPU 間切分模型的方式。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查大型模型訓練的 GPU 記憶體瓶頸解法，核心在於區分模型平行（model parallelism）與資料平行（data parallelism）。情境指出參數、activations 與 optimizer state 超出單顆 GPU 記憶體，且不能縮減架構、但可接受「以算力換記憶體」。因此應選擇模型平行搭配 activation checkpointing 與 optimizer state sharding。
- **🔍 各選項用途**：
  - **A.** SageMaker 資料平行處理用於加快多節點訓練吞吐量，但每個 GPU 仍需保存完整模型副本，無法解決單卡記憶體不足（OOM）問題。
  - **B.（✅ 正解）** SageMaker 模型平行處理可跨 GPU 切分模型，搭配 activation checkpointing（重算激活值省記憶體）與 optimizer state sharding（分片最佳化器狀態），精準解決本題記憶體限制。
  - **C.** TensorBoard 用於視覺化監控訓練曲線與梯度，調整學習率則影響收斂速度，兩者皆無法降低 GPU 記憶體佔用。
  - **D.** SageMaker 多模型端點與自動擴展屬於模型部署與推論階段的成本最佳化功能，與訓練階段的 GPU 記憶體配置無關。

---

## 第 48 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家區域醫院網路的 ML 團隊正在驗證一個模型，該模型根據表格式（tabular）臨床與帳務特徵預測病患再入院風險。臨床醫師需要了解個別病患為何獲得高風險分數，而 ML 團隊也需要找出在整個驗證資料集中最具影響力的輸入特徵。

ML 工程師應該採取哪一項行動？

<details>
<summary>查看英文原題</summary>

A regional hospital network's ML team is validating a model that predicts patient readmission risk from tabular clinical and billing features. Clinicians need to understand why individual patients receive high-risk scores, and the ML team also needs to identify which input features are most influential across the validation dataset.

Which action should the ML engineer take?

</details>

### 選項
- **A.** 在訓練執行期間使用 TensorBoard 檢視梯度趨勢與激活值直方圖。
- **B.** 將 CPU、GPU、記憶體與延遲指標發佈至 CloudWatch 儀表板與端點警示。
- **C.** 為每筆預測計算 SHAP 特徵歸因（SHAP feature attributions），並在驗證紀錄之間進行彙總。 ✅ **[正確答案]**
- **D.** 在 MLflow 中記錄訓練損失與超參數，然後跨模型版本比較實驗執行結果。

### 正確答案與中文解析
**正確答案**：`C`

SHAP 透過指派特徵歸因值（feature-attribution values）來解釋模型輸出，代表每個特徵對預測結果的貢獻程度。針對單一病患紀錄，這些歸因值可提供局部解釋（local explanation），說明為何分數偏高或偏低。當對大量驗證紀錄套用相同的歸因方法並彙總時，ML 團隊就能歸納出全域特徵影響力（global feature influence），找出最影響模型行為的輸入特徵。

MLflow、TensorBoard 與 CloudWatch 在 ML 工程工作流程中都很有價值，但它們解決的是不同問題。MLflow 協助追蹤實驗與產物，TensorBoard 協助分析訓練動態，CloudWatch 協助監控系統與端點指標。這些工具可輔助調查，但無法直接為模型預測提供局部與彙總的特徵歸因解釋。關於 SageMaker AI 文件中 SHAP 特徵歸因的更多說明，請參閱 Shapley Values and SHAP [https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-shapley-values.html]。

**各選項官方回饋（中文）**：
- **A.** TensorBoard 有助於診斷訓練行為並檢視梯度、權重與激活值等模型內部狀態。此方法無法為個別表格式預測提供特徵層級的解釋。
- **B.** CloudWatch 指標適合用於監控基礎設施健康狀況與營運效能，但無法解釋哪些輸入特徵影響了模型的輸出。
- **C.** SHAP 特徵歸因可解釋每個輸入特徵對單一預測的貢獻程度。將多筆紀錄的歸因值加以彙總，也能顯示哪些特徵整體而言最具影響力。
- **D.** MLflow 適合用於實驗追蹤、可重現性以及比較模型指標與產物。但它本身並無法解釋特定預測為何獲得該分數。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查模型可解釋性（Explainability）工具的選擇。情境同時要求「單筆預測的局部解釋」（讓醫師看懂個別病患為何高風險）與「整體資料集的全域特徵重要性」（讓團隊了解關鍵影響特徵）。SHAP 特徵歸因（如 SageMaker Clarify 支援的 SHAP）同時涵蓋局部與彙總的全域解釋，是唯一正確解法。
- **🔍 各選項用途**：
  - **A.** TensorBoard 用於訓練過程中視覺化梯度與激活值分佈以除錯模型收斂，無法提供臨床醫師所需的特徵層級預測解釋。
  - **B.** Amazon CloudWatch 用於監控系統資源與端點延遲等維運指標，與模型決策依據及特徵重要性無關。
  - **C.（✅ 正解）** SHAP 特徵歸因能針對單一預測量化各特徵貢獻（局部解釋），彙總多筆紀錄後又能呈現整體特徵影響力（全域解釋），完全符合本題雙重需求。
  - **D.** MLflow 用於記錄超參數、訓練指標與比較實驗版本，不具備直接產生個別預測特徵歸因解釋的能力。

---

## 第 49 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家海運物流公司的 ML 平台團隊負責發布一個執行於 Amazon ECS 上的容器化推論 API。目前的 AWS CodePipeline 工作流程包含一個來源動作（source action）與一個 AWS CodeBuild 動作。建置動作會執行測試並產生可部署的產物（artifact），但工程師仍需在每次建置成功後手動啟動正式環境部署。團隊希望由 CodePipeline 控制整個發布工作流程，並在不新增自訂編排腳本的情況下顯示部署成功或失敗狀態。

哪一項解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A maritime logistics company's ML platform team releases a containerized inference API that runs on Amazon ECS. The current AWS CodePipeline workflow has a source action and an AWS CodeBuild action. The build action runs tests and produces a deployable artifact, but engineers still start the production deployment manually after each successful build. The team wants CodePipeline to control the release workflow and show deployment success or failure without adding custom orchestration scripts.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 在發布工作流程的建置動作成功後，新增第二個 CodeBuild 動作以腳本方式更新 Amazon ECS 服務。
- **B.** 在 CodePipeline 中新增一個部署階段（deploy stage），使用受管的 Amazon ECS 部署動作搭配 CodeBuild 產出的產物。 ✅ **[正確答案]**
- **C.** 將部署指令加入 CodeBuild 的 buildspec 中，並維持管線僅包含 Amazon ECS 發布的來源與建置階段。
- **D.** 在發布工作流程的建置動作執行前，新增第二個來源動作以從 Amazon S3 讀取 CodeBuild 產物。

### 正確答案與中文解析
**正確答案**：`B`

CodePipeline 的設計目的正是將發布流程編排為一連串階段，例如來源（source）、建置（build）、測試（test）、佈建（provision）與部署（deploy）。在此情境中，缺少的並非另一個建置步驟，而是一個能接收 CodeBuild 產出物並將結果記錄為管線執行一部分的受管部署階段。

CodeBuild 適合用於編譯程式碼、封裝產物、執行測試，以及產生 buildspec 定義的輸出。將正式環境部署指令直接寫入建置階段是常見的反模式（anti-pattern），因為這會將驗證與部署耦合在同一步驟中，並降低發布可視性。獨立的部署階段可保持職責清晰，讓管線分別顯示建置是否成功與部署是否成功。

受管部署動作也能減少管線對自訂編排程式碼的需求。自訂腳本雖能運作，但會將更多的部署追蹤與錯誤處理負擔轉嫁到 ML 平台團隊身上。更多細節請參閱 What is a pipeline? [https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html] 與 Buildspec reference [https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項新增了另一個自訂腳本步驟，而非使用受管部署動作。這會增加團隊在部署行為、狀態追蹤與發布可視性上的維運責任。
- **B.** 此選項將 CodePipeline 作為發布工作流程的編排層，並將部署納入獨立的管線階段。建置輸出可直接傳遞給受管部署動作，使部署狀態能成為管線執行的一環而清楚呈現。
- **C.** 此選項雖然可以執行部署指令，但將建置邏輯與發布編排混在一起。這會使部署難以作為獨立階段管理，也未善用 CodePipeline 的受管部署流程。
- **D.** 此選項並未在發布工作流程中加入部署步驟。來源動作僅負責提供管線輸入，並不會將建置好的產物推廣部署至正式執行環境。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 AWS CodePipeline 的標準階段職責分離與受管部署整合。情境要求消除手動部署、清楚呈現部署成敗，且「不增加自訂編排腳本」。最佳實務是在 CodePipeline 中新增獨立的 Deploy 階段，使用原生的 Amazon ECS 受管部署動作承接 CodeBuild 產物。
- **🔍 各選項用途**：
  - **A.** 使用額外的 CodeBuild 步驟跑腳本更新 ECS，仍屬自訂編排腳本，會增加狀態追蹤與錯誤處理的維運負擔，不符合題目要求。
  - **B.（✅ 正解）** 在 CodePipeline 加入獨立的 Deploy 階段並採用受管 Amazon ECS 部署動作，可自動化承接建置產物且原生呈現部署狀態，無須自訂腳本，完全符合需求。
  - **C.** 將部署指令塞進 CodeBuild buildspec 會混淆建置與部署職責，屬於反模式，無法在管線中獨立呈現部署階段狀態。
  - **D.** Source 階段僅用於拉取程式碼或輸入產物，無法將映像檔或產物部署至 Amazon ECS 正式環境。

---

## 第 50 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家外送平台的 ML 平台團隊執行 Amazon SageMaker AI 訓練工作，並從 Amazon S3 讀取特徵資料。一項新的訓練工作順利啟動，但訓練容器在從使用客戶受管 AWS KMS 金鑰（customer managed AWS KMS key）加密的 S3 儲存貯體讀取物件時，因拒絕存取（access denied）錯誤而失敗。啟動該工作的 ML 工程師可以從筆記本（notebook）讀取相同的物件。團隊必須在維持最小權限的前提下修復此問題。

團隊應該採取哪一項行動？

<details>
<summary>查看英文原題</summary>

A food delivery marketplace's ML platform team runs Amazon SageMaker AI training jobs that read feature data from Amazon S3. A new training job starts successfully, but the training container fails with an access denied error when it reads objects from an S3 bucket that uses a customer managed AWS KMS key. The ML engineer who launched the job can read the same objects from a notebook. The team must fix the issue while maintaining least privilege.

Which action should the team take?

</details>

### 選項
- **A.** 授予 SageMaker 執行角色（SageMaker execution role）對該特定儲存貯體的 S3 讀取權限，以及對該特定金鑰的 KMS 解密權限。 ✅ **[正確答案]**
- **B.** 授予筆記本使用者的 IAM 角色對該特定儲存貯體的 S3 讀取權限，以及對該特定金鑰的 KMS 解密權限。
- **C.** 將訓練輸入儲存貯體的客戶受管 KMS 金鑰替換為 SSE-S3 加密。
- **D.** 將 AmazonSageMakerFullAccess 附加給網域中每一位可以啟動工作的 Studio 使用者。

### 正確答案與中文解析
**正確答案**：`A`

當受管的 Amazon SageMaker AI 訓練工作執行時，關鍵的安全性主體（security principal）是該工作在執行時期為了存取 AWS 資源所擔任的 SageMaker 執行角色（SageMaker execution role）。人類使用者的權限雖能讓該使用者在筆記本中檢視資料，但這些權限不會自動轉移至訓練工作容器。

針對 Amazon S3 中經加密的訓練資料，執行時期角色通常同時需要資料存取權（例如讀取相關 S3 物件的權限）與加密存取權（例如使用客戶受管 AWS KMS 金鑰進行解密的權限）。修復時應盡可能將範圍限定於特定的儲存貯體、物件前綴與金鑰，而非使用寬泛的受管政策或停用加密。

這種疑難排解模式體現了 ML 系統的核心安全思維：先確認實際執行失敗操作的是哪一個身份，再將最低必要權限授予該身份。關於 SageMaker AI 角色行為與相關權限考量，請參閱 SageMaker AI execution roles [https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html]，常見授權失敗模式請參閱 SageMaker AI IAM troubleshooting [https://docs.aws.amazon.com/sagemaker/latest/dg/security_iam_troubleshoot.html]。

**各選項官方回饋（中文）**：
- **A.** 這是正確的行動，因為訓練工作是以 SageMaker 執行角色的身份執行，而非使用啟動該工作的工程師權限。該角色同時需要讀取訓練資料的權限，以及使用保護這些物件的 KMS 金鑰的權限。
- **B.** 此行動無法修復訓練工作，因為筆記本使用者的角色並非訓練容器的執行時期主體（runtime principal）。筆記本使用者的權限正好解釋了為何手動讀取可行，但受管訓練工作仍然失敗。
- **C.** 變更儲存貯體的加密模式雖可避開特定的 KMS 權限錯誤，但在最小權限原則下並非正確的疑難排解做法。較佳的修復方式是保留既有加密機制，並將所需權限授予正確的執行時期角色。
- **D.** 此行動權限過於寬泛，且未針對在訓練期間實際讀取加密資料的身份主體進行調整。擴大使用者權限而非僅授予訓練執行角色必要存取權，也違反了最小權限原則。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 SageMaker AI 訓練工作的執行時期 IAM 身份與 KMS 加密資料存取排錯。關鍵在於區分「發起工作的工程師身份」與「容器實際使用的 SageMaker execution role」；存取客戶受管 KMS 金鑰加密的 S3 物件時，執行角色必須同時具備 S3 讀取與 KMS 解密權限，且須符合最小權限原則。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 為訓練容器實際擔任的 SageMaker execution role 授予特定儲存貯體的 S3 讀取與特定 KMS 金鑰解密權限，精準解決存取拒絕問題並符合最小權限。
  - **B.** 筆記本使用者的 IAM 角色已有讀取權限，且訓練容器並不會沿用該角色，因此修改它無法解決訓練工作的錯誤。
  - **C.** 將客戶受管 KMS 金鑰降級為 SSE-S3 屬於繞過安全控管的做法，會削弱金鑰治理與稽核能力，不符合安全最佳實務。
  - **D.** AmazonSageMakerFullAccess 權限過大且授予對象錯誤（Studio 使用者而非訓練執行角色），嚴重違反最小權限原則且無法解決 KMS 解密問題。

---

## 第 51 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家產物保險公司的風險工程團隊在 Amazon SageMaker AI 上執行兩項即時推論工作負載。其中一個模型使用 XGBoost 服務映像檔估算理賠嚴重程度，另一個模型則使用 PyTorch 服務映像檔偵測潛在的理賠詐欺。應用程式會根據理賠流程，每次請求僅呼叫其中一個模型。目前兩個端點的使用率皆偏低，團隊必須在不將兩個模型重新建置為單一服務映像檔的情況下降低託管成本。

哪一項解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A property insurance carrier's risk engineering team runs two real-time Amazon SageMaker AI workloads. One model estimates claim severity by using an XGBoost serving image, and another model detects potential claim fraud by using a PyTorch serving image. The application calls only one of the models for each request based on the claim workflow. Both endpoints are underutilized, and the team must reduce hosting cost without rebuilding the models into a single serving image.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 將兩個容器部署為 SageMaker AI 推論管線（inference pipeline），並讓每個請求依序通過兩個容器。
- **B.** 將兩個框架容器部署在 SageMaker AI 多容器端點（multi-container endpoint）上，並將每個請求路由至所需的容器。 ✅ **[正確答案]**
- **C.** 將兩個模型產物部署在 SageMaker AI 多模型端點（multi-model endpoint）上，並透過一個共享的服務容器載入。
- **D.** 將模型合併至單一自訂 SageMaker AI 容器中，並在容器程式碼內部自行分派每個請求。

### 正確答案與中文解析
**正確答案**：`B`

當相關模型或推論元件需要共享端點基礎設施、但仍須各自保留獨立容器時，SageMaker AI 多容器端點（multi-container endpoints）非常實用。在此情境中，關鍵限制是 XGBoost 與 PyTorch 模型必須保留各自的框架專屬服務映像檔，且每次請求只需要呼叫其中一個模型。多容器端點完全契合此模式，因為應用程式可在整併託管資源的同時，將請求直接導向應處理該請求的容器。詳見 AWS 文件 SageMaker AI multi-container endpoints [https://docs.aws.amazon.com/sagemaker/latest/dg/multi-container-endpoints.html]。

多模型端點（multi-model endpoint）則是另一種成本最佳化模式。它非常適合大量模型可由同一個服務容器載入的情況（通常因為使用相同的框架或服務堆疊），但當每個模型必須保留獨立映像檔時並不合適。推論管線（inference pipeline）也不同：它會對同一個請求依序串聯多個容器，適合特徵轉換後接續預測的流程，而非選擇呼叫單一獨立模型。如需比較，請參閱 SageMaker AI multi-model endpoints [https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html] 與 SageMaker AI inference pipelines [https://docs.aws.amazon.com/sagemaker/latest/dg/inference-pipelines.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項不正確，因為推論管線是為循序處理而設計的，例如先進行前處理再進行預測。應用程式每次請求只需呼叫其中一個模型，強迫每個請求經過兩個容器會增加不必要的延遲與運算量。
- **B.** 此選項正確，因為 SageMaker AI 多容器端點可以在單一端點背後託管多個容器。應用程式可針對單次請求直接呼叫對應的容器，有助於整併使用率偏低的託管資源，且無須強迫將模型合併為單一映像檔。
- **C.** 此選項不正確，因為多模型端點最適合多個模型可由同一個容器與框架提供服務的情境。本情境要求保留兩個不同框架專屬的服務映像檔，因此單一共享服務容器無法滿足需求。
- **D.** 此選項不正確，因為它需要將模型重新建置為單一服務映像檔，而這正是團隊希望避免的做法。同時也會帶來額外的自訂路由與封裝工作，而 SageMaker AI 多容器端點正是用來減少這類負擔的。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 SageMaker AI 端點整併與託管成本最佳化模式（MME、MCE、Inference Pipeline）的差異。關鍵條件是兩個模型分別使用不同框架映像檔（XGBoost 與 PyTorch）、每次請求只呼叫其一，且不可重建成單一映像檔。因此應選用支援直接呼叫個別容器的 Multi-Container Endpoint（MCE）。
- **🔍 各選項用途**：
  - **A.** SageMaker Inference Pipeline 用於將單一請求依序串接多個容器（如前處理接推論），不適合每次僅需呼叫其中一個獨立模型的情境。
  - **B.（✅ 正解）** SageMaker Multi-Container Endpoint（MCE）允許在單一端點共享資源託管多個不同框架的容器，並依請求直接路由至指定容器，完全符合本題需求。
  - **C.** SageMaker Multi-Model Endpoint（MME）適合大量模型共用同一個框架與服務容器動態載入，無法同時保留獨立的 XGBoost 與 PyTorch 服務映像檔。
  - **D.** 自行合併成單一自訂容器並撰寫內部路由邏輯，不僅增加維護負擔，也直接違反題目「不重建為單一服務映像檔」的限制。

---

## 第 52 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家公共圖書館系統正在推出生成式 AI 參考諮詢助理。讀者在聊天訊息中可能會輸入會員編號、電話號碼或電子郵件地址。助理也可能從檢索到的上下文中，生成包含相同類型敏感值的回應。工程團隊必須在即時對話期間遮蔽（mask）敏感值，且必須在任何請求或回應被保留作為日後模型改進用途之前完成處理。哪一項解決方案能以最少的自訂程式碼滿足這些需求？

<details>
<summary>查看英文原題</summary>

A public library system is launching a generative AI reference assistant. Patrons might enter membership numbers, phone numbers, or email addresses in chat messages. The assistant can also generate responses that include the same types of sensitive values from retrieved context. The engineering team must mask sensitive values during live conversations, before any request or response is kept for later model improvement. Which solution will meet these requirements with the LEAST custom code?

</details>

### 選項
- **A.** 使用 AWS KMS 金鑰加密包含會員編號、電話號碼與電子郵件地址的聊天紀錄。
- **B.** 設定 Amazon Bedrock Guardrails 敏感資訊篩選器（sensitive filters），遮蔽內建的 EMAIL 與 PHONE 類型，並搭配會員編號的正規表示式（regex）。 ✅ **[正確答案]**
- **C.** 在將清理後的對話加入日後的訓練資料集之前，使用 Amazon Comprehend 對已封存的對話紀錄進行去識別化（redact）。
- **D.** 執行 AWS Glue DataBrew 配方（recipe），對已儲存的聊天匯出檔案中的會員編號、電子郵件地址與電話號碼進行雜湊處理。

### 正確答案與中文解析
**正確答案**：`B`

針對即時生成式 AI 應用程式，正確的控制措施是在請求與回應路徑上套用執行時期防護機制。Amazon Bedrock Guardrails 的敏感資訊篩選器可偵測支援的 PII 類型並執行遮蔽（mask）動作，而自訂正規表示式（regex）篩選器則可涵蓋特定組織的識別碼，例如圖書館會員編號。請參閱 Amazon Bedrock Guardrails sensitive information filters [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html]。

如果目標是避免保留原始敏感值以供日後模型改進，應用程式必須儲存經過防護與遮蔽後的提示詞與回應。請勿假設經過 guardrail 遮蔽的輸出會自動淨化所有相關產物（例如模型呼叫日誌或 guardrail 追蹤欄位），因為視日誌與追蹤設定而定，這些資料仍可能包含原始請求細節。離線準備工具對已儲存的資料集依然有用：AWS Glue DataBrew 與 Amazon Comprehend 可協助在分析或訓練前清理歷史對話紀錄，而 AWS KMS 加密則是保護靜態資料而非將數值匿名化。

**各選項官方回饋（中文）**：
- **A.** 此選項不正確，因為加密僅保護靜態資料，並不會將敏感值匿名化或去識別化。經授權的系統與使用者在解密後仍可讀取原始 PII。
- **B.** 此選項正確，因為 Amazon Bedrock Guardrails 可在執行時期對提示詞與模型回應套用敏感資訊篩選器。電子郵件與電話號碼可使用內建的 PII 偵測功能，而會員編號則可使用自訂正規表示式篩選器處理。
- **C.** 此選項不正確，因為該行動針對的是已封存的紀錄與後續訓練資料準備。題目要求是在即時互動期間、於請求與回應被保留之前就遮蔽敏感值。
- **D.** 此選項不正確，因為 AWS Glue DataBrew 用於離線資料準備工作流程。對已儲存的匯出檔案進行雜湊無法在對話資料保留之前保護即時的提示詞與回應。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查生成式 AI 應用的即時 PII 敏感資訊防護。情境關鍵需求是在「即時對話期間」同時對輸入與輸出遮蔽標準 PII（電話、Email）與自訂格式（會員編號），並在資料保留前完成，且需最少自訂程式碼。Amazon Bedrock Guardrails 內建 PII 篩選與自訂 regex 遮蔽功能完全契合此需求。
- **🔍 各選項用途**：
  - **A.** AWS KMS 用於靜態資料加密，解密後原始敏感資訊依然存在，無法達成遮蔽或去識別化要求。
  - **B.（✅ 正解）** Amazon Bedrock Guardrails 敏感資訊篩選器可在即時推論路徑中零程式碼遮蔽內建 EMAIL/PHONE 與自訂 regex（會員編號），完全符合即時防護與最少自訂程式碼的需求。
  - **C.** Amazon Comprehend 雖可偵測與清理 PII，但針對已封存紀錄做批次處理屬於事後離線作業，無法在即時對話保留前先遮蔽。
  - **D.** AWS Glue DataBrew 屬於離線視覺化資料準備工具，對已儲存匯出檔案進行雜湊無法攔截與遮蔽即時對話中的敏感資料。

---

## 第 53 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某活動售票平台的客服自動化團隊正在使用 Amazon Bedrock 建立一個包含兩個 action groups 的 agent。第一個 action group 會驗證客戶訂單並回傳一組短效的退款資格代碼；後續的 action group 需要在同一段對話中使用該代碼來提交退款申請。該代碼不得保留供未來對話使用，也不得與其他客戶共享。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

An event ticketing platform's support automation team is building an Amazon Bedrock agent with two action groups. One action group validates a customer order and returns a short-lived refund eligibility code. A later action group needs the code to submit the refund request during the same conversation. The code must not be retained for future conversations or shared with other customers.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 將代碼寫入由應用程式管理的暫存儲存空間，設定過期時間，並以對話 ID 作為鍵值（key）。 ✅ **[正確答案]**
- **B.** 將代碼建立索引至 knowledge base，並在當前退款流程中透過語意搜尋進行檢索。
- **C.** 將代碼儲存在 prompt template 變數中，並為當前退款流程發布一個新的 prompt version。
- **D.** 將代碼快取在 AWS Lambda 的全域變數中，並在當前退款流程中重複使用該數值。

### 正確答案與中文解析
**正確答案**：`A`

Agent 在協調工具呼叫時，經常需要保存少量短效的工作流程狀態。在此情境中，退款資格代碼既不是可供檢索的知識，也不是持久的客戶偏好，而是一個只應在當前對話活躍期間可用的暫時性數值。

最佳設計是將該數值存放在由應用程式管理的暫存儲存空間中，明確以對話為範圍並設定過期時間（TTL）。這種做法可將執行時期的工作流程狀態與 AI 成品（如可重複使用的 prompts、knowledge base 索引與模型版本）分離。關於 Amazon Bedrock 與 AgentCore 中的相關狀態管理概念，請參閱 Amazon Bedrock session management [https://docs.aws.amazon.com/bedrock/latest/userguide/sessions.html] 與 Amazon Bedrock AgentCore Memory [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html]。

核心權衡在於讓每個元件各司其職、符合其生命週期定位：Knowledge bases 支援對索引內容進行 RAG，Prompt Management 支援可重複使用且具版本控制的提示資產，而 Lambda 函式則實作工具邏輯。當需求是在單一工作流程內精確保存短效數值時，這些元件都不應被拿來當作臨時的狀態儲存空間。

**各選項官方回饋（中文）**：
- **A.** 對於必須在同一工作流程的不同步驟間保留、但不能成為持久知識的數值，暫存狀態儲存空間非常合適。將該數值與對話綁定並設定過期時間，可有效限制其在當前退款互動之外被重複使用。
- **B.** Knowledge base 適用於針對參考內容進行檢索增強生成（RAG），並不適合儲存單次對話的暫時性交易狀態。將短效退款代碼建立索引可能會使資料在對話結束後仍被保留，且會讓檢索依賴語意比對而非精確的工作流程上下文。
- **C.** Prompt templates 與 prompt versions 用於管理可重複使用的指令與結構化提示輸入。為每次客戶互動發布新的 prompt version，並不適合用來管理 agent 工作流程中可變動的執行時期狀態。
- **D.** Lambda 執行環境可能會被重複使用或替換，因此全域變數並非可靠的工作流程狀態儲存方式。如果暫存數值未正確限定於特定對話範圍內，這種做法還可能帶來資料隔離風險。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon Bedrock Agent 工作流程中的短效執行時期狀態（ephemeral runtime state）管理。核心需求是在同一對話的多個 action groups 之間傳遞精確的退款資格代碼，並嚴格限制其不得跨對話保留或跨客戶共享，因此必須與持久性知識庫或版本化提示資產區隔。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 應用程式管理的暫存儲存（如具 TTL 的快取/鍵值儲存）專為短效狀態設計；以對話 ID 為鍵並設定過期時間，最能兼顧跨步驟精確存取、生命週期控制與客戶隔離，故為正解。
  - **B.** Amazon Bedrock Knowledge Bases 用於對靜態或參考文件進行語意檢索（RAG），並非精確交易狀態儲存，會導致資料過度保留與語意誤檢。
  - **C.** Prompt Management 的 template 與 version 用於管理可重複使用的提示詞資產，頻繁為單次對話發布版本會造成版本膨脹且不適合保存動態執行狀態。
  - **D.** AWS Lambda 全域變數受限於執行環境的生命週期（冷啟動會遺失、暖啟動可能跨請求殘留），既不可靠又可能引發跨客戶資料外洩風險。

---

## 第 54 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某精準農業機器人團隊正在準備影像資料集，以訓練一個偵測病葉的分類器。病葉類別非常稀少，團隊計畫建立額外的少數類別訓練樣本。最終評估必須反映預期的生產環境盛行率（prevalence），且來自同一張原始影像的增強（augmented）副本不得同時出現在訓練資料與評估資料中。

ML 工程師應該採取哪項行動？

<details>
<summary>查看英文原題</summary>

A precision agriculture robotics team is preparing an image dataset to train a classifier that detects diseased leaves. The diseased class is rare, and the team plans to create additional minority-class training examples. The final evaluation must reflect the expected production prevalence, and augmented copies of the same original image must not appear in both training and evaluation data.

Which action should the ML engineer take?

</details>

### 選項
- **A.** 將驗證集與測試集平衡為相等的類別數量，然後在原始的不平衡訓練集上進行訓練。
- **B.** 在進行資料平衡之前，先建立分層（stratified）的訓練集、驗證集與測試集，接著僅對訓練集進行過採樣（oversample）。 ✅ **[正確答案]**
- **C.** 建立隨機的訓練集與驗證集，接著根據訓練結果進行調校，而不保留獨立的測試集。
- **D.** 先對整個資料集的少數類別進行過採樣，再隨機分割為訓練集、驗證集與測試集。

### 正確答案與中文解析
**正確答案**：`B`

處理類別不平衡（class imbalance）時，必須在訓練資料與評估資料之間建立明確界線。實務上的標準模式是先建立訓練集、驗證集與測試集，並盡可能使用分層抽樣（stratification）以確保稀有類別在各分割中都有代表，接著僅對訓練集套用過採樣（oversampling）或影像資料增強（image augmentation）。

這個順序至關重要，因為增強後的影像並非像新收集的真實世界影像那樣彼此獨立。如果同一張原始影像或其高度相似的增強版本同時出現在訓練集與驗證／測試集中，模型可能只是認出了已見過的內容，卻看似具備良好的泛化能力。

驗證集與測試集通常應維持接近生產環境的真實分佈，評估指標才能反映實際運作表現。如果團隊還需要類別平衡的診斷指標，可以將其作為額外分析計算，但不應暗中將主要的保留評估集（held-out evaluation）改造成不同的業務問題。

雖然 AWS 資料準備工具（例如 Amazon SageMaker Data Wrangler）可以成為前處理工作流程的一部分，但背後的 ML 原則是跨工具通用的：避免資料洩漏並保持評估資料的代表性。相關資料準備與轉換文件，請參閱 Prepare ML data with Amazon SageMaker Data Wrangler [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler.html]。

**各選項官方回饋（中文）**：
- **A.** 此做法會改變評估集的資料分佈，使報告的指標無法反映預期的生產環境盛行率。此外，它也未解決訓練資料不平衡的問題，可能導致模型對稀有類別學習不足。
- **B.** 此做法可確保評估資料保持生產環境的類別分佈，同時保證稀有類別在每個資料分割中都有代表樣本。僅在分割之後才進行過採樣，能防止訓練影像的增強版本洩漏到驗證集或測試集中。
- **C.** 此做法無法避免驗證集中稀有類別代表不足的問題。此外，在沒有獨立測試集的情況下進行調校，會削弱對模型在未見過的生產資料上表現的最終評估可靠度。
- **D.** 此做法可能會將相關或重複的增強樣本同時分配到訓練集與評估集中。這種資料洩漏（data leakage）會使驗證與測試指標看起來比實際生產環境的表現更好。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查處理類別不平衡（class imbalance）與資料增強（data augmentation）時的正確資料分割順序。核心限制是評估集必須反映生產環境的真實盛行率，且嚴格防止同一原始影像的增強副本跨集造成資料洩漏（data leakage）。
- **🔍 各選項用途**：
  - **A.** 平衡驗證/測試集會扭曲真實業務分佈，使評估指標失真，且放任訓練集不平衡無助於模型學習稀有病葉特徵。
  - **B.（✅ 正解）** 先分層抽樣（stratified split）確保各集維持原始盛行率與稀有類別覆蓋，再僅對訓練集過採樣，能徹底杜絕資料洩漏，故為正解。
  - **C.** 純隨機分割可能讓稀有類別在驗證集缺席，且缺乏獨立測試集會導致超參數調校過擬合，無法公正估計生產表現。
  - **D.** 先全集過採樣再分割是典型的資料洩漏反模式，會讓同一原始影像的增強副本落入訓練與評估兩側，虛增評估分數。

---

## 第 55 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某生命科學研究團隊的 AI 工程小組正在 Amazon Bedrock 上開發文獻回顧助理。該小組有兩個候選基礎模型（foundation models）以及多個 prompt variants。在正式發布前，小組需要一種可重複執行的測試方法，能夠在相同的評估輸入上比較回應品質，並協助選出最佳的性價比（price-to-performance）組合。

該小組應該實作哪種方法？

<details>
<summary>查看英文原題</summary>

A life sciences research team's AI engineering group is preparing a literature review assistant on Amazon Bedrock. The group has two candidate foundation models and several prompt variants. Before release, the group needs a repeatable testing approach that compares response quality on the same evaluation inputs and helps choose the best price-to-performance combination.

Which approach should the group implement?

</details>

### 選項
- **A.** 建立 Bedrock Prompt Management variants，在共用資料集上執行 Bedrock Evaluations，並將品質分數與 token 數量一起比較。 ✅ **[正確答案]**
- **B.** 為每個變體建立獨立的 Bedrock agents，將相同請求路由至各個 agent，並比較 action 呼叫次數。
- **C.** 為生成的回應建立完全比對（exact-match）單元測試，對每個變體執行測試，並推廣輸出最短的版本。
- **D.** 建立 SageMaker endpoint production variants，將有限的即時流量導向每個模型，並比較端點呼叫指標。

### 正確答案與中文解析
**正確答案**：`A`

在生成式 AI 測試中，最有用的比較基準通常是使用固定的提示詞或基準資料集，依據明確定義的品質標準進行評估。Amazon Bedrock Evaluations 可透過自動指標、人工審核或 LLM-as-judge 工作流程來比較模型輸出，並產出評估報告以比較候選模型與 prompts。詳情請參閱 Amazon Bedrock model evaluation [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html] 與 Amazon Bedrock model evaluation reports [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-report.html]。

Prompt Management 是在應用程式使用前管理可重複使用 prompts、提示變數以及 prompt versions 或 variants 的理想工具。將 prompt variants 與評估資料集結合，能讓團隊以可重複的方式偵測品質退化（regressions）並比較替代方案，無須依賴臨時的人工測試。請參閱 Amazon Bedrock Prompt management [https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html]。

性價比分析必須同時考量品質結果與成本訊號。基礎模型的推論成本主要由輸入與輸出 token 用量決定，因此 token 數量有助於評估較大的模型或較長的 prompt 是否值得投入額外成本。完全比對測試是提示詞測試的反模式，因為生成回應即使措辭不同仍可能滿足任務需求；而生產流量測試較適合後期驗證，而非發布前的受控提示評估。

**各選項官方回饋（中文）**：
- **A.** 此方法使用具版本控制的 prompt variants，並在相同的提示資料集上評估候選模型。將品質分數與 token 數量搭配分析，能支援務實的性價比決策，而非孤立地最佳化品質或成本。
- **B.** Agent 適用於應用程式必須自行決定何時使用工具或 knowledge bases 的情境。計算工具或 action 呼叫次數無法直接評估不同 prompts 與模型的回應品質，且 agent 還可能增加額外的模型呼叫與檢索成本。
- **C.** 由於基礎模型的有效回應在每次執行間可能會有所變化，完全字串比對相當脆弱。單純選擇最短的輸出也忽略了正確性、完整性、安全性與任務特定的品質標準。
- **D.** Production variants 適用於在即時流量下對託管於 SageMaker 的模型進行受控驗證。此方法並不提供針對 Bedrock prompt variants 的發布前提示測試框架，也無法在固定評估資料集上進行品質評分。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon Bedrock 生成式 AI 發布前的系統化模型與提示詞評估方法。核心需求是在固定評估輸入上「可重複比較」多個 FM 與 prompt variants 的品質，並結合成本指標做出最佳性價比決策。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Bedrock Prompt Management 用於版本化管理 prompt variants，搭配 Bedrock Evaluations 在共用資料集評分並對照 token 用量（直接反映推論成本），完整滿足品質與性價比比較，故為正解。
  - **B.** Bedrock Agents 用於自主調用工具與知識庫的代理編排，action 呼叫次數無法衡量文獻回顧的生成品質，反而徒增複雜度與成本。
  - **C.** Exact-match 單元測試不適合非決定性的生成式 AI 輸出，且以最短長度作為推廣標準會嚴重忽略準確性與完整性。
  - **D.** SageMaker endpoint production variants 用於 SageMaker 託管模型的線上 A/B 測試，與本題的 Bedrock 發布前離線品質評估需求不符。

---

## 第 56 題｜複選題（選 2 項）
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某工業設備製造商的 ML 工程團隊在 Amazon SageMaker AI 即時端點（real-time endpoint）上提供一個微調後的 transformer 模型。該端點必須回傳互動式回應，因此團隊無法使用離線批次處理。近期測試顯示該模型已超過所需的品質目標，但每次請求的延遲與 GPU 支出皆高於業務可接受的範圍。只要模型仍能通過評估資料集，團隊可以容忍小幅度的品質下降。

團隊應採取哪兩項行動來改善性價比權衡（price-performance tradeoff）？（選擇兩項）

<details>
<summary>查看英文原題</summary>

An industrial equipment manufacturer’s ML engineering team serves a fine-tuned transformer model on an Amazon SageMaker AI real-time endpoint. The endpoint must return interactive responses, so the team cannot use offline batch processing. Recent tests show that the model exceeds the required quality target, but per-request latency and GPU spend are higher than the business can accept. The team can tolerate a small quality decrease if the model still passes its evaluation dataset.

Which TWO actions should the team take to improve the price-performance tradeoff?

</details>

### 選項
- **A.** 提高最大生成 token 上限，並僅比較各請求的平均回應長度。
- **B.** 將現有模型蒸餾（distill）為較小的學生模型（student model），並在相同的評估資料集上進行驗證。 ✅ **[正確答案]**
- **C.** 對模型權重進行量化（quantize），並將評估分數、延遲與成本與現有端點進行比較。 ✅ **[正確答案]**
- **D.** 跳過迴歸評估（regression evaluation），直接部署可放入最低成本執行個體的最小相容模型。
- **E.** 將端點擴展至更大的 GPU 執行個體，並僅針對觀察到的最低請求延遲進行最佳化。

### 正確答案與中文解析
**正確答案**：`B, C`

對於互動式的 SageMaker AI 端點而言，工作負載仍需要即時推論，因此最優先的改進方向是在保留足夠品質的前提下，降低模型本身的資源需求。當模型表現高於所需門檻時，量化（quantization）與知識蒸餾（knowledge distillation）都是值得評估的實用壓縮技術，因為它們能有效減少記憶體佔用、運算需求、延遲與成本。

關鍵的工程紀律在於實際量測各項權衡，而不是假設最小或最快的選項就是最佳選擇。模型壓縮可能會降低準確度或回應品質，因此候選模型必須在相同的評估資料集上進行測試，並將結果與延遲及成本數據一併比較。SageMaker 的推論成本最佳化指引強調選擇合適的推論配置並量測成本效能權衡，詳見 SageMaker AI inference cost optimization [https://docs.aws.amazon.com/sagemaker/latest/dg/inference-cost-optimization.html]。針對生成式工作負載，延遲、吞吐量與成本應作為整體指標一起評估，而非孤立看待，相關內容可參閱 SageMaker AI generative inference recommendations [https://docs.aws.amazon.com/sagemaker/latest/dg/generative-ai-inference-recommendations.html]。

**各選項官方回饋（中文）**：
- **A.** 提高輸出 token 上限通常會讓模型執行更多運算，進而增加延遲與推論成本。僅比較回應長度也忽略了必要的品質門檻與實際的服務成本權衡。
- **B.** 知識蒸餾（knowledge distillation）會訓練較小的模型來近似較大模型的行為。當現有模型具備品質餘裕，且團隊在驗證後可接受受控的品質微幅下降時，此方法非常適用。
- **C.** 量化是一種模型壓縮技術，透過以較低精度表示模型權重來降低記憶體與運算需求。由於量化可能會改變模型行為，團隊在正式推廣前應先比較品質、延遲與成本。
- **D.** 未經評估即選擇最小模型是一種反模式，因為它在證明工作負載仍符合品質需求之前就過度最佳化成本。成本最低的執行個體或模型成品不見得能提供可接受的延遲、可靠性或任務效能。
- **E.** 使用更大的 GPU 執行個體或許能降低延遲，但通常會提高服務成本，且未能解決模型本身資源需求過高的問題。在成本同樣是限制條件的情況下，僅最佳化延遲會導致不佳的性價比結果。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查即時推論模型的壓縮與成本效能最佳化。情境具備三個關鍵線索：必須維持即時互動（不可改批次）、現有模型品質有餘裕可容忍小幅下降、必須同時降低延遲與 GPU 成本，因此適合採用模型壓縮技術並嚴格驗證品質。
- **🔍 各選項用途**：
  - **A.** 調高最大生成 token 上限只會增加生成時間與推論成本，與降延遲、降成本的目標背道而馳。
  - **B.（✅ 正解）** 知識蒸餾（Knowledge Distillation）將大模型能力轉移至小模型，大幅減少參數量與推論資源需求，並在同份評估集驗證品質，故為正解之一。
  - **C.（✅ 正解）** 模型量化（Quantization）透過降低權重數值精度（如 FP16/INT8）來節省 GPU 記憶體並加速運算，同時對照品質、延遲與成本，故為正解之一。
  - **D.** 跳過迴歸評估直接選最小模型違反 ML 驗證紀律，無法保證模型仍通過評估資料集的品質門檻。
  - **E.** 升級更大 GPU 執行個體雖可能降延遲，但會進一步推高 GPU 支出，無法解決成本過高的業務限制。

---

## 第 57 題｜複選題（選 2 項）
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某都市大眾運輸機構的 ML 團隊正在準備儲存於 Amazon S3 的乘客問題回報資料，以在 Amazon SageMaker AI 中訓練文字分類器。大多數已標註的回報都來自市中心鐵路車站；來自無障礙復康巴士（paratransit）乘客與外圍行政區公車路線的回報使用了不同的措辭且數量稀少，儘管這些乘客在生產環境中將非常常見。團隊希望在資料準備階段降低代表性偏差（representation bias），並評估模型對這些乘客的表現。

團隊應該採取哪兩項行動？（選擇兩項）

<details>
<summary>查看英文原題</summary>

An urban transit agency's ML team is preparing customer issue reports that are stored in Amazon S3 to train a text classifier in Amazon SageMaker AI. Most labeled reports come from city-center rail stations. Reports from paratransit riders and outer-borough bus routes use different wording and are rare, even though these riders will be common in production. The team wants to reduce representation bias during preparation and evaluate whether the model works for these riders.

Which actions should the team take? (Select TWO.)

</details>

### 選項
- **A.** 在訓練集與評估集中重複複製代表性不足的紀錄，直到其數量與最大路線類別完全一致。
- **B.** 在資料增強之前，先使用真實且接近生產環境的紀錄建立保留評估集（held-out evaluation split），並僅對訓練集進行增強。 ✅ **[正確答案]**
- **C.** 在開始進行斷詞（tokenization）與模型訓練之前，先刪除所有回報中的方言詞彙與稀有路線名稱以進行正規化。
- **D.** 使用 SageMaker Data Wrangler 自訂轉換（custom transforms），在保留原始標籤的前提下，為代表性不足的路線措辭新增訓練樣本。 ✅ **[正確答案]**
- **E.** 從每個資料分割中移除市中心紀錄，直到每個路線類別都擁有相同數量的訓練樣本。

### 正確答案與中文解析
**正確答案**：`B, D`

當訓練集無法反映模型部署後會遇到的語言、情境或使用者群體時，就會產生代表性偏差（representation bias）。一種實務上的緩解方法是領域特定的資料增強（domain-specific augmentation），在保留原始意圖與標籤的前提下，新增或修改訓練樣本以涵蓋代表性不足的術語與案例。

Amazon SageMaker Data Wrangler 支援資料準備工作流程與自訂轉換（custom transforms），因此可用於在訓練前實作受控的前處理與增強步驟。保留評估集應在資料增強之前，由真實且接近生產環境的紀錄建立，因為評估的目的是檢驗模型是否能泛化至真實乘客的回報，而不是測試它能否辨識重複或合成的變體。相關 AWS 文件請參閱 Amazon SageMaker Data Wrangler [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler.html]。

跨分割重複複製紀錄是一種反模式，因為它可能造成資料洩漏並高估模型品質。從所有分割中移除大量有效紀錄同樣有害，因為被移除的紀錄代表了合法的生產流量。正規化在去除無關雜訊時很有幫助，但刪除方言詞彙或路線名稱反而會抹除模型正需要改善處理的群體訊號。

**各選項官方回饋（中文）**：
- **A.** 此做法不正確，因為將相同紀錄複製到訓練集與評估集中會造成樣本洩漏並虛增評估指標。單純複製也不會增加新的措辭、術語或情境，因此對於緩解代表性偏差的效果非常有限。
- **B.** 此做法正確，因為評估資料應該衡量模型在真實樣本上的表現，而非在可能與訓練紀錄相似的合成或修改樣本上。將資料增強限制在訓練集內，能降低洩漏風險，並讓團隊更準確掌握模型對代表性不足乘客的表現。
- **C.** 此做法不正確，因為它移除了模型需要向代表性不足群體學習的關鍵措辭。文字正規化應減少無關變異，而不應抹除領域特定術語或改變樣本原本的語意。
- **D.** 此做法正確，因為領域特定的資料增強可以提升訓練資料對代表性不足的術語、措辭與情境的涵蓋率。團隊可在資料準備期間使用 SageMaker Data Wrangler 套用自訂轉換，但新增的樣本必須維持原本的語意與標籤。
- **E.** 此做法不正確，因為強制在所有分割中達成數量相等會丟棄大量有用的紀錄，並扭曲預期的生產環境分佈。雖然欠採樣（downsampling）在某些情境下可行，但本題並未顯示市中心回報是無效資料，也不應從評估資料中將其移除。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查文字分類任務中的代表性偏差（representation bias）緩解與正確的評估設計。核心需求是補強少數乘客群體（復康巴士與外圍公車）的特殊措辭覆蓋率，同時確保評估集基於真實資料且無資料洩漏。
- **🔍 各選項用途**：
  - **A.** 跨訓練集與評估集重複複製樣本會導致資料洩漏，且單純複製無法增加新的詞彙與表達多樣性。
  - **B.（✅ 正解）** 增強前先以真實資料切出保留評估集、僅增強訓練集，可避免資料洩漏並確保評估結果反映真實乘客回報表現，故為正解之一。
  - **C.** 刪除方言與稀有路線名稱會抹除關鍵的領域與群體特徵，反而加劇模型對少數群體的識別偏差。
  - **D.（✅ 正解）** SageMaker Data Wrangler 自訂轉換可在保留標籤下執行領域特定文字增強，有效補充稀有路線措辭的訓練覆蓋率，故為正解之一。
  - **E.** 在所有分割強制欠採樣移除市中心資料會浪費有效訓練資訊，並扭曲評估集的真實生產流量分佈。

---

## 第 58 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某製藥公司的法規事務團隊在 Amazon S3 中維護核准的處方資訊與內部審查備忘錄，供 Amazon Bedrock Knowledge Bases RAG 助理使用。撰稿人員每週都會修改與刪除來源文件。該助理絕不可發布包含過時向量索引檢索結果的版本，且 ML 工程師需要一個可重複執行、人工檢查最少化的文件更新流程。

ML 工程師應使用哪種方法來更新 RAG 語料庫？

<details>
<summary>查看英文原題</summary>

A pharmaceutical regulatory affairs team maintains approved prescribing information and internal review memos in Amazon S3 for an Amazon Bedrock Knowledge Bases RAG assistant. Writers revise and delete source documents throughout the week. The assistant must not be released with retrieval results from a stale vector index, and the ML engineer needs a repeatable document refresh process with minimal manual checks.

Which approach should the ML engineer use to refresh the RAG corpus?

</details>

### 選項
- **A.** 增大 chunk size，將修改後的檔案上傳至新的 S3 前綴（prefix），並指示助理同時搜尋舊語料庫與更新後的語料庫。
- **B.** 在來源變更後啟動 Knowledge Bases ingestion job，監控作業結果、驗證抽樣檢索，然後再推廣更新後的語料庫。 ✅ **[正確答案]**
- **C.** 更新 S3 物件，並依賴每次模型呼叫在執行時期自動重新解析變更的檔案、重新生成 embeddings 並替換過時的 chunks。
- **D.** 在 notebook 中僅為編輯過的檔案建立 embeddings，將向量直接寫入向量儲存庫，並繞過託管的 Knowledge Bases ingestion 工作流程。

### 正確答案與中文解析
**正確答案**：`B`

在 RAG 應用程式中，來源文件與檢索索引是兩個獨立的層面。Amazon Bedrock Knowledge Bases 會擷取來源資料、進行解析與切塊（chunking）、建立 embeddings 並更新向量儲存庫，讓使用者查詢能檢索到相關上下文。當文件新增、修改或刪除時，必須先同步索引，應用程式才能將更新後的語料庫視為可用。

實務上的標準模式是啟動 ingestion job、等待作業完成，並在推廣前驗證具代表性的檢索查詢。這一點非常重要，因為檔案成功上傳至 Amazon S3 並不自動代表檢索層已包含新 chunks、已移除過時 chunks 或保留了有用的中繼資料。關於 Knowledge Bases 在擷取期間處理資料的說明，請參閱 Amazon Bedrock Knowledge Bases data processing [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-data.html]；關於同步行為，請參閱 Amazon S3 data source connector for Knowledge Bases [https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html]。

手動更新向量在此情境中是反模式，因為它繞過了 knowledge base 工作流程專為協調解析、切塊、嵌入、中繼資料與刪除處理而設計的託管機制。較大的 chunks 或並行語料庫或許適用於其他檢索實驗，但無法解決本題核心需求：讓向量索引與最新來源文件保持同步，並在發布前驗證檢索品質。

**各選項官方回饋（中文）**：
- **A.** 更改 chunk size 並無法解決索引同步問題，而同時搜尋舊語料庫仍會回傳過時或重複的上下文。這種做法也會在來源文件被刪除後，更難判斷哪些內容是可信的。
- **B.** 此方法利用託管的資料擷取（ingestion）工作流程，將變更後的來源內容重新處理為 chunks、embeddings 與向量索引更新。監控作業結果並驗證檢索有助於確保更新後的語料庫在助理發布前已正確就緒。
- **C.** 模型呼叫使用的是 knowledge base 現有的檢索索引。單純更新 Amazon S3 中的來源檔案，並不會自動保證下一次使用者請求時向量索引已經完成更新。
- **D.** 手動寫入向量會增加維運負擔，且可能造成來源文件、chunks、中繼資料（metadata）與託管 knowledge base 狀態之間的不一致。當文件被刪除或切塊（chunking）行為改變時，這種做法也非常容易出錯。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon Bedrock Knowledge Bases 的 RAG 語料庫同步與更新流程。核心需求是在 S3 來源文件頻繁修改與刪除時，以最少人工介入確保向量索引不殘留過時資料，並在發布前確認檢索正確性。
- **🔍 各選項用途**：
  - **A.** 調大 chunk size 與同時查詢新舊語料庫無法同步刪除的文件，反而會讓過時與重複內容混入檢索結果。
  - **B.（✅ 正解）** 透過託管的 Knowledge Bases ingestion job 自動處理增量更新、刪除與向量重索引，搭配作業監控與抽樣檢索驗證，最符合低維運與防過時需求，故為正解。
  - **C.** Bedrock 模型推論時僅查詢既有向量索引，不會在執行時期自動重新解析 S3 檔案或重建 embeddings。
  - **D.** 在 notebook 手動寫入向量會繞過託管同步狀態，難以正確追蹤刪除文件與 metadata 一致性，維運成本與出錯率皆高。

---

## 第 59 題｜複選題（選 2 項）
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某串流分析供應商的 ML 基礎架構團隊在 Amazon SageMaker AI 上使用 GPU 執行個體訓練並部署 transformer 模型。一個新的 PyTorch 模型在訓練期間失敗，即使團隊調低了 batch size，模型狀態與活化值（activations）仍無法容納於 GPU 記憶體中。在推論方面，三個微調後的基礎模型共同運行在單一即時端點後方，其中一個模型的需求經常出現尖峰，而另外兩個模型則保持穩定。團隊希望能在不將所有託管模型等比例擴展的情況下，單獨為繁忙的模型增加容量。

團隊應採取哪兩項行動？（選擇兩項）

<details>
<summary>查看英文原題</summary>

A streaming analytics vendor's ML infrastructure team trains and serves transformer models on Amazon SageMaker AI with GPU instances. A new PyTorch model fails during training because model state and activations do not fit in GPU memory, even after the team lowers the batch size. For inference, three fine-tuned foundation models run behind one real-time endpoint, and demand for one model often spikes while the others stay steady. The team wants capacity to grow for the busy model without scaling all hosted models equally.

Which TWO actions should the team take?

</details>

### 選項
- **A.** 使用 Bedrock cross-Region inference profiles，並將現有的 SageMaker 端點呼叫路由至多個支援的區域。
- **B.** 使用 SageMaker inference components，並為每個託管模型附加獨立的擴展政策（scaling policy）。 ✅ **[正確答案]**
- **C.** 使用 SageMaker multi-model endpoints，並依賴容器模型快取（container model caching）讓每個模型獨立擴展。
- **D.** 針對 PyTorch 訓練作業使用 SageMaker model parallelism，並搭配最佳化器狀態分片（optimizer-state sharding）或活化檢查點（activation checkpointing）。 ✅ **[正確答案]**
- **E.** 使用排程端點容量擴充，並將 CloudWatch 使用率分析延後至尖峰流量過後再進行。

### 正確答案與中文解析
**正確答案**：`B, D`

本情境中的 GPU 工作負載擴展包含兩個不同面向：讓大型訓練作業能容納於可用加速器中，以及讓推論容量能隨個別託管模型的需求調整。SageMaker model parallelism 專為無法放入單張 GPU 的大型 PyTorch 模型設計，其中最佳化器狀態分片（optimizer-state sharding）與活化檢查點（activation checkpointing）等技術可透過分散狀態或在反向傳播時重新計算特定活化值，來有效降低 GPU 記憶體壓力。

在推論方面，SageMaker inference components 比將整個端點視為單一未區分資源池更為合適。它讓團隊能在共享的託管基礎架構上將各模型作為獨立可部署單位進行管理，進而支援符合各模型流量模式的獨立擴展政策，避免所有託管模型被迫同步擴展。

Cross-Region inference profiles 適用於 Amazon Bedrock 工作負載，但無法擴展現有的 SageMaker AI 端點。Multi-model endpoints 可透過提高利用率與快取模型來降低成本，但快取不等於獨立的單模型容量擴展。在未先量測使用率的情況下進行排程擴展亦違背良好的 ML 維運實務，因為 GPU 容量決策應由實際觀察到的需求、延遲與資源指標驅動。

更多資訊請參閱 AWS 文件：SageMaker model parallelism [https://docs.aws.amazon.com/sagemaker/latest/dg/model-parallel.html] 與 SageMaker inference components [https://docs.aws.amazon.com/sagemaker/latest/dg/inference-components.html]。

**各選項官方回饋（中文）**：
- **A.** Cross-Region inference profiles 是供 Amazon Bedrock 模型呼叫使用的功能，無法用來擴展現有的 SageMaker AI 端點。此做法也會改變推論服務路徑，不符合既定的運作限制。
- **B.** Inference components 讓團隊能將端點上的每個託管模型視為獨立管理的單位。獨立的擴展政策可讓容量隨各模型的流量模式彈性調整，而不必將整個端點視為單一資源池一起擴展。
- **C.** Multi-model endpoint 可透過共享基礎架構與按需載入模型來提升資源利用率，但模型快取並無法提供團隊針對不均勻基礎模型流量所需的單一模型獨立擴展控制。
- **D.** 此做法透過將模型運算拆分至多張 GPU 並減少儲存的訓練狀態，直接解決訓練時的 GPU 記憶體壓力。活化檢查點以額外運算換取更低的記憶體用量，非常適合模型無法放入單一裝置的情境。
- **E.** 排程擴展雖可在已知時段增加容量，但它是粗粒度地擴展整個端點容量，而非僅擴展繁忙的模型。延後指標收集更是最佳化反模式，因為擴展決策應建立在觀察到的使用率與工作負載行為之上。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題同時考查 SageMaker AI 的兩大 GPU 擴展課題：(1) 訓練期模型狀態與活化值超出單張 GPU 記憶體（降 batch size 仍 OOM）；(2) 推論期單一端點託管多個 FM，需針對單一尖峰模型獨立擴展容量。
- **🔍 各選項用途**：
  - **A.** Bedrock cross-Region inference profiles 用於 Bedrock 跨區域流量分散，與 SageMaker AI 端點架構無關。
  - **B.（✅ 正解）** SageMaker inference components 允許在共用端點上為每個模型分配獨立運算資源並綁定專屬 Auto Scaling 政策，完美解決單模型尖峰獨立擴展需求，故為正解之一。
  - **C.** SageMaker multi-model endpoints 適合大量小型模型按需載入快取，不提供單一大型 FM 的細粒度獨立擴展控制。
  - **D.（✅ 正解）** SageMaker model parallelism 搭配 optimizer-state sharding 與 activation checkpointing，專為解決超大 PyTorch 模型突破單 GPU 記憶體上限而設計，故為正解之一。
  - **E.** 排程擴展只能粗粒度擴展整個端點，無法針對單一繁忙模型精準擴容，且延後觀測指標不利於依據真實負載調校。

---

## 第 60 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某區域博物館聯盟的數位典藏團隊使用 Amazon Bedrock Knowledge Bases 維護一個 RAG 聊天機器人。工程師經常提議調整檢索參數與篩選條件（filters），而在需要變更切塊（chunking）策略時，他們會先以新的切塊策略建立或重新部署資料來源或 knowledge base，再啟動 ingestion job。近期一次使用新設定的手動更新改善了某個展覽的回應，卻讓常見訪客問題的回答品質惡化。團隊需要一套管線編排機制，將 RAG 變更視為可發布的成品（releasable artifacts），並防止低品質的更新觸及使用者。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A regional museum consortium's digital archives team maintains a RAG chatbot by using Amazon Bedrock Knowledge Bases. Engineers frequently propose changes to retrieval parameters and filters, and when chunking changes are needed, they create or redeploy a data source or knowledge base with the new chunking strategy before starting an ingestion job. A recent manual refresh using new settings improved one exhibit's response but degraded answers for common visitor questions. The team needs pipeline orchestration that treats RAG changes as releasable artifacts and prevents low-quality refreshes from reaching users.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 將 knowledge base 檢索設定與應用程式程式碼一同進行版本控制，在 CI/CD 中執行固定的 RAG 評估資料集，並僅推廣通過驗證的建置。 ✅ **[正確答案]**
- **B.** 僅在 Amazon Bedrock Prompt Management 中對 prompt templates 進行版本控制，將檢索設定留在管線之外，並使用完全比對（exact-match）回應測試。
- **C.** 排程每晚更新向量儲存庫，每次更新後自動部署最新的檢索設定，並在發布後透過訪客回饋追蹤品質退化。
- **D.** 在 Bedrock 主控台中變更 knowledge base 檢索設定，在每次發布後由策展人進行臨時搜尋測試，並回滾被回報的品質退化。

### 正確答案與中文解析
**正確答案**：`A`

RAG 系統的可部署成品（deployable artifacts）比一般應用程式程式碼更多。除了提示詞與模型選擇之外，knowledge base 與檢索設定（如檢索參數與篩選條件）皆會顯著影響最終傳遞給基礎模型的上下文內容。切塊策略（chunking strategy）也是 RAG 發布介面的一部分，但它是透過以預期的切塊策略建立或重新部署相關資料來源或 knowledge base 設定來處理，而非將切塊視為簡單的可變同步設定。

實務上的 CI/CD 流程會在檢索設定或 knowledge base 配置發生變更時，自動執行固定的提示詞與評估資料集。評估應根據門檻對檢索相關性與回答品質進行評分，而非要求完全字串比對，因為生成式模型的輸出在每次執行間可能略有差異但依然合格。Amazon Bedrock Knowledge Bases 透過將模型連接至已索引的資料來源來支援 RAG，而發布流程應在使用者依賴之前先驗證更新後的檢索行為。更多資訊請參閱 Knowledge bases for Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html] 與 What is AWS CodePipeline? [https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項將檢索設定視為具版本控制的 AI 成品，而非未受管理的主控台設定。在管線中執行固定評估資料集，有助於在推廣更新後的 RAG 設定前，及早偵測檢索與回答品質退化（regressions）。
- **B.** Prompt templates 固然是重要的 AI 成品，但 RAG 行為同樣取決於 knowledge base 與檢索設定。完全字串比對不適合生成式 AI 測試，因為有效的模型回應可能每次措辭不同，卻仍符合品質標準。
- **C.** 當來源內容按固定節奏變動時，排程更新很有用，但每次更新後就自動部署並未在推廣前驗證品質。依賴訪客回饋屬於被動反應，往往在使用者已經收到不良回答後才能發現退化。
- **D.** 手動主控台變更無法為檢索設定提供可靠的版本歷史或可重複的發布流程。發布後的臨時搜尋也無法防止低品質的更新觸及使用者。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 RAG 系統的 CI/CD（LLMOps）發布治理。核心需求是將檢索參數、篩選器等 RAG 配置納入版本控管，並在部署前透過固定評估資料集進行自動化品質把關（gate），防止局部最佳化導致整體回答退化。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 將檢索配置與程式碼一同版本控管，並於 CI/CD 管線執行固定 RAG 評估集，僅放行達標版本，完整實現事前品質把關與可追溯發布，故為正解。
  - **B.** 僅控管 Prompt Management 會遺漏影響 RAG 品質關鍵的檢索參數，且 exact-match 測試不適用於生成式回答評估。
  - **C.** 每晚無條件自動部署並依賴上線後使用者回饋屬於事後補救，無法阻止低品質設定流入生產環境。
  - **D.** 透過主控台手動修改與上線後人工抽測缺乏版本追蹤與自動化驗證，既不可重複也無法事前防堵品質退化。

---

## 第 61 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某海洋保育非營利組織的 ML 團隊正在準備水下珊瑚礁影像，以訓練一個模型來依面積估算珊瑚、藻類、沙地與開放水域的覆蓋率。標註資料必須顯示每個相關像素所屬的類別。團隊不需要跨影片影格追蹤物體移動。

團隊應使用哪種標註（annotation）方法？

<details>
<summary>查看英文原題</summary>

A marine conservation nonprofit's ML team is preparing underwater reef images to train a model that estimates coral, algae, sand, and open-water coverage by area. The labeled data must show which class each relevant pixel belongs to. The team does not need to track movement across video frames.

Which annotation approach should the team use?

</details>

### 選項
- **A.** 為每張影像標註單一影像分類（image classification）標籤，以識別主要的珊瑚礁狀態。
- **B.** 使用語意分割遮罩（semantic segmentation masks）標註影像，為每個相關像素指派類別。 ✅ **[正確答案]**
- **C.** 使用物件偵測框（object detection boxes）標註每個可見區域，以標記材質的概略位置。
- **D.** 使用命名實體標籤（named entity tags）標註資料集，以識別影像說明文字中的棲地術語。

### 正確答案與中文解析
**正確答案**：`B`

選擇資料標註任務時，應使標籤類型與模型必須學習的目標相符。語意分割（semantic segmentation）會為每個像素指派類別，非常適合重視邊界與面積覆蓋率的問題，例如在影像中區分珊瑚、藻類與沙地。

影像分類（image classification）適用於單一標籤即可描述整張影像的情境，但會遺失位置與邊界資訊。物件偵測（object detection）適用於需要標示物件框與類別的任務，但矩形框僅為概略範圍，會在不規則形狀周圍包含大量背景像素。命名實體辨識（named entity recognition）則適用於文字，而非影像區域。

資料標註的一般原則是產出在結構上有效且在語意上可供下游模型信賴的標籤。人工標註工作流程通常包含任務專屬指引、輸入資料、輸出清單（manifests）以及標註整合（consolidation），詳情請參閱 Amazon SageMaker Ground Truth 文件：human-in-the-loop labeling [https://docs.aws.amazon.com/sagemaker/latest/dg/sms.html] 與 annotation consolidation [https://docs.aws.amazon.com/sagemaker/latest/dg/sms-annotation-consolidation.html]。

**各選項官方回饋（中文）**：
- **A.** 影像分類只會為整張影像指派一個標籤。這無法顯示珊瑚、藻類、沙地或水域出現的位置，因此無法提供面積估算所需的像素層級監督訊號。
- **B.** 這是正確的方法，因為語意分割是針對像素而非整張影像或概略區域進行標註。當模型需要依類別估算面積覆蓋率時，此方法非常適合，因為像素層級的標籤能保留訓練所需的空間邊界。
- **C.** 物件偵測使用邊界框（bounding boxes）與類別來標記物件或區域。邊界框雖能指出概略位置，但無法標註每個像素，也無法精準捕捉不規則邊界以進行面積覆蓋率計算。
- **D.** 命名實體辨識（NER）是一項文字標註任務，用於標記人名、地名、組織或領域術語等實體。它不會為影像像素建立標籤，也無法訓練影像模型依面積區分珊瑚礁材質。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查電腦視覺任務中資料標註類型的選擇。核心需求是依面積估算水下珊瑚、藻類、沙地與水域等不規則區域的覆蓋率，且明確要求「像素層級」類別歸屬。
- **🔍 各選項用途**：
  - **A.** Image classification 僅為整張圖給定單一標籤，缺乏任何空間位置與像素資訊，無法計算面積佔比。
  - **B.（✅ 正解）** Semantic segmentation masks 為每個像素指派對應類別，能精確勾勒不規則棲地邊界並計算面積覆蓋率，故為正解。
  - **C.** Object detection 的矩形邊界框只能定位概略區域，會混入非目標背景像素，不適合精確面積估算。
  - **D.** Named entity recognition（NER）屬於 NLP 文字標註技術，與影像像素分類無關。

---

## 第 62 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某法律文件探索平台的 ML 團隊正在為合約條款準備語意搜尋索引。一個批次作業會從 Amazon S3 文件中擷取文字區塊（chunks），並呼叫 Amazon Bedrock 文字嵌入（text embedding）模型，再將向量寫入向量儲存庫。所選用的模型支援以多種向量維度（vector dimension）回傳 embeddings。多數文件區塊在每週更新之間並未變更，但團隊目前每次執行都會將所有區塊送入模型處理。ML 工程師必須在保留語意搜尋能力的前提下，降低經常性的資料準備成本。

ML 工程師應實作哪個解決方案？

<details>
<summary>查看英文原題</summary>

A legal discovery platform's ML team is preparing a semantic search index for contract clauses. A batch job extracts text chunks from Amazon S3 documents and invokes an Amazon Bedrock text embedding model before writing vectors to a vector store. The selected model can return embeddings at more than one vector dimension. Most document chunks do not change between weekly refreshes, but the team currently sends every chunk through the model on every run. The ML engineer must lower recurring preparation cost while preserving semantic search.

Which solution should the ML engineer implement?

</details>

### 選項
- **A.** 將 embeddings 替換為 TF-IDF 關鍵字雜湊，保留現有的向量儲存庫結構，並將所有搜尋改走關鍵字比對。
- **B.** 在每次 embedding 呼叫前套用 Amazon Bedrock Guardrails，在每個 prompt 中保留全部文件文字，並維持目前的向量維度。
- **C.** 保存未變更區塊的 embeddings，僅針對新增或修改的區塊重新生成 embeddings，並在評估後選擇合適的支援向量維度。 ✅ **[正確答案]**
- **D.** 每次執行皆為所有區塊重新生成 embeddings，將 Amazon S3 中的來源檔案進行壓縮，並維持目前的向量維度。

### 正確答案與中文解析
**正確答案**：`C`

Embedding 管線會將文字區塊轉換為數值向量，以便在向量儲存庫中進行相似度比對。對於語意搜尋而言，關鍵的準備工作包括建立穩定的區塊、使用合適的模型對區塊進行嵌入，並將產出的向量與足夠的中繼資料一起儲存，以判斷何時需要更新某個區塊。

每次更新都重新嵌入未變更的區塊是常見的成本反模式。每次 embedding 呼叫都會消耗模型資源，而每個儲存的向量都會增加向量儲存庫的儲存與索引成本。實務上的管線應追蹤區塊識別碼、內容雜湊檢查碼（checksums）、embedding 模型配置與前處理設定，讓未變更的區塊能夠重複使用既有向量；唯有在模型、切塊策略或正規化方式改變時，才重新生成受影響的向量。

向量維度是一項成本與品質的權衡。較高的維度可保留更多語意細節，但也會增加儲存與索引大小。當模型支援可設定維度時，ML 工程師應在各候選維度上評估檢索品質，並選擇符合工作負載檢索需求的最小維度。關於 Knowledge Bases 如何將區塊轉換為語意檢索向量的說明，請參閱 How Amazon Bedrock Knowledge Bases work [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html]；關於嵌入請求與回應欄位，請參閱 Amazon Titan Text Embeddings models [https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-titan-embed-text.html]。

**各選項官方回饋（中文）**：
- **A.** TF-IDF 關鍵字雜湊適用於詞彙比對（lexical matching），但無法提供與嵌入向量相同的語意表示。當使用者採用與來源文本不同的措辭時，此做法會削弱搜尋相似語意的能力。
- **B.** Guardrails 是用於落實負責任 AI 政策的執行時期防護機制，而非準備 embeddings 的成本控制工具。在 prompts 中保留所有文件文字並維持現有向量維度，並未解決不必要的重複嵌入或向量儲存庫膨脹問題。
- **C.** 此解決方案透過重複使用未變更區塊的向量來減少重複的 embedding 呼叫。選擇適當的支援向量維度也能在保留工作負載所需語意搜尋效果的同時，降低向量儲存與索引成本。
- **D.** 重新生成所有 embeddings 會讓經常性的模型呼叫成本居高不下。壓縮 Amazon S3 中的來源檔案雖可降低部分分析工作負載的儲存或掃描成本，但無法減少 embedding 呼叫次數或向量索引中所儲存向量的大小。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查語意搜尋 Embedding 管線的成本最佳化策略。核心痛點是每週批次更新重複計算大量未變更區塊的 embeddings，且模型支援可調向量維度，需在不犧牲語意搜尋的前提下降低呼叫與儲存成本。
- **🔍 各選項用途**：
  - **A.** TF-IDF 屬於詞彙精確比對技術，無法捕捉同義詞與上下文語意，違反保留語意搜尋的需求。
  - **B.** Amazon Bedrock Guardrails 用於內容安全與合規過濾，並非降低 embedding 批次計算或向量儲存成本的手段。
  - **C.（✅ 正解）** 快取並重用未變更區塊的向量可大幅減少重複推論費用，搭配評估後選用較低支援維度可同步節省向量索引儲存成本，故為正解。
  - **D.** 壓縮 S3 原始檔案對減少 Bedrock embedding API 呼叫量及向量儲存庫大小毫無幫助，無法解決主要成本瓶頸。

---

## 第 63 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某家居用品零售商的 ML 團隊正在準備客戶評論文字，以訓練情感分類（sentiment classification）模型。這些評論包含不一致的大小寫、雜散字元、縮寫以及產品專屬術語。團隊希望特徵表示具備一致性，同時完整保留評論原本的語意。

ML 工程師應使用哪種特徵工程（feature engineering）方法？

<details>
<summary>查看英文原題</summary>

A home furnishings retailer's ML team is preparing customer review text for a sentiment classification model. The reviews contain inconsistent capitalization, stray characters, abbreviations, and product-specific terminology. The team wants the feature representation to be consistent while keeping the intended meaning of the reviews intact.

Which feature engineering approach should the ML engineer use?

</details>

### 選項
- **A.** 清理大小寫與不需要的字元，接著使用為該模型選定的 tokenizer 對評論進行斷詞（tokenize）。 ✅ **[正確答案]**
- **B.** 從評論中移除所有稀有的產品術語，然後在縮短後的文字文件上訓練分類器。
- **C.** 將每則評論轉換為單一雜湊值（hash value），然後僅使用產生的數值識別碼訓練分類器。
- **D.** 將每則評論替換為固定長度的摘要，並在建立特徵之前丟棄原始文字。

### 正確答案與中文解析
**正確答案**：`A`

在處理文字特徵時，實務目標是在不抹除模型應學習訊號的前提下，提高樣本的一致性。Tokenization 會將文字切分為模型可處理的單位，而不同的 tokenizer 對同一個句子可能會產生不同的 tokens 與 token 數量。在斷詞前清理大小寫與不需要的字元，可減少無意間的格式變異，同時保留評論文字原本的語意。

特徵工程並不是隨便將原始資料轉成任何數值形式即可。將整則評論轉為單一雜湊值資訊損失過大，移除所有稀有詞彙會丟棄領域專有詞彙，而強制摘要則可能改變情感線索。較佳的思維模式是降低雜訊，同時將具代表性的語言、產品術語與和標籤相關的措辭完整留給模型。

Amazon SageMaker 文件提供了支援 ML 資料準備與模型工作流程的相關功能指引，詳情請參閱 Prepare ML data with Amazon SageMaker Data Wrangler [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler.html]。

**各選項官方回饋（中文）**：
- **A.** 此方法能建立一致的文字表示，同時保留情感模型需要學習的語意。Tokenization 會將文字轉換為模型可處理的單位，且所選的 tokenizer 會同時影響 token 數量與輸入表示。
- **B.** 稀有詞彙可能包含承載重要情感或產品上下文的領域專屬詞彙。不加區分地移除這些術語會降低訓練資料的代表性，並可能改變評論中的有用訊號。
- **C.** 將整則評論雜湊為單一識別碼會抹除詞序、詞彙出現與否以及對情感分類至關重要的語意訊號。雜湊值雖可用於某些文字特徵管線（如 feature hashing），但將整份文件替換為單一不透明數值並非合適的特徵表示。
- **D.** 摘要化可能會移除對情感標籤相當關鍵的細節，例如否定詞、語氣強度與特定產品抱怨。此做法增加了不必要的轉換步驟，且可能在模型看到訓練訊號前就改變原本的語意。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 NLP 情感分類任務中的文字前處理與特徵工程原則。核心要求是消除格式雜訊（大小寫不一、雜散字元）以確保輸入一致，同時保留產品術語與情感語意不失真。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 標準化大小寫、清除雜訊字元並使用模型對應的 tokenizer 進行斷詞，能兼顧特徵一致性與完整語意保留，故為正解。
  - **B.** 直接刪除稀有產品術語會遺失重要的領域上下文與抱怨對象，削弱情感判斷依據。
  - **C.** 將整篇評論壓成單一雜湊值會完全摧毀詞彙、詞序與語意結構，使分類模型無法學習任何文字特徵。
  - **D.** 預先摘要並丟棄原文可能漏掉否定語氣、情緒強度或細節抱怨，引入額外資訊失真。

---

## 第 64 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某公用事業公司的 ML 團隊正在評估一個生成式 AI 模型，該模型會根據操作員筆記產出停電事件摘要。領域專家（SMEs）已為測試集建立參考摘要（reference summaries）。團隊需要一種易於解讀的自動化初步評估指標，當生成摘要保留重要詞彙以及事件發生順序（而不僅是比對相鄰詞對）時能給予分數。

哪種評估方法最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A public utility's ML team is evaluating a generative AI model that produces outage-incident summaries from operator notes. Subject matter experts created reference summaries for a test set. The team wants an automated first-pass metric that is easy to interpret and gives credit when the generated summary preserves important terms and the order of events, rather than only matching adjacent word pairs.

Which evaluation approach will best meet these requirements?

</details>

### 選項
- **A.** 使用 ROUGE-L 將生成摘要與參考摘要進行評分。 ✅ **[正確答案]**
- **B.** 使用 F1 score 將生成摘要與參考摘要進行評分。
- **C.** 使用 ROUGE-2 將生成摘要與參考摘要進行評分。
- **D.** 使用 BERTScore 將生成摘要與參考摘要進行評分。

### 正確答案與中文解析
**正確答案**：`A`

在摘要任務中，ROUGE 指標透過量測詞彙、n-grams 或序列結構的重疊程度來比較生成文本與參考文本。ROUGE-L 基於最長共同子序列（longest common subsequence, LCS），因此當生成摘要以連貫順序保留重要內容時，能提供非常有用的評估訊號。

ROUGE-N（例如 ROUGE-2）計算重疊的 n-grams 數量。這對衡量片語重疊有價值，但當評估目標包含事件順序與敘事流暢度時，其涵蓋面比 ROUGE-L 窄。

當語意等價比字面重疊更重要時（例如有效答案使用同義詞或改寫），BERTScore 更為合適。F1 score 在許多 ML 評估中都很有用，但並非專為直接評估有序摘要品質而設計。

Amazon Bedrock 支援結合自動化與人工評估的模型評估工作流程，評估指標應與測試的任務和失效模式相匹配。更多資訊請參閱 Amazon Bedrock model evaluation [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html] 與 Amazon Bedrock model evaluation metrics [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-metrics.html]。

**各選項官方回饋（中文）**：
- **A.** ROUGE-L 採用生成文本與參考文本之間的最長共同子序列（longest common subsequence）。當團隊重視摘要是否保留重要內容與敘事順序時，ROUGE-L 非常合適。
- **B.** F1 score 結合精確率（precision）與召回率（recall），常用於分類任務評估或部分任務的 token 重疊計算，但並非專門用來評估摘要中的敘事順序或最長匹配子序列。
- **C.** ROUGE-2 衡量生成文本與參考文本之間雙連詞（bigrams）的重疊程度。雖然有助於評估片語重疊，但它聚焦於相鄰的兩個詞組，而非更廣泛的事件順序。
- **D.** BERTScore 比較上下文嵌入（contextual embeddings）以捕捉生成文本與參考文本之間的語意相似度。雖然在改寫（paraphrases）與同義詞很重要時很有幫助，但並非針對易於解讀之序列重疊需求的最直接選擇。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查生成式 AI 摘要任務的自動化評估指標選型。核心條件是「易於解讀」、「比對參考摘要」且能「獎勵保留重要詞彙與事件先後順序」（而非僅限相鄰詞對）。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** ROUGE-L 基於最長共同子序列（LCS），不要求詞彙必須相鄰即可衡量整體詞序與事件脈絡保留度，直觀易解讀，故為正解。
  - **B.** F1 score 結合 precision 與 recall，主要用於分類或無序 token 重疊，無法捕捉摘要中的事件敘事順序。
  - **C.** ROUGE-2 僅計算相鄰雙連詞（bigrams）的重疊，符合題目明確排除的「僅比對相鄰詞對」，無法反映長距離事件順序。
  - **D.** BERTScore 透過神經網路上下文嵌入衡量語意相似度，適合評估同義改寫，但可解釋性不如 ROUGE-L 且非以事件序列重疊為核心。

---

## 第 65 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某航空公司客服中心團隊使用 Amazon Bedrock 為客服人員摘要冗長的支援對話。近期一次 prompt-template 變更將檢索到的政策文字與對話歷史加入每次請求中。團隊希望在模型呼叫前就能偵測異常的 prompt 膨脹，並持續監控一段時間內與 token 相關的推論趨勢。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

An airline contact center team uses Amazon Bedrock to summarize long support conversations for agents. A recent prompt-template change added retrieved policy text and conversation history to every request. The team wants to detect abnormal prompt growth before model invocation and monitor token-related inference trends over time.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 在推論前使用 Bedrock CountTokens，並在 Amazon CloudWatch 中針對 Bedrock token 指標設定警示（alarm）。 ✅ **[正確答案]**
- **B.** 使用 AWS CloudTrail 事件歷史，並在 CloudWatch 中針對 Bedrock API 呼叫次數設定警示。
- **C.** 使用 AWS Config 規則，並透過 AWS Systems Manager (SSM) Automation 修復 Bedrock 資源變更。
- **D.** 使用 Amazon S3 prompt 日誌與 Amazon Athena 查詢，在每次輪班結束後回報字元數（character counts）。

### 正確答案與中文解析
**正確答案**：`A`

Token 用量是生成式 AI 工作負載的關鍵營運訊號，因為提示詞、對話歷史、檢索上下文與回應長度都會直接影響成本與延遲。對於支援的模型，Amazon Bedrock CountTokens 能在推論呼叫前估算 token 用量，因此在 prompt template 或檢索步驟可能意外擴增請求大小時，非常適合作為工作流程的事前護欄（guardrail）。

請求送出後的執行時期監控同樣重要。Amazon Bedrock 會將執行時期指標發布至 Amazon CloudWatch，讓團隊得以監控呼叫量、延遲、錯誤與 token 用量等趨勢，詳情請參閱 Amazon Bedrock runtime CloudWatch metrics [https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html]。將推論前的 token 檢查與 CloudWatch 警示結合，可同時為團隊提供早期偵測與生產環境的趨勢可視性。

CloudTrail、AWS Config 與延遲的日誌查詢各自解決不同的維運問題：CloudTrail 用於稽核 API 活動，AWS Config 用於追蹤組態合規性，而對已儲存日誌執行 Athena 查詢則適用於事後回顧分析。這些方法都無法在呼叫前提供具備模型感知能力的 token 估算，同時持續追蹤與 token 相關的推論指標。

**各選項官方回饋（中文）**：
- **A.** 此選項會在呼叫模型前估算 token 用量，有助於及早偵測異常龐大的 prompts。接著可透過 Amazon Bedrock 執行時期活動的 CloudWatch 指標，長期追蹤 token 用量、延遲、呼叫次數與錯誤。
- **B.** CloudTrail 適用於稽核 API 活動並識別是誰進行了變更或呼叫。API 呼叫次數無法在呼叫前顯示特定模型的 token 成長，也無法解釋與 token 相關的延遲與成本趨勢。
- **C.** AWS Config 專為記錄資源組態變更並依合規規則評估資源而設計。它不會檢查 prompt 大小、估算 token 用量，也不會監控每次請求的推論行為。
- **D.** 儲存 prompts 並事後查詢可支援離線分析，但結果具有延遲性。此外，由於不同模型與請求格式的斷詞方式（tokenization）各異，字元數並不能準確替代模型的 token 數。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon Bedrock 的推論前防護與執行時期可觀測性。核心需求包含兩點：在模型實際呼叫「之前」偵測異常 prompt 膨脹（防超額成本與延遲），以及「持續」監控長期 token 推論趨勢。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Bedrock CountTokens API 可在呼叫前精確估算模型專屬 token 數，搭配 CloudWatch 內建的 Bedrock token 指標與警示實現持續趨勢監控，故為正解。
  - **B.** AWS CloudTrail 負責 API 稽核紀錄，API 呼叫次數無法反映單次請求的 token 大小，也無法於呼叫前攔截異常膨脹。
  - **C.** AWS Config 與 SSM Automation 用於基礎架構資源組態合規與自動修復，不介入推論請求的內容檢查與 token 監控。
  - **D.** S3 日誌搭配 Athena 屬於事後離線批次分析（無法事前偵測），且字元數無法準確對應不同模型的實際 token 計數。

---
