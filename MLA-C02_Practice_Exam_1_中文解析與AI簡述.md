# AWS Certified Machine Learning Engineer Associate (MLA-C02) — Practice Exam 1 中文解析與 AI 簡述

> 本文件收錄 **Practice Exam 1 (65 題)** 之完整繁體中文翻譯、正確答案、官方解析翻譯，以及每題專屬的 **AI 簡述（題目重點與各選項用途）**。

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
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某零售分析團隊維護一個生成式 AI 助理，用於為品類經理摘要每週銷售趨勢。團隊擁有一份評估資料集，包含具代表性的提示詞（prompts）以及可接受回答的預期品質標準。在將新的提示詞範本推進（promote）至下一個環境之前，團隊希望在 CI/CD 中建立品質閘門（quality gate），能夠偵測正確性、完整性、相關性與安全性的退化（regressions），同時允許回應採用語意相同但措辭不同的表達方式。

哪一種解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A retail analytics team maintains a generative AI assistant that summarizes weekly sales trends for category managers. The team has an evaluation dataset of representative prompts and expected qualities for acceptable answers. Before promoting a new prompt template, the team wants a CI/CD quality gate that can catch regressions in correctness, completeness, relevance, and safety, while allowing semantically equivalent wording in responses.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 將 Amazon Bedrock Guardrails 套用於候選版本，檢查測試執行中被阻擋的請求，並依據政策違規來控制推進閘門。
- **B.** 將候選版本的推論指標發布至 Amazon CloudWatch，檢視延遲與錯誤儀表板，並依據端點健康狀態告警來控制推進閘門。
- **C.** 針對提示詞資料集執行 Amazon Bedrock Model Evaluations，為品質與安全性維度評分，並依據設定的門檻值來控制推進閘門。 ✅ **[正確答案]**
- **D.** 針對提示詞資料集執行整合測試，將每個回應與標準答案字串（golden string）比對，並依據完全相符的文字比對來控制推進閘門。

### 正確答案與中文解析
**正確答案**：`C`

對於生成式 AI 的變更而言，有效的 CI/CD 品質閘門評估的是模型行為，而不僅僅是程式碼能否執行或輸出文字是否完全一致。Amazon Bedrock 評估（evaluations）可從內建或自訂資料集執行提示詞，並依據測試目標採用自動化指標、人工評估或 LLM-as-a-judge 方法來評估回應。請參閱 Amazon Bedrock 評估概觀 [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html] 與 Amazon Bedrock LLM-as-a-judge 模型評估 [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html]。

重要的核心觀念在於：生成式 AI 的輸出通常具有非決定性（nondeterministic），即使表達方式不同，仍可能符合使用者需求。因此，CI/CD 管線應該將正確性、完整性、相關性與安全性等評估分數與驗收門檻值（acceptance thresholds）比對，而非要求輸出字串完全一致。Bedrock Guardrails 等執行時期控制機制依然重要，但它們是在應用程式流程中強制執行政策，無法取代模型評估；而 CloudWatch 的營運指標則有助於偵測基礎設施或服務端問題，無法驗證生成內容的品質。

**各選項官方回饋（中文）**：
- **A.** Amazon Bedrock Guardrails 是執行時期（runtime）的安全防護機制，用於對請求與回應強制執行安全性與政策控制。Guardrails 無法取代針對具代表性提示詞評估正確性、完整性與相關性的評估流程。
- **B.** Amazon CloudWatch 指標適用於營運監控，例如延遲、錯誤率與資源使用狀況。這些指標無法直接評估生成內容對該工作負載而言是否正確、完整、相關或安全。
- **C.** Amazon Bedrock Model Evaluations 可使用自動化指標、人工評估或 LLM-as-a-judge 方法，針對評估資料集評估生成的回應。採用以門檻值為基礎的品質閘門非常合適，因為生成式輸出即使措辭有所不同，仍可滿足任務需求。
- **D.** 精確字串比對（exact string matching）對生成式 AI 來說過於脆弱，因為即使回應的措辭與儲存的標準答案不同，內容仍可能是正確的。這種做法可能會阻擋有效的改進，也可能遺漏無法以字串差異呈現的品質問題。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於如何為生成式 AI 應用程式的提示詞範本變更設計 CI/CD 品質閘門。情境關鍵需求是必須同時評估正確性、完整性、相關性與安全性等多維度品質，並允許語意等價的不同措辭（排除精確文字比對），因此需要能進行語意與品質評分並以門檻值把關的評估工具。
- **🔍 各選項用途**：
  - **A.** Amazon Bedrock Guardrails 用於執行時期的內容安全過濾與政策合規防護。它只能攔截違規內容，無法衡量回應的正確性、完整性與相關性，因此不符合本題需求。
  - **B.** Amazon CloudWatch 用於監控系統與端點的基礎設施及營運指標（如延遲、錯誤數、健康狀態）。它無法判斷生成文字的語意品質或安全性，因此不適合當作內容品質閘門。
  - **C.（✅ 正解）** Amazon Bedrock Model Evaluations 用於針對提示詞資料集進行自動化指標、人工或 LLM-as-a-judge 的模型與提示詞品質評估。它能針對正確性、完整性、相關性與安全性評分並設定門檻值，完美符合本題 CI/CD 品質閘門需求。
  - **D.** 精確字串比對（exact string matching）適用於輸出固定且具決定性的傳統軟體整合測試。由於生成式 AI 回應具非決定性且本題明確要求允許語意等價措辭，此做法過於脆弱且不適用。

---

## 第 2 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某保險公司的 ML 平台團隊維護兩個用於生成理賠摘要的 Amazon Bedrock 應用程式。兩個應用程式必須重複使用相同的指令文字，但每次請求都必須從結構化輸入中插入理賠類型（claim type）與保單管轄區域（policy jurisdiction）。團隊希望在測試期間比較不同的模型與推論組態方案，並讓正式環境流量持續使用核准的提示詞組態，直到下一次發布為止。

哪一種解決方案能以最少的營運負擔滿足這些需求？

<details>
<summary>查看英文原題</summary>

An insurance carrier's ML platform team maintains two Amazon Bedrock applications that generate claim summaries. Both applications must reuse the same instruction text, but each request must insert the claim type and policy jurisdiction from structured inputs. The team wants to compare model and inference-configuration alternatives during testing and keep production traffic on an approved prompt configuration until the next release.

Which solution will meet these requirements with the LEAST operational overhead?

</details>

### 選項
- **A.** 在每個 Amazon Bedrock Flow 中建立內嵌提示詞（inline prompts），於測試期間使用流程輸入，並在正式環境發布時更新每個流程。
- **B.** 建立帶有變數的 Amazon Bedrock 受管提示詞（managed prompt），於測試期間使用提示詞變體（prompt variants），並為正式環境建立版本（version）。 ✅ **[正確答案]**
- **C.** 為提示詞範本建立知識庫（knowledge base），依中繼資料檢索提示詞，並在正式環境發布時重新執行擷取作業（ingestion jobs）。
- **D.** 將提示詞範本儲存在 Amazon S3 中，於應用程式程式碼內替換變數，並在正式環境發布時變更物件金鑰（object keys）。

### 正確答案與中文解析
**正確答案**：`B`

Amazon Bedrock Prompt Management 專為需要超越一般應用程式程式碼之生命週期控制的可重複使用提示詞資產而設計。受管提示詞可包含如 `{{claim_type}}` 與 `{{policy_jurisdiction}}` 等變數，讓應用程式在執行時期傳入結構化數值，而無須將提示詞複製到每個工作流程中。提示詞變體（prompt variants）可協助團隊在集中管理提示詞資產的同時，測試不同的模型或推論設定等替代方案。

在正式環境發布控制方面，提示詞版本（prompt versions）為團隊提供穩定的組態，直到新版本獲得核准。當多個應用程式必須共享同一個提示詞時，此方案遠優於內嵌提示詞，因為複製內嵌提示詞容易造成組態漂移並增加發布負擔。雖然使用 Amazon S3 儲存範本也可運作，但需要自行開發版本控制、測試與推進邏輯；而 Knowledge Bases 解決的是不同的問題——它用於同步與檢索外部內容以支援 RAG，而非管理提示詞範本與變體。

如需更多資訊，請參閱 Amazon Bedrock Prompt Management 概觀 [https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html]、在 Prompt Management 中建立與設定提示詞 [https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-create.html] 以及使用提示詞版本部署提示詞 [https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html]。

**各選項官方回饋（中文）**：
- **A.** 內嵌提示詞雖可在流程內接收輸入，但在多個流程中複製相同提示詞會增加維護工作量。分別更新每個流程也會讓各應用程式更難保持一致的核准提示詞組態。
- **B.** Amazon Bedrock Prompt Management 可集中儲存可重複使用的提示詞並支援變數，讓兩個應用程式共享同一提示詞並傳入各自請求的數值。提示詞變體支援測試不同的模型或推論組態，而提示詞版本則提供穩定的正式環境組態。
- **C.** Amazon Bedrock Knowledge Bases 是為針對來源文件執行檢索增強生成（RAG）所設計，並非用於管理可重複使用的提示詞範本。重新執行擷取作業只是用來同步檢索索引，並未提供提示詞變數、變體或提示詞版本管理功能。
- **D.** 由應用程式自行管理提示詞檔案雖然可行，但團隊必須自行建置共享、測試與發布控制機制。這種做法無法提供 Amazon Bedrock Prompt Management 原生支援的提示詞變體與版本歷程功能。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是 Amazon Bedrock Prompt Management 的生命週期管理功能。關鍵需求包含：跨應用程式重複使用同一提示詞、支援動態變數帶入、測試期比較不同模型與推論參數、正式環境鎖定已核准版本，且要求最低營運負擔。
- **🔍 各選項用途**：
  - **A.** Amazon Bedrock Flows 的內嵌提示詞適合單一流程專用的簡易提示詞。將相同提示詞複製到多個流程中會造成維護困難與版本不一致，違背低營運負擔要求。
  - **B.（✅ 正解）** Amazon Bedrock Prompt Management 原生提供受管提示詞、動態變數（variables）、用於 A/B 測試不同模型與推論組態的變體（variants），以及用於正式環境穩定發布的版本控制（versions）。它以最低維運成本完整滿足所有需求。
  - **C.** Amazon Bedrock Knowledge Bases 用於對外部文件建立向量索引以進行 RAG 檢索。將它拿來管理提示詞範本屬於服務誤用，且不具備變數、變體與發布版本控制功能。
  - **D.** Amazon S3 用於通用物件儲存。雖然可以存放純文字範本檔，但變數替換、模型組態比較與正式版發布控制全都需要團隊自行開發維護，營運負擔遠高於受管服務。

---

## 第 3 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某醫學影像軟體團隊在 Amazon SageMaker AI 即時端點（real-time endpoint）上執行一個 PyTorch 模型。該模型會在診所上傳每日批次檔案後產生影像品質報告。請求會以大量突發（large bursts）的方式湧入，每個請求可能需要數分鐘處理，而使用者只需在隔天早上取得報告即可。該端點在一天當中大部分時間處於閒置狀態，但團隊為了可靠處理上傳尖峰，仍持續保持數個執行個體運作。

團隊應該進行哪一項變更，以同時最佳化容量的成本與可靠性？

<details>
<summary>查看英文原題</summary>

A medical imaging software team runs a PyTorch model on an Amazon SageMaker AI real-time endpoint. The model creates image-quality reports after clinics upload daily batches of files. Requests arrive in large bursts, each request can take several minutes, and users only need reports by the next morning. The endpoint is idle for much of the day, but the team keeps several instances running to handle upload bursts reliably.

Which change should the team make to optimize capacity for cost and reliability?

</details>

### 選項
- **A.** 將工作負載維持在 SageMaker AI 即時推論（real-time inference），並提高端點的最小執行個體數量。
- **B.** 將工作負載移至 SageMaker AI 無伺服器推論（serverless inference），並要求呼叫端等待每個回應。
- **C.** 將工作負載移至 Amazon Bedrock Provisioned Throughput，並為端點保留模型單位（model units）。
- **D.** 將工作負載移至 SageMaker AI 非同步推論（asynchronous inference），讓 SageMaker 將請求排入佇列進行處理。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

在進行容量最佳化時，首要原則是讓推論模式符合工作負載特性。SageMaker AI 即時端點會持續保留容量以提供低延遲的同步呼叫，適合互動式應用程式，但在流量高度突發且閒置時間很長的情況下成本高昂。

SageMaker AI 非同步推論專為可排入佇列並於稍後處理的請求所設計。其取捨在於使用者無法立即獲得回應，但好處是針對耗時較長或突發性的工作負載能提供更好的成本效益與可靠性，因為系統可透過佇列吸收流量尖峰（且在閒置時可縮減至零），無須全天候維持尖峰所需的即時容量。

無伺服器推論雖能減少不規律同步工作負載的基礎設施管理，但本題明確指出報告隔天早上才需要（且單一請求耗時數分鐘，容易超出同步/無伺服器逾時限制）。Bedrock Provisioned Throughput 則是針對具有可預測吞吐量需求的 Amazon Bedrock 基礎模型容量方案，不適合用來遷移這個在 SageMaker 上運作的 PyTorch 報告生成工作負載。如需更多資訊，請參閱 SageMaker AI 推論成本最佳化最佳實務 [https://docs.aws.amazon.com/sagemaker/latest/dg/inference-cost-optimization.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項雖可改善突發流量的處理能力，但會為長時間處於閒置狀態的工作負載增加常駐（always-on）容量。即時推論較適合需要同步回應的互動式、低延遲請求。
- **B.** 當流量不均、有閒置時段且仍可接受同步回應時，無伺服器推論有助於節省成本。但在本情境中，呼叫端不需要等待結果，而且這種耗時較長的批次型請求模式更適合非同步處理。
- **C.** Amazon Bedrock Provisioned Throughput 用於 Amazon Bedrock 中的基礎模型推論容量，特別適合需要穩定吞吐量的情境。本工作負載是託管在 SageMaker 上的 PyTorch 模型，且屬於突發、可容忍延遲的處理模式，因此保留 Bedrock 模型單位無法解決此部署模式的問題。
- **D.** 此選項非常適合不需要即時回應、具突發需求且單次處理時間較長的工作負載。非同步推論讓應用程式提交請求後於背景排程處理，而不必在閒置期間持續維持即時推論容量。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是根據工作負載特性（延遲容忍度、單次處理時間、流量突發性與閒置時間）選擇最適合的 SageMaker AI 推論模式。關鍵線索為「大量突發請求」、「單筆請求耗時數分鐘」、「隔天早上才需要結果」與「大部分時間閒置」，這正是 SageMaker AI 非同步推論的典型應用場景。
- **🔍 各選項用途**：
  - **A.** SageMaker AI 即時推論（real-time inference）適用於低延遲、同步互動式請求。提高常駐最小執行個體數只會大幅增加閒置時段的成本，違反成本最佳化目標。
  - **B.** SageMaker AI 無伺服器推論（serverless inference）適用於間歇性、低至中延遲容忍度的同步推論（請求有秒級逾時限制）。本題每個請求需數分鐘且不需同步等待，因此不適用。
  - **C.** Amazon Bedrock Provisioned Throughput 用於為 Bedrock 基礎模型預留穩定、可預測的高吞吐量算力。它既不適用於自訂 SageMaker PyTorch 模型，也與突發閒置的成本最佳化需求背道而馳。
  - **D.（✅ 正解）** SageMaker AI 非同步推論（asynchronous inference）內建佇列機制，支援大型酬載、長處理時間（最高可達 1 小時）以及閒置時自動縮減至零執行個體。它能可靠吸收突發流量並大幅降低閒置成本，為最佳解。

---

## 第 4 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某法律科技供應商在 Amazon Bedrock 上執行一個合約審查助理。使用報告顯示，大多數使用者提示詞只要求簡單的條款摘要，但部分提示詞需要跨越多個合約章節進行深度推理。最大的基礎模型能滿足所有提示詞的品質目標，但 token 成本正不斷攀升；最小的模型可降低成本，卻在複雜提示詞上無法達到品質門檻。由於大多數提示詞內容都是獨一無二的，因此精確回應重用（exact-response reuse）的效益有限。哪一種解決方案最能平衡模型品質、延遲與成本？

<details>
<summary>查看英文原題</summary>

A legal technology vendor runs a contract review assistant on Amazon Bedrock. Usage reports show that most user prompts ask for simple clause summaries, but some prompts require deeper reasoning across several contract sections. The largest foundation model satisfies the quality targets for all prompts, but token costs are increasing. The smallest model lowers cost, but it misses the quality threshold on complex prompts. Most prompt text is unique, so exact-response reuse is limited. Which solution will best balance model quality, latency, and cost?

</details>

### 選項
- **A.** 設定 Amazon Bedrock 智慧提示詞路由（intelligent prompt routing），依據提示詞複雜度選擇模型。 ✅ **[正確答案]**
- **B.** 啟用精確回應快取（exact-response caching），並持續將未命中快取的提示詞傳送至最大的模型。
- **C.** 為最大的模型購買佈建吞吐量（Provisioned Throughput），並將其用於所有提示詞。
- **D.** 將所有合約審查提示詞移至最小的模型，並調降品質閘門標準。

### 正確答案與中文解析
**正確答案**：`A`

此處的核心取捨在於讓模型能力與任務複雜度相匹配。當工作負載同時包含簡單與困難的提示詞時，將所有請求都傳送給最大模型往往會浪費 token 與費用；而全部傳送給最小模型則會導致品質退化。透過路由機制，應用程式可以將例行請求交由低成本模型處理，並將更強大的模型保留給真正需要的提示詞。

Amazon Bedrock 智慧提示詞路由（intelligent prompt routing）正是為了這類成本與品質取捨而設計，能夠在同一個模型家族內動態選擇合適的模型。這與快取不同——快取最適合重複出現相同長上下文或提示詞前綴的情境；也與佈建吞吐量不同——佈建吞吐量主要是針對容量經濟性與效能可預測性的選擇，而非針對每次請求挑選合適模型。關於平衡推論成本、效能與工作負載特性的相關指引，請參閱 Amazon Bedrock 智慧提示詞路由 [https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html] 與 SageMaker AI 推論成本最佳化 [https://docs.aws.amazon.com/sagemaker/latest/dg/inference-cost-optimization.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項符合該工作負載模式，因為簡單提示詞可使用較低成本的模型，而複雜提示詞則路由至能力更強的模型。它能在維持困難請求品質的同時，避免每次呼叫都支付最大模型的費用。
- **B.** 當使用者提交相同或高度可重複使用的提示詞時，快取可減少重複運算。但在本情境中，大多數提示詞內容都是獨一無二的，因此僅靠快取無法解決主要的成本驅動因素。
- **C.** 當流量可預測且效能一致性很重要時，佈建吞吐量有所幫助。但它無法減少將簡單提示詞送給最強模型的浪費，因此無法解決成本與模型能力錯配的問題。
- **D.** 所有提示詞都使用最小模型雖然能降低推論成本，但情境已明確指出複雜提示詞無法達到必要的品質門檻。調降品質閘門等於是改變業務需求，而非滿足需求。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是生成式 AI 的成本與品質動態平衡策略（Amazon Bedrock Intelligent Prompt Routing）。情境關鍵在於請求複雜度呈混合分布（多數簡單、少數複雜）、品質門檻不可妥協，且提示詞多為唯一內容（快取效益低），需要依單次請求複雜度自動分流至不同規模模型。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon Bedrock Intelligent Prompt Routing 會自動分析請求複雜度，並在同家族模型間動態路由（簡單交給輕量模型、複雜交給大型模型）。它能在不犧牲複雜任務品質的前提下顯著降低整體 token 成本與延遲，為最佳解。
  - **B.** 精確回應快取（caching）用於對高度重複的提示詞直接回傳既有結果以節省推論成本。由於題目指出多數提示詞都是獨一無二的，快取命中率極低，無法有效控制成本。
  - **C.** Amazon Bedrock Provisioned Throughput 用於為穩定高流量的工作負載預留專屬模型容量並確保一致效能。它仍會讓簡單任務使用昂貴的大型模型，無法解決模型能力過度配置造成的成本問題。
  - **D.** 全面改用小型模型並降低品質標準雖能省錢，但直接違反了複雜合約審查必須達到品質門檻的業務需求，因此不可接受。

---

## 第 5 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某公立大學的學生成功（student success）團隊正在 Amazon SageMaker Data Wrangler 中準備一份表格資料集，用於訓練獎學金推廣的二元分類器。訓練前審查發現，某個申請者人口統計特徵面向（demographic facet）的資料列數遠少於其他面向值，儘管該群體在預期的正式環境母體中相當常見。部分驗證分割（validation splits）中該代表性不足面向的樣本極少，團隊希望在保留有用紀錄的同時，以最少的營運負擔降低偏誤（bias）。

哪一種解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A public university's student success team is preparing a tabular dataset in Amazon SageMaker Data Wrangler to train a binary classifier for scholarship outreach. A pre-training review shows that one applicant demographic facet has far fewer rows than other facet values, even though that group is common in the expected production population. Some validation splits contain very few examples from the underrepresented facet, and the team wants to reduce the bias with minimal operational overhead while preserving useful records.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 使用 Amazon Athena 計算面向資料列數，捨棄多數類別紀錄以配合最小群體的數量，並依檔案抵達順序分割訓練與驗證集。
- **B.** 使用 Amazon QuickSight 異常偵測（anomaly detection）找出異常的面向值，從資料集中移除這些資料列，並執行隨機訓練-驗證分割。
- **C.** 在推論時期使用 Amazon Bedrock Guardrails 過濾敏感屬性，維持訓練紀錄不變，並比較整體的驗證準確率。
- **D.** 使用 SageMaker Data Wrangler 評估面向不平衡狀況，對代表性不足的類別套用 SMOTE，並建立洗牌後的分層分割（shuffled stratified split）。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

類別不平衡（class imbalance）是一種訓練前偏誤（pre-training bias）問題，發生在某個面向值的樣本數遠少於其他面向值時。在本情境中，風險不僅在於模型對代表性不足群體的學習較少，還在於若驗證分割中包含的該群體樣本過少，驗證指標將會不穩定。

SageMaker Data Wrangler 非常適合此情境，因為它支援在訓練前進行受管的資料準備、分析與轉換。SMOTE 等技術可透過為少數類別生成合成樣本來降低不平衡，同時保留有用的多數類別紀錄；而洗牌後的分層分割（shuffled stratified split）則能確保每個分割都維持代表性分布，而不受原始資料列或檔案順序的偶然影響。捨棄多數類別紀錄（欠採樣）雖在某些情境可行，但會流失資訊，不符合保留有用紀錄的需求。Bedrock Guardrails 等執行時期控制與 QuickSight 異常偵測等 BI 功能皆無法修正訓練資料集中的偏誤。如需更多資訊，請參閱 AWS 文件：使用 Amazon SageMaker Data Wrangler 準備 ML 資料 [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler.html]。

**各選項官方回饋（中文）**：
- **A.** Athena 可查詢 Amazon S3 中的資料，但此工作流程會捨棄潛在有用的訓練紀錄，且依賴檔案抵達順序。依抵達順序分割可能會保留隱藏的排序效應，並產生有偏誤的驗證資料。
- **B.** QuickSight 異常偵測適用於商業智慧儀表板，而非用來修正 ML 訓練資料中的類別不平衡。移除異常或代表性不足的面向值只會讓資料集更缺乏代表性。
- **C.** Bedrock Guardrails 是生成式 AI 應用程式的執行時期防護機制，無法重新平衡傳統 ML 訓練資料集。維持資料集不變並無法解決影響驗證可靠度的代表性不足問題。
- **D.** 此選項在資料準備階段直接解決類別不平衡問題。SMOTE 可為少數類別生成合成樣本，而洗牌後的分層分割則有助於確保訓練集與驗證集都能維持該面向的代表性分布。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是在資料準備階段處理訓練前偏誤（類別/面向不平衡）與建立可靠驗證集的正確方法。關鍵限制是「必須保留有用紀錄」（排除欠採樣刪除多數類）且「營運負擔最少」，並確保驗證集包含足夠的少數群體樣本。
- **🔍 各選項用途**：
  - **A.** Amazon Athena 用於對 S3 資料進行無伺服器 SQL 查詢。透過刪除多數類別（欠採樣）來平衡資料會遺失有用訓練資訊，且依抵達順序分割資料容易引入順序偏誤。
  - **B.** Amazon QuickSight 異常偵測用於 BI 儀表板的業務指標異常監控。將代表性不足的正常人口統計群體視為異常並刪除，會徹底破壞資料代表性。
  - **C.** Amazon Bedrock Guardrails 用於生成式 AI 推論時的內容安全與政策防護。它不適用於傳統表格二元分類模型的資料前處理，也無法改善資料不平衡與驗證集可靠度。
  - **D.（✅ 正解）** SageMaker Data Wrangler 內建資料偏誤分析、平衡轉換（如 SMOTE 合成少數類過採樣）與洗牌分層分割（shuffled stratified split）。它能保留所有既有紀錄、低維運地解決類別不平衡並確保訓練/驗證集分布一致，為最佳解。

---

## 第 6 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某航太維修團隊營運一個故障排除助理，該助理透過 Amazon Bedrock Knowledge Bases 檢索飛機維修手冊。測試過程中，語意搜尋通常能找到正確的手冊章節，但一般性安全注意事項經常排在特定維修程序之前。工程師必須在不更換現有基礎模型與來源文件的前提下，提高傳送給模型之上下文（context）的相關性，同時也希望避免提示詞 token 用量大幅增加。

工程師應該採取哪一項行動？

<details>
<summary>查看英文原題</summary>

An aerospace maintenance group operates a troubleshooting assistant that uses Amazon Bedrock Knowledge Bases over aircraft manuals. In testing, semantic search usually finds the right manual section, but general safety notes are often placed ahead of the specific repair procedure. Engineers must improve the relevance of the context sent to the model while keeping the existing foundation model and source documents. They also want to avoid a large increase in prompt token usage.

Which action should the engineers take?

</details>

### 選項
- **A.** 在 Amazon Bedrock Knowledge Bases 的檢索步驟中設定重新排序（reranking），並在正式上線前驗證檢索品質。 ✅ **[正確答案]**
- **B.** 切換至更大的基礎模型進行回應生成，並維持知識庫檢索設定不變。
- **C.** 提高知識庫的最大檢索區塊數，並將每次使用者查詢傳回的所有區塊都放入提示詞中。
- **D.** 使用更大的文件區塊（chunks）重新擷取手冊，並在正式環境中維持目前的語意搜尋排序。

### 正確答案與中文解析
**正確答案**：`A`

在 RAG 應用程式中，檢索階段決定了哪些來源區塊會提供給模型。如果正確的內容已經出現在檢索結果集合中，只是較不相關的區塊排在前面，那麼重新排序（reranking）便是一項精準的檢索設定，能在不更動來源文件或更換模型的情況下，改善傳送至生成階段的上下文品質。

Amazon Bedrock Knowledge Bases 支援將檢索出的區塊作為基礎模型接地上下文（grounding context）的檢索與生成流程。檢索設定（如結果數量、搜尋行為與重新排序）會同時影響回答品質與 token 消耗，因此工程師在推進至正式環境前應使用真實查詢進行測試。請參閱使用 Amazon Bedrock Knowledge Bases 檢索資料並生成 AI 回應 [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html] 與設定及自訂查詢與回應生成 [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html]。

單純增加檢索區塊數量是常見但昂貴的捷徑，因為每個額外區塊都會成為額外的提示詞上下文。重新分塊（rechunking）適用於段落過小、過大或與使用者提問方式不符的情境，但在相關區塊已找到、僅需改善排序時並非最直接的解法。改用較大的基礎模型則會把成本轉嫁到生成階段，同時未能解決檢索本身的弱點。如需重新排序的詳細指引，請參閱使用重新排序模型 [https://docs.aws.amazon.com/bedrock/latest/userguide/rerank-use.html]。

**各選項官方回饋（中文）**：
- **A.** 重新排序會在檢索後調整候選區塊（chunks）的排序，讓最有用的段落更有可能優先提供給生成模型。針對具代表性的維修問題驗證檢索品質，有助於在推進變更前確認新排序確實改善了助理表現。
- **B.** 較大的模型或許能對收到的上下文進行更好的推理，但並未修正檢索區塊的排序問題。此外，題目已明確要求維持現有的基礎模型，因此此行動不符合既定限制。
- **C.** 檢索更多區塊雖可能提高維修程序出現在上下文中的機率，但也會增加提示詞 token 用量並引入無關內容。情境要求避免 token 成本大幅增加，因此此做法無法最佳地滿足需求。
- **D.** 較大的區塊雖能包含更多周圍上下文，但也可能讓檢索不夠精準，並增加傳送給模型的文字量。當所需的維修程序其實已經被檢索到、只是排序不夠前面時，並不需要重新擷取文件。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是 RAG 系統檢索品質的最佳化（特別是 Amazon Bedrock Knowledge Bases 的 Reranking 功能）。情境關鍵在於「語意搜尋已找到正確段落，但排序不如一般性安全注意事項」，且限制「不換基礎模型、不改來源文件、避免大幅增加 token 用量」，因此應使用重新排序來提升關鍵區塊的排名。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon Bedrock Knowledge Bases 的 Reranking 功能會在初步檢索後，使用專門的排序模型重新評估查詢與候選區塊的相關性並調整順序。它無須更換生成模型、無須重新擷取文件，也不會大幅增加輸入 token，完美解決排序問題。
  - **B.** 更換為更大的基礎模型可提升生成推理能力，但直接違反題目「維持現有基礎模型」的限制，且未解決檢索排序不佳的根本原因。
  - **C.** 提高最大檢索區塊數（Top-K）並全部塞入提示詞會顯著增加 prompt token 成本與雜訊，違反題目避免 token 用量大幅增加的要求。
  - **D.** 調整分塊（chunking）大小並重新擷取（reingest）適合原始切分過細導致語意不完整的問題。本題的正確段落已被檢索到，放大區塊反而會稀釋相關性並增加 token 用量。

---

## 第 7 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某體育媒體平台的風險分析團隊從網頁應用程式接收大量點擊流（clickstream）事件。這些事件以 JSON 紀錄形式抵達，必須落地（land）至 Amazon S3，供 Amazon Athena 進行近即時（near-real-time）分析。分析師通常會依事件日期篩選，且只會從每筆寬欄位（wide）事件中讀取少數幾個欄位。團隊希望在不管理串流消費者應用程式（streaming consumer applications）的前提下，降低查詢成本並提升效能。

哪一種解決方案最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A sports media platform's risk analytics team receives high-volume clickstream events from a web application. The events arrive as JSON records and must be landed in Amazon S3 for near-real-time analysis in Amazon Athena. Analysts usually filter by event date and read only a few fields from each wide event. The team wants to reduce query cost and improve performance without managing streaming consumer applications.

Which solution will best meet these requirements?

</details>

### 選項
- **A.** 設定 Amazon Data Firehose 將 JSON 紀錄轉換為 Apache Parquet 並傳送至 Amazon S3。 ✅ **[正確答案]**
- **B.** 設定 Kinesis Data Streams 並執行自訂 Spark 消費者，將 JSON 紀錄寫入 Amazon S3。
- **C.** 設定 Amazon Data Firehose 以 gzip 壓縮 JSON 紀錄，並將壓縮後的檔案傳送至 Amazon S3。
- **D.** 設定 AWS Glue 將每筆 JSON 紀錄扁平化（flatten）為 CSV 檔案，並寫入 Amazon S3 供 Athena 查詢。

### 正確答案與中文解析
**正確答案**：`A`

對於僅從大型寬紀錄中讀取少數欄位的 Athena 工作負載，欄式儲存（columnar storage）通常是更佳的選擇。Apache Parquet 與 ORC 等格式是依欄位儲存資料，因此查詢時只需讀取所需的欄位，而不必掃描每筆紀錄的所有欄位。AWS 在 Athena 使用欄式儲存格式文件 [https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html] 中詳細說明了此存取模式的優勢。

Amazon Data Firehose 在本情境中非常合適，因為資料是持續串流抵達，且團隊不希望管理自訂的生產者或消費者應用程式。Firehose 可將串流資料落地至 Amazon S3，並針對 S3 目的地原生執行格式轉換，將 JSON 轉為 Parquet 或 ORC 等欄式格式。AWS Glue 也支援處理 CSV、JSON、Parquet 與 ORC 等常見 ETL 格式，詳見 AWS Glue for Spark 資料格式選項 [https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-format.html]。

雖然將資料保留為 JSON 或 CSV 在擷取時較簡單，但在對寬資料集進行重複分析查詢時效率較差。Gzip 壓縮雖可減小檔案體積，卻無法改變列導向的掃描模式。自訂 Spark 消費者雖然能寫出任何格式，但違反了避免管理串流消費者應用程式的營運需求。

**各選項官方回饋（中文）**：
- **A.** 此選項正確，因為 Amazon Data Firehose 是全受管的資料擷取服務，可將串流資料傳送至 Amazon S3。將 JSON 紀錄轉換為 Apache Parquet 等欄式格式（columnar format），非常契合 Athena 僅從寬紀錄中讀取特定欄位的查詢模式。
- **B.** 此選項不正確，因為它要求團隊自行管理串流消費者應用程式。此外，以 JSON 格式寫入紀錄仍屬於列導向（row-oriented）格式，對於只掃描部分欄位的 Athena 查詢效率較低。
- **C.** 此選項不正確，因為壓縮雖可縮減儲存空間並減少部分掃描位元組數，但紀錄本質上仍為 JSON 格式。Athena 依然無法獲得如 Parquet 或 ORC 等欄式格式所提供的欄位裁剪（column-pruning）效益。
- **D.** 此選項不正確，因為 CSV 仍是列導向的純文字格式。扁平化或許能讓部分欄位較容易查詢，但在選擇性欄位存取的情境下，無法提供與欄式格式同等的掃描量縮減效益。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是無伺服器串流落地至 S3 的架構選擇，以及針對 Amazon Athena 寬表查詢的儲存格式最佳化。關鍵需求包含「近即時串流落地 S3」、「僅讀取寬表中的少數欄位以降低 Athena 掃描成本」以及「不管理串流消費者應用程式」。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon Data Firehose 是全受管的串流資料傳送服務，原生支援在寫入 S3 前將 JSON 轉換為 Apache Parquet 欄式格式。它免除了管理消費者的負擔，並透過欄位裁剪大幅降低 Athena 掃描量與查詢成本，為最佳解。
  - **B.** Amazon Kinesis Data Streams 搭配自訂 Spark 消費者適用於需要客製化複雜串流邏輯的情境。此做法不僅增加管理消費者的營運負擔，且輸出 JSON 格式無法發揮 Athena 的欄式查詢優勢。
  - **C.** 以 Firehose 搭配 gzip 壓縮 JSON 雖可減少檔案大小，但仍屬列導向格式（且 gzip 不可分割）。Athena 查詢時仍須掃描所有欄位，成本與效能皆遠不如 Parquet。
  - **D.** AWS Glue 適合批次或排程 ETL 轉換，而非近即時免管理串流落地；且輸出為 CSV（列導向格式）同樣無法針對寬表的少數欄位查詢提供欄位裁剪效益。

---

## 第 8 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某再生能源營運商的預測團隊正在準備每小時的風力發電機感測器與氣象紀錄，以訓練迴歸模型。資料集儲存在 Amazon S3 中，包含重複的感測器紀錄、部分缺失的數值型風速讀數，以及少數在有紀錄的暴風條件下出現的極高發電量讀數。團隊希望在 SageMaker 中以最少的自訂程式碼清理資料集，同時避免移除罕見但有效的運作條件。

團隊應該採用哪一種方法？

<details>
<summary>查看英文原題</summary>

A renewable energy operator's forecasting team is preparing hourly turbine sensor and weather records for a regression model. The dataset is stored in Amazon S3 and contains duplicate sensor records, some missing numeric wind-speed readings, and a few very high power-output readings that occurred during documented storm conditions. The team wants to clean the dataset in SageMaker with the least custom code and avoid removing rare but valid operating conditions.

Which approach should the team use?

</details>

### 選項
- **A.** 針對 S3 檔案執行 Athena SQL 查詢以選取不重複（distinct）紀錄，將缺失的風速值設為零，並在訓練前排除最高的發電量讀數。
- **B.** 使用 SageMaker Data Wrangler 的資料品質洞察（data quality insights）找出缺陷，然後套用去重與缺失值插補（imputation）轉換，同時檢視異常值候選紀錄。 ✅ **[正確答案]**
- **C.** 使用 SageMaker Data Wrangler 篩選器移除重複紀錄、刪除包含缺失風速值的資料列，並從訓練資料集中刪除每一個異常值候選紀錄。
- **D.** 建立 SageMaker 筆記本腳本執行 KNN 插補、移除重複紀錄，並在匯出至 S3 前捨棄所有統計上不尋常的感測器讀數。

### 正確答案與中文解析
**正確答案**：`B`

良好的資料清理並不等於強迫資料集看起來都像平均值。重複紀錄與缺失特徵值是訓練前常見的資料缺陷，但極端值只有在與模型預期學習的現象矛盾時才算是缺陷。在本情境中，有紀錄的暴風條件下所出現的高發電量讀數應該被列為檢視候選項目，而非自動刪除。

當團隊希望在 SageMaker 中以極少自訂程式碼進行資料準備時，SageMaker Data Wrangler 是最合適的工具。其資料品質洞察（data quality insights）功能有助於識別缺失值、重複列與異常值候選項目等問題，而內建轉換則可處理缺失值插補與去重等常見清理步驟。請參閱取得資料與資料品質洞察 [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-data-insights.html] 與轉換資料 [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html]。

處理異常值需要結合領域判斷。標準差或類似統計方法可以標記出待檢查的紀錄，但並沒有不需理解領域知識就能一體適用的刪除門檻。移除罕見但真實的觀測值會讓模型對正式環境行為的代表性下降。

Athena 適合查詢 Amazon S3 資料，而筆記本可用於實作如 KNN 插補等自訂清理邏輯。然而，這些做法不是增加了不必要的開發維護工作，就是包含不安全的轉換（例如無根據地將缺失值補零，或刪除所有不尋常的紀錄）。

**各選項官方回饋（中文）**：
- **A.** Athena 可查詢 Amazon S3 中的資料並協助以 SQL 去重，但此做法套用了武斷的替代值與篩選規則。將缺失的數值設為零可能會產生誤導性的紀錄，而排除最高輸出值則可能移除有效的罕見樣本。
- **B.** 此做法利用受管的 SageMaker Data Wrangler 功能，以最少的自訂程式碼進行資料剖析與清理。它將重複列與缺失數值視為清理項目，同時在移除可能代表真實暴風行為的高數值紀錄前要求先進行檢視。
- **C.** SageMaker Data Wrangler 雖能篩選資料列與處理缺失值，但刪除所有異常值並非安全的清理策略。部分極端數值可能是模型應該學習的有效樣本，特別是當情境明確指出這些數值來自有紀錄的暴風條件時。
- **D.** KNN 插補對數值型缺失資料可能有所幫助，但在自訂筆記本中實作會比使用受管資料準備轉換增加更多營運負擔。此外，當部分不尋常讀數屬於有效運作條件時，捨棄所有統計上不尋常的讀數也是不恰當的。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是 ML 資料清理的最佳實務（特別是對待極端值/異常值的領域判斷）與 SageMaker Data Wrangler 的低程式碼資料準備能力。關鍵限制是「在 SageMaker 中以最少自訂程式碼清理」且「不可刪除罕見但真實的暴風發電量樣本」。
- **🔍 各選項用途**：
  - **A.** Amazon Athena 用於 S3 的 SQL 查詢分析。將缺失風速武斷補零會扭曲特徵分布（風速 0 與資料缺失意義不同），且直接排除最高發電量會誤刪真實的暴風樣本。
  - **B.（✅ 正解）** SageMaker Data Wrangler 提供受管的資料品質洞察報告與視覺化轉換（去重、缺失值插補）。它能以最少程式碼完成清理，並將異常值標記出來供檢視而非盲目刪除，完全符合需求。
  - **C.** 雖然使用了 SageMaker Data Wrangler，但直接刪除所有候選異常值與缺失列會流失寶貴資料，且直接違反「避免移除罕見但有效運作條件」的條件。
  - **D.** 在 SageMaker 筆記本撰寫自訂 KNN 插補腳本雖然技術可行，但增加了程式碼開發與維護負擔，且同樣犯了「捨棄所有統計上不尋常讀數」的錯誤。

---

## 第 9 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某線上遊戲工作室的個人化團隊在具有單一正式環境變體（production variant）的 Amazon SageMaker AI 即時端點上託管推薦排序模型。請求酬載（payloads）大小一致，但流量會在遊戲內容更新發布後急劇攀升。負載測試顯示了每個執行個體在延遲開始超出應用程式目標之前所能處理的最大穩定請求速率。團隊需要一項目標追蹤擴展政策（target tracking scaling policy），讓端點容量與流量需求保持一致。

團隊應該選擇哪一種類型的擴展指標（scaling metric）？

<details>
<summary>查看英文原題</summary>

An online gaming studio's personalization team hosts a recommendation ranking model on an Amazon SageMaker AI real-time endpoint with a single production variant. Request payloads are consistent, but traffic increases sharply after game content releases. Load testing shows the maximum steady request rate that each instance can handle before latency begins to miss the application objective. The team needs a target tracking scaling policy that keeps endpoint capacity aligned with traffic demand.

Which type of scaling metric should the team choose?

</details>

### 選項
- **A.** 使用模型回應時間指標設定目標追蹤，並搭配安全係數將目標設在應用程式延遲目標以下。
- **B.** 使用單一執行個體請求量（per-instance request-volume）指標設定目標追蹤，並搭配安全係數將目標設在測試所得最大值以下。 ✅ **[正確答案]**
- **C.** 使用平均 CPU 使用率指標設定目標追蹤，並搭配安全係數將目標設在測試所得處理器水準以下。
- **D.** 使用無伺服器並行使用率（serverless concurrency utilization）指標設定目標追蹤，並搭配安全係數將目標設在測試所得最大值以下。

### 正確答案與中文解析
**正確答案**：`B`

對於 SageMaker AI 即時端點而言，當指標與擴展政策所增減的容量之間存在明確的線性對應關係時，目標追蹤（target tracking）效果最好。單一執行個體請求量指標（例如擴展政策中的 `SageMakerVariantInvocationsPerInstance`，或對應的 CloudWatch 指標 `InvocationsPerInstance`）正符合此設計邏輯，因為增加執行個體會直接降低每個執行個體所承擔的流量。

負載測試非常重要，因為目標值並非放諸四海皆準的常數。工程師應找出仍能符合延遲目標的單一執行個體最大流量水準，然後套用安全係數（safety factor）將擴展目標設定在該上限以下。延遲與 CPU 使用率依然是極具價值的營運訊號，但通常更適合用於儀表板、告警，或在它們直接代表系統瓶頸時作為自訂政策指標。無伺服器佈建並行指標專用於無伺服器推論，並不適用於標準即時端點變體。

AWS 在以下文件中詳細說明了 SageMaker 端點自動擴展與指標選擇：自動擴展 SageMaker 模型 [https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling.html] 與定義擴展政策 [https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-add-code-define.html]。關於如何使用負載測試與安全係數來決定目標值，請參閱對端點進行負載測試 [https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-scaling-loadtest.html]。

**各選項官方回饋（中文）**：
- **A.** 模型回應時間有助於監控使用者體驗與偵測效能退化。然而，延遲屬於落後症狀（lagging symptom），針對此流量驅動的政策而言，它與端點容量之間的擴展對應關係不如單一執行個體請求量直接。
- **B.** 當擴展需要隨流量需求調整時，單一執行個體請求量指標非常適合 SageMaker AI 即時端點。負載測試已提供實測上限，搭配適當的安全係數將目標設在該最大值以下，即可保留延遲緩衝空間（headroom）。
- **C.** 當 CPU 飽和是主要瓶頸時，CPU 使用率可作為有效的自訂指標。但在本情境中，團隊已測出每個執行個體的請求處理容量，因此以吞吐量為基礎的端點指標更適合用於目標追蹤。
- **D.** 無伺服器並行使用率指標適用於自動擴展 SageMaker AI 無伺服器推論的佈建並行（provisioned concurrency），不適用於標準即時端點的正式環境變體。本情境使用的是即時端點，因此此指標類型與託管模式不符。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是 SageMaker AI 即時端點自動擴展（Auto Scaling）的目標追蹤指標選擇。關鍵線索為「單一正式環境變體的即時端點」、「請求酬載一致」且「負載測試已測出單一執行個體的最大穩定請求速率」，因此應選用與容量直接成比例的預定義吞吐量指標 `SageMakerVariantInvocationsPerInstance` 並加上安全係數。
- **🔍 各選項用途**：
  - **A.** 模型回應時間（延遲）主要用於監控 SLA 與使用者體驗。它是系統過載後的落後指標，與執行個體數量不成直接線性比例，不適合作為流量驅動型目標追蹤的主要擴展指標。
  - **B.（✅ 正解）** 單一執行個體請求量（`SageMakerVariantInvocationsPerInstance`）是 SageMaker 即時端點目標追蹤的標準預定義指標。搭配負載測試上限與安全係數設定目標值，能隨流量精準擴縮容並預留延遲緩衝，為最佳解。
  - **C.** 平均 CPU 使用率可用於自訂擴展政策，但僅在 CPU 明確為唯一瓶頸時適用（且無法反映 GPU 或 I/O 瓶頸）。在本題已知單一執行個體最大請求速率的情況下，直接用請求量指標更準確且免自訂。
  - **D.** 無伺服器並行使用率指標專用於 SageMaker 無伺服器推論的佈建並行自動擴展。本題託管模式為標準即時端點，服務與指標類型不匹配。

---

## 第 10 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某生物製藥研究實驗室的 ML 資料工程團隊正在為疾病風險模型準備訓練資料集。每日觀測紀錄以 Parquet 檔案形式抵達 Amazon S3，而診所屬性則儲存在 Amazon RDS 資料庫中。團隊必須依據 `patient_id` 聯結（join）這兩個資料來源、套用簡單轉換，並依定期排程將合併後的資料集寫回 Amazon S3。團隊希望將自訂程式碼減至最少，並避免管理叢集。

哪一種解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A biopharmaceutical research lab's ML data engineering team is preparing a training dataset for a disease risk model. Daily observation records arrive as Parquet files in Amazon S3, and clinic attributes are stored in an Amazon RDS database. The team must join the sources by patient_id, apply simple transformations, and write the merged dataset back to Amazon S3 on a recurring schedule. The team wants to minimize custom code and avoid managing a cluster.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 建立包含 Amazon S3 與 JDBC 資料來源的 AWS Glue Studio 視覺化 ETL 作業，加入依 `patient_id` 聯結的 Join 轉換，然後將合併後的資料集寫入 Amazon S3。 ✅ **[正確答案]**
- **B.** 設定應用程式或 Kinesis Data Streams 將觀測事件傳送至 Amazon Data Firehose，使用 Lambda 轉換後將紀錄寫入 Amazon S3。
- **C.** 使用 AWS Glue 編目程式（crawler）為 Amazon S3 檔案建立目錄並在 Amazon Athena 中查詢資料表，匯出查詢結果後再於後續步驟附加診所屬性。
- **D.** 啟動一個長期運行的 Amazon EMR Spark 叢集並連線至 Amazon S3 與 JDBC 資料來源，執行自訂 PySpark 聯結，然後將合併後的資料集寫入 Amazon S3。

### 正確答案與中文解析
**正確答案**：`A`

當資料準備任務需要受管 ETL、整合多個資料來源、執行資料聯結並依排程輸出至 Amazon S3 時，AWS Glue Studio 是最佳選擇。Glue Studio 讓工程師能以視覺化方式組合資料來源、轉換與目標來建立 ETL 工作流程，並由 AWS Glue 在底層無伺服器地執行 Spark 作業，團隊完全無須佈建或維運 EMR 叢集。Glue 視覺化 Join 轉換專為依 `patient_id` 等相符鍵值合併兩個資料集而設計，直接滿足此合併需求。

Amazon EMR 與 Spark 雖具備強大的大規模聯結能力，但會帶來超出本情境需求的營運負擔與自訂程式碼。Amazon Data Firehose 針對近即時串流傳送與單筆紀錄轉換進行最佳化，不適合跨獨立來源的鍵值批次聯結。Athena 與 Glue Data Catalog 擅長結構描述探索與對 S3 資料進行臨時（ad hoc）SQL 分析，但單純對單一來源建立目錄與查詢並無法建立定期聯結的訓練資料集。如需更多資訊，請參閱使用 AWS Glue Studio 建立 ETL 作業 [https://docs.aws.amazon.com/glue/latest/dg/author-job-glue.html] 與 AWS Glue Join 轉換 [https://docs.aws.amazon.com/glue/latest/dg/transforms-configure-join.html]。

**各選項官方回饋（中文）**：
- **A.** AWS Glue Studio 提供視覺化介面來建置 ETL 工作流程，並支援 Amazon S3 與 JDBC 等資料來源。Glue 作業可聯結資料集、依排程執行，並將轉換後的輸出寫入 Amazon S3，無須團隊管理 EMR 叢集。
- **B.** Amazon Data Firehose 專為將串流紀錄受管傳送至 Amazon S3、Amazon Redshift 與 Amazon OpenSearch Service 等目的地而設計。它雖能用 Lambda 轉換單筆紀錄，但並不適合依據鍵值將現有的 Amazon S3 檔案與資料庫屬性進行聯結。
- **C.** AWS Glue 編目程式與 Athena 適合探索結構描述（schema）及查詢 Amazon S3 中的資料。此選項並未在定期 ETL 工作流程中完成所需的 S3 觀測紀錄與資料庫屬性聯結。
- **D.** 搭配 Spark 的 Amazon EMR 雖能聯結多個來源的資料並將結果寫入 Amazon S3，但此做法需要管理叢集並撰寫更多自訂程式碼，因此無法最佳地滿足降低營運負擔的需求。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是跨異質資料來源（S3 Parquet 與 Amazon RDS）進行定期批次聯結（ETL）的無伺服器低程式碼方案。關鍵限制在於「定期排程執行」、「最少自訂程式碼」與「避免管理叢集」。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** AWS Glue Studio 是無伺服器的視覺化 ETL 服務，原生支援 S3 與 JDBC（RDS）資料來源、視覺化 Join 轉換以及排程執行。它免去叢集管理並大幅減少程式碼量，為最佳解。
  - **B.** Amazon Data Firehose 搭配 Lambda 用於即時串流資料的單筆轉換與落地。它無法處理跨 S3 批次檔案與 RDS 資料表的關聯式 Join 作業。
  - **C.** AWS Glue Crawler 與 Amazon Athena 用於 S3 資料湖的結構描述探索與互動式 SQL 查詢。僅查詢 S3 並匯出再手動附加 RDS 屬性無法構成完整的自動化定期 ETL 流程。
  - **D.** Amazon EMR（Spark）適合需要高度客製化叢集調校的超大規模資料處理。長期運行叢集並撰寫自訂 PySpark 程式碼同時違反了「避免管理叢集」與「最少自訂程式碼」兩項限制。

---

## 第 11 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某區域物流供應商在 Amazon SageMaker AI 中訓練一個神經網路，利用路線、天氣與駕駛員遙測特徵預測配送延遲。在多次訓練執行期間，訓練損失（training loss）持續下降，但驗證損失（validation loss）先是改善，隨後在更多訓練週期（epochs）後反而上升。ML 工程師希望在維持適合該任務之模型架構的同時，改善模型的泛化能力（generalization）。

ML 工程師應該採取哪一項行動？

<details>
<summary>查看英文原題</summary>

A regional logistics provider trains a neural network in Amazon SageMaker AI to predict delivery delays from route, weather, and driver telemetry features. During several training runs, the training loss continues to decrease, but the validation loss improves at first and then rises after additional epochs. The ML engineer wants to improve generalization while keeping the model architecture suitable for the task.

Which action should the ML engineer take?

</details>

### 選項
- **A.** 降低正規化（regularization）強度，並選擇訓練損失最低的檢查點（checkpoint）。
- **B.** 套用如 dropout 等正規化技術，並依據驗證損失提前停止訓練（early stopping）。 ✅ **[正確答案]**
- **C.** 透過增加網路層數來提高模型容量，並持續訓練更多週期（epochs）。
- **D.** 僅針對訓練損失調整超參數，並使用所有可用資料重新訓練。

### 正確答案與中文解析
**正確答案**：`B`

當訓練損失持續下降而驗證損失卻上升時，通常代表發生了過度擬合（overfitting）：模型正在學習無法在訓練集之外良好泛化的模式（甚至雜訊）。實務上的應對方式是採用以驗證為驅動的控制機制（如提前停止 early stopping），以及正規化技術（如 dropout、權重衰減 weight decay，或在適當時選用較簡單的模型）。

訓練與驗證曲線之所以實用，是因為它們能將「最佳化進度」與「泛化品質」區分開來。模型在訓練目標上可能持續進步，對新樣本的實用性卻不斷下降，因此依據驗證損失選擇檢查點通常遠優於選擇最後一個 epoch 或訓練損失最低的檢查點。

增加模型容量或延長訓練時間更適合用來解決欠擬合（underfitting），即訓練與驗證表現皆不佳的情況。在本情境中，這些做法完全背道而馳，因為模型已經越來越貼合訓練集。AWS 在 SageMaker AI 訓練與驗證曲線指南 [https://docs.aws.amazon.com/sagemaker/latest/dg/train-valid-curve.html] 中討論了如何利用訓練與驗證曲線識別過度擬合並調整正規化。

**各選項官方回饋（中文）**：
- **A.** 降低正規化會讓模型有更大自由度去死記訓練集。選擇訓練損失最低的檢查點則忽略了驗證集表現出模型對未見資料效能正在惡化的事實。
- **B.** 此行動直接處理代表過度擬合（overfitting）的現象，即模型持續貼合訓練資料，但在驗證資料上表現變差。Dropout 可減少訓練時對特定神經元的依賴，而提前停止則有助於在驗證效能惡化前保留最佳檢查點。
- **C.** 增加層數會提高模型擬合複雜模式（包括訓練資料中的雜訊）的能力。在驗證損失已開始上升後繼續訓練只會讓過度擬合更加嚴重，而非改善泛化能力。
- **D.** 僅針對訓練損失最佳化會失去判斷模型能否泛化至未見樣本的訊號。在沒有驗證回饋的情況下用所有資料重新訓練會掩蓋過度擬合問題，降低模型選擇的可靠度。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是透過訓練損失與驗證損失曲線診斷「過度擬合（Overfitting）」並採取正確的緩解措施。關鍵現象是訓練損失持續下降、驗證損失先降後升，代表模型記憶了訓練集雜訊而喪失泛化能力，應導入正規化與提前停止機制。
- **🔍 各選項用途**：
  - **A.** 降低正規化並挑選訓練損失最低的檢查點是針對欠擬合的做法。在過度擬合情境下這麼做只會加劇死記訓練資料的問題，導致線上推論表現更差。
  - **B.（✅ 正解）** Dropout 等正規化技術可抑制神經網路對特定特徵或雜訊的過度依賴，而依據驗證損失執行提前停止（early stopping）能在泛化能力開始退化前鎖定最佳模型權重，為標準且正確的解法。
  - **C.** 增加神經網路層數（提高模型容量）與增加訓練週期適用於欠擬合（高偏差）。本題已明顯過度擬合，增加容量與訓練時間只會讓驗證損失進一步惡化。
  - **D.** 僅依訓練損失調參並取消驗證集會完全喪失對泛化能力的監控，無法偵測或防止過度擬合，屬於錯誤的 ML 開發實務。

---

## 第 12 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某智慧農業分析團隊在 Amazon SageMaker AI 即時端點上執行作物產量預測模型。在經歷數次流量尖峰後，使用者回報間歇性逾時（timeouts）。團隊需要一個單一的營運檢視介面，能夠顯示端點流量、延遲、錯誤、運算使用率與節流（throttling），以便待命工程師偵測資源飽和並在部署後調查效能退化問題。

哪一種解決方案能以最適合營運的監控方法滿足這些需求？

<details>
<summary>查看英文原題</summary>

A smart agriculture analytics team runs crop-yield prediction models on Amazon SageMaker AI real-time endpoints. After several traffic spikes, users report intermittent timeouts. The team needs a single operations view that can show endpoint traffic, latency, errors, compute utilization, and throttling so on-call engineers can detect saturation and investigate regressions after deployments.

Which solution will meet these requirements with the MOST operationally appropriate monitoring approach?

</details>

### 選項
- **A.** 建立 Cost Explorer 報告，依端點標籤、執行個體家族、使用類型與業務負責人對 SageMaker 支出進行分組。
- **B.** 建立 AWS Config 合規檢視，追蹤端點設定、安全群組變更、加密狀態與政策漂移（policy drift）。
- **C.** 建立 CloudTrail 事件檢視，篩選 SageMaker API 呼叫、端點更新、存取嘗試與部署動作。
- **D.** 建立 CloudWatch 儀表板，以圖表呈現 SageMaker 端點呼叫數、延遲、錯誤、使用率與節流指標。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

當營運團隊需要為 SageMaker AI 推論端點建立整合的效能檢視介面時，Amazon CloudWatch 儀表板是最合適的選擇。AWS 明確區分了 CloudWatch、CloudTrail 與 AWS Config 的職責：CloudWatch 用於指標、儀表板、告警與日誌；CloudTrail 用於 API 稽核；而 AWS Config 則用於資源組態歷程與合規性檢查。

對於託管的 ML 端點，實用的儀表板小工具通常包含呼叫量（invocation volume）、延遲（latency）、錯誤率、CPU 或 GPU 使用率、記憶體使用率、容量與節流（throttling）。這些訊號可協助 ML 工程師區分究竟是應用程式效能退化、資源飽和、流量尖峰還是基礎設施故障。

CloudTrail 與 AWS Config 在 MLOps 環境中依然重要，但回答的是不同問題：CloudTrail 協助查明是誰變更了端點或部署組態；AWS Config 協助確認資源是否偏離核准設定；Cost Explorer 則用於成本歸屬與最佳化，應作為效能監控的輔助而非替代品。

如需更多資訊，請參閱 CloudWatch 儀表板概觀 [https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Dashboards.html] 與 CloudWatch 中的 SageMaker AI 指標 [https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項不正確，因為 Cost Explorer 用於分析與預測 AWS 隨時間推移的成本與使用量。成本趨勢雖有助於最佳化支出，但無法顯示延遲、錯誤、使用率或節流等營運健康指標。
- **B.** 此選項不正確，因為 AWS Config 用於記錄資源組態變更與評估合規規則。它適合稽核與治理，但不是用來建立即時端點效能儀表板的工具。
- **C.** 此選項不正確，因為 CloudTrail 記錄的是 API 活動，用於稽核是誰變更或存取了 AWS 資源。CloudTrail 無法提供端點延遲、使用率、呼叫量或節流等主要的時間序列效能檢視。
- **D.** 此選項正確，因為 CloudWatch 是 AWS 主要的效能監控、儀表板、告警與日誌彙整服務。SageMaker AI 會將端點與基礎設施指標發布至 CloudWatch，使其非常適合在單一介面中監控流量、延遲、失敗、飽和度與節流狀況。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是區分 AWS 營運監控、稽核、合規與成本管理服務的職責。情境要求在單一介面即時監控 SageMaker 端點的呼叫量、延遲、錯誤、運算使用率與節流等時間序列效能指標，這是 Amazon CloudWatch 儀表板的核心功能。
- **🔍 各選項用途**：
  - **A.** AWS Cost Explorer 用於視覺化分析與預測 AWS 帳單費用與資源使用趨勢。它屬於財務成本管理工具，無法監控即時推論延遲、錯誤或資源飽和度。
  - **B.** AWS Config 用於持續記錄資源組態變更歷史並評估安全與合規規則（如加密設定、安全群組漂移）。它不提供即時端點效能指標與儀表板。
  - **C.** AWS CloudTrail 用於記錄帳戶內的 API 呼叫與管理事件，以供安全稽核（查明誰在何時做了什麼變更）。它不負責收集與視覺化端點吞吐量、延遲與 CPU/GPU 使用率等效能指標。
  - **D.（✅ 正解）** Amazon CloudWatch 是 AWS 原生營運監控服務，SageMaker AI 會自動將端點呼叫數、延遲、錯誤、節流與運算資源使用率指標發布至 CloudWatch。建立 CloudWatch 儀表板即可在單一介面完整掌握端點健康狀態，為最佳解。

---

## 第 13 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某旅遊市集（travel marketplace）的搜尋工程團隊正在為客戶旅程規劃建置一個檢索增強生成（RAG）應用程式。住宿庫存、設施關聯、取消規則與會員資格規則皆已存放在 Amazon Aurora PostgreSQL 的關聯式資料表中。該應用程式必須在檢索期間找出語意相似的住宿描述，同時對這些現有資料表套用 SQL 述詞（predicates）與聯結（joins）。團隊必須避免將可搜尋屬性複製或同步到獨立的搜尋索引中，且預期資料集規模將維持在中等大小。

哪一種解決方案最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A travel marketplace's search engineering team is building a retrieval augmented generation application for customer trip planning. The lodging inventory, amenity relationships, cancellation rules, and loyalty eligibility rules already reside in Amazon Aurora PostgreSQL relational tables. The application must find semantically similar lodging descriptions and apply SQL predicates and joins across these existing tables during retrieval. The team must avoid duplicating or synchronizing searchable attributes into a separate search index. The dataset is expected to remain moderate in size.

Which solution will best meet these requirements?

</details>

### 選項
- **A.** 設定搭配 pgvector 的 Aurora PostgreSQL，將嵌入向量（embeddings）與現有關聯式資料儲存在一起。 ✅ **[正確答案]**
- **B.** 將 Amazon S3 設定為向量儲存庫，並使用 Amazon Athena 查詢住宿中繼資料。
- **C.** 設定 Amazon Data Firehose 轉換紀錄，並將嵌入向量載入 Amazon Redshift。
- **D.** 將 OpenSearch Serverless 設定為向量儲存庫，並將結構化屬性複寫至索引中。

### 正確答案與中文解析
**正確答案**：`A`

針對此工作負載，搭配 `pgvector` 的 Aurora PostgreSQL 是最佳選擇，因為應用程式本就依賴關聯式資料表，且必須將檢索留在同一個資料庫中。`pgvector` 擴充套件讓 PostgreSQL 能在向量欄位中儲存嵌入向量（embeddings）並執行相似度比對，同時讓單一查詢直接結合標準的 SQL 述詞與多表聯結（joins）。

OpenSearch Serverless 是大規模語意搜尋的強大選擇，且 OpenSearch 索引也能將中繼資料欄位與向量儲存在一起以進行篩選檢索；但它在本題中不適用，因為團隊明確要求避免維護需要複製與同步關聯式屬性的獨立搜尋索引。Amazon S3 搭配 Athena 較適合資料湖分析，而 Data Firehose 則是資料擷取與傳送服務，並非此關聯式檢索路徑的查詢服務層。

實務上的取捨在於依據應用程式的存取模式來選擇向量儲存庫：OpenSearch 通常是大型以搜尋為核心之 RAG 系統的預設架構，而當中等規模的工作負載需要讓結構化資料、向量資料與關聯式 SQL 邏輯共存於同一資料庫時，Aurora PostgreSQL 搭配 `pgvector` 便是最合適的方案。如需更多資訊，請參閱為知識庫設定向量儲存庫 [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html] 與將 Aurora PostgreSQL 作為向量資料庫 [https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.VectorDB.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項正確，因為 pgvector 為相容於 PostgreSQL 的資料庫新增了向量儲存與相似度搜尋能力。當應用程式需要同時結合向量搜尋以及對現有關聯式資料表的 SQL 述詞與聯結時，Aurora PostgreSQL 是絕佳選擇。
- **B.** Amazon S3 適合持久性的資料湖儲存，而 Athena 可查詢 S3 中的結構化資料。然而，此做法並未將檢索保留在現有的 Aurora PostgreSQL 資料表中，且 Athena 並非針對這些應用程式資料表執行 SQL 聯結與向量相似度的服務路徑。
- **C.** Amazon Data Firehose 專為串流傳送與轉換至 S3、Redshift 與 OpenSearch 等目的地而設計。將紀錄載入 Redshift 不符合避免獨立同步儲存庫的需求，也無法直接針對現有的 Aurora PostgreSQL 資料表執行檢索。
- **D.** OpenSearch Serverless 雖能支援可擴展的向量搜尋以及在欄位與向量一同建立索引時的中繼資料篩選，但此做法會建立獨立索引並需要複寫或同步機制，與必須直接對現有關聯式資料表使用 SQL 聯結的要求相衝突。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是依據資料存取模式與架構限制選擇合適的 RAG 向量資料庫。關鍵條件為「現有資料已在 Aurora PostgreSQL 關聯式資料表中」、「檢索時須同時執行向量相似度搜尋與多表 SQL joins」、「禁止複製或同步至獨立索引」以及「資料集規模中等」，因此應直接啟用 Aurora PostgreSQL 的 `pgvector` 擴充套件。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Aurora PostgreSQL 搭配 `pgvector` 擴充套件可直接在原有關聯式資料庫內儲存向量並執行混合查詢（向量相似度 + SQL 述詞與 joins）。它完全免除資料複製與同步負擔，完美契合中等規模且重度依賴關聯式邏輯的 RAG 場景。
  - **B.** Amazon S3 搭配 Amazon Athena 用於無伺服器資料湖的批次分析查詢，並非低延遲應用程式檢索層，且會脫離現有的 Aurora PostgreSQL 資料表。
  - **C.** Amazon Data Firehose 與 Amazon Redshift 分別用於串流落地與企業級資料倉儲分析。將資料同步至 Redshift 不僅違反「避免獨立同步儲存庫」的限制，也不適合線上即時 RAG 查詢。
  - **D.** Amazon OpenSearch Serverless 擅長大規模獨立向量與全文檢索，但需要額外建立索引並複製/同步結構化屬性，且不支援對原有關聯式資料表直接進行 SQL joins，違反本題核心限制。

---

## 第 14 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家社區信用合作社的合規工程團隊正在 Amazon S3 中準備內部政策手冊，以供 Amazon Bedrock Knowledge Bases 的 RAG 應用程式使用。該應用程式必須能依據語意檢索政策內容、依部門與生效日期篩選檢索結果，並在回應中顯示文件血緣（lineage）。團隊不希望日期、部門代碼或來源 ID 等管理欄位被切分到可搜尋的政策文字區塊（chunks）中。

哪一種文件準備方式最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A community credit union's compliance engineering team is preparing internal policy manuals in Amazon S3 for an Amazon Bedrock Knowledge Bases RAG application. The application must retrieve policy text by meaning, filter retrieved context by department and effective date, and show document lineage in the response. The team does not want administrative fields such as dates, department codes, or source IDs to be split into the searchable policy text chunks.

Which document preparation approach will meet these requirements?

</details>

### 選項
- **A.** 停用每份政策手冊的分塊（chunking）功能，將每份完整文件一次性嵌入（embed），並在產生回答後篩選結果。
- **B.** 為 S3 文件建立中繼資料伴隨檔案（metadata sidecar files），將管理欄位保留在分塊文字之外，然後同步知識庫。 ✅ **[正確答案]**
- **C.** 為每個部門建立獨立的 S3 前綴（prefix），為每個前綴建立各自的知識庫，並依前綴路由使用者的問題。
- **D.** 將管理欄位加在每個文件章節的開頭，對合併後的文字使用預設分塊（default chunking），然後同步知識庫。

### 正確答案與中文解析
**正確答案**：`B`

在 RAG 文件準備中，核心心智模型是將「應該被嵌入的內容」與「應該用來引導檢索的中繼資料」分離。政策本文應經過解析、分塊、嵌入並建立索引，讓語意搜尋能找到最相關的段落；而部門、生效日期、來源文件 ID 與血緣等管理欄位，則更適合儲存為中繼資料，讓應用程式能進行篩選或顯示來源，而不致將這些欄位變成干擾語意檢索的雜訊。

Amazon Bedrock Knowledge Bases 在擷取來源資料時，會解析文件、對文字分塊、產生嵌入向量（embeddings），並將向量儲存於向量資料庫（vector store）。該服務支援使用與來源文件關聯的中繼資料進行檢索篩選，因此為 S3 文件準備伴隨中繼資料檔案（sidecar metadata）非常切合此情境。詳見 Overview of how Amazon Bedrock Knowledge Bases turns unstructured documents into a knowledge base [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-data.html] 與 Amazon S3 data source connector for Amazon Bedrock Knowledge Bases [https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html]。

將中繼資料直接寫入本文是 RAG 系統中常見的反模式（anti-pattern）。雖然看似簡單，但會讓中繼資料的 token 被嵌入並參與語意比對，進而降低檢索相關性並使篩選變得不可靠。相反地，停用分塊會導致單一向量涵蓋過多內容，使檢索粒度過粗，將大量不必要的上下文傳送給模型。

分塊策略與中繼資料擷取是相輔相成的：區塊大小決定系統檢索相關上下文的精準度，而中繼資料提供結構化的篩選條件（如部門、存取控制、日期、主題或來源）。更多分塊行為的細節請參閱 Chunking strategies for Amazon Bedrock Knowledge Bases [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html]。

**各選項官方回饋（中文）**：
- **A.** 將整份手冊作為單一單位進行嵌入會降低檢索粒度，可能回傳過於寬泛的內容而非最相關的政策段落。此外，在產生回答後才進行篩選為時已晚，因為不相關的上下文可能已經影響了模型的回應。
- **B.** 此方式在資料擷取期間將語意內容與檢索中繼資料分離。政策文字可以被分塊並嵌入以進行語意搜尋，同時部門、生效日期與血緣等欄位仍可用於篩選與來源歸屬（attribution）。
- **C.** 依部門區分內容雖有助於整理檔案，但無法將生效日期篩選或文件血緣作為附加於檢索區塊的中繼資料來處理。與在檢索工作流程中使用中繼資料相比，這也會帶來不必要的維運負擔。
- **D.** 直接將中繼資料加入每個章節會導致這些數值成為被分塊與嵌入的文字內容。這不僅可能汙染語意檢索結果，也無法提供與專屬中繼資料相同的結構化篩選行為。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon Bedrock Knowledge Bases 在 RAG 文件準備中「本文內容與中繼資料分離」的最佳實踐。關鍵需求為：語意檢索政策內文、依部門與生效日期進行結構化篩選、保留文件血緣，且嚴格限制管理欄位不得混入被分塊與嵌入的本文文字中。
- **🔍 各選項用途**：
  - **A.** 停用分塊並於生成後篩選（No-chunking + Post-generation filtering）：將整份文件單次嵌入會大幅降低檢索精準度，且在 LLM 生成後才篩選無法避免無關內容先汙染回應，不符合需求。
  - **B.（✅ 正解）** Amazon S3 中繼資料伴隨檔案（Metadata sidecar files，如 `.metadata.json`）：專為 Amazon Bedrock Knowledge Bases 提供與來源文件關聯的結構化屬性，能將管理欄位與分塊本文分離，同時支援檢索篩選與來源血緣顯示，完全符合題意。
  - **C.** 依部門拆分多個 S3 前綴與獨立 Knowledge Bases：雖可做到粗略的部門隔離，但維運成本高，且仍無法解決生效日期篩選與區塊級文件血緣的需求。
  - **D.** 將中繼資料前置於本文章節後再預設分塊：會直接違反題目「不讓管理欄位被切分進可搜尋文字區塊」的限制，導致語意向量受雜訊干擾且缺乏精確的結構化篩選能力。

---

## 第 15 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一座文化遺產檔案館正在準備一份多模態（multimodal）訓練資料集，用於建立將文物連結至目錄主題的模型。每筆訓練資料都包含數值型的來源出處（provenance）欄位、策展人筆記以及文物照片。檔案館將受保護的文化起源特徵（facet）儲存為中繼資料，且每筆資料都有主題標籤。在訓練之前，ML 工程師必須檢查該特徵的各個值在不同模態間是否分布不均，以及有利（favorable）的主題標籤是否因該特徵而異；接著必須在不改變資料原意的情況下改善資料集。

哪一種方法最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A cultural heritage archive is preparing a multimodal training dataset for a model that links artifacts to catalog topics. Each training item contains numeric provenance fields, curator notes, and object photos. The archive stores a protected cultural-origin facet as metadata and has topic labels for each item. Before training, an ML engineer must check whether facet values are unevenly represented across the modalities and whether favorable topic labels differ by facet. The engineer must then improve the dataset without changing the intended meaning of the records.

Which approach will meet these requirements?

</details>

### 選項
- **A.** 計算策展人筆記與圖說的 BERTScore，然後僅保留語意相似度最高的資產。
- **B.** 針對每個特徵與模態計算 CI 與 DPL，接著重新平衡樣本並加入保留領域語意的資料擴增（domain-preserving augmentations）。 ✅ **[正確答案]**
- **C.** 計算每筆資料的 token 數與影像尺寸，然後將筆記截斷並將照片縮放至固定上限。
- **D.** 僅計算數值欄位的標準差，然後移除超出選定閾值的資料列。

### 正確答案與中文解析
**正確答案**：`B`

偏差分析（bias analysis）的第一步是定義可能受保護或敏感的特徵（facet），接著比較樣本數與標籤在各特徵值之間的分布情況。當關注點在於某個特徵值在訓練資料中過度代表或代表不足時，適用 Class Imbalance（CI）；當關注點在於有利或正向標籤在不同特徵值間出現的比例不一致時，則適用 Difference in Proportions of Labels（DPL）。

對於多模態資料集，實務做法是將模態與特徵中繼資料附加在每筆資產上，以便對數值資料、文字筆記與影像提出相同的偏差檢測問題。若發現某群組或模態代表性不足，工程師可重新平衡樣本集，或採用特定領域的資料擴增（例如文字改寫或安全的影像轉換），只要確保原有的標籤與語意依然有效即可。

BERTScore、標準差、token 數與影像尺寸等指標在資料準備的其他環節各有用途，分別能評估文字相似度、偵測數值離群值或準備模型輸入格式，但無法直接量化受保護特徵的代表性或標籤差異。欲了解更多關於 SageMaker 訓練前偏差指標（如 CI 與 DPL）的資訊，請參閱 Measure pretraining bias [https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html]。

**各選項官方回饋（中文）**：
- **A.** BERTScore 適合用來依據語意相似度比較生成文字與參考文字，但無法衡量受保護特徵值的分布是否均勻，也無法衡量標籤結果是否因特徵而異。只保留相似度最高的文字資產還可能移除有用的影像或數值資料，甚至加劇偏差。
- **B.** Class Imbalance（CI）可衡量某個特徵值的樣本數是否多於或少於其他值，當模態資訊記錄在中繼資料中時，即可檢視數值、文字與影像資產的代表性。Difference in Proportions of Labels（DPL）則衡量有利標籤在不同特徵值之間的比例差異。重新平衡與保留領域語意的資料擴增能在不改變資料原意的前提下改善覆蓋率。
- **C.** Token 數與影像尺寸是檢查模型輸入相容性與控制成本的實用前處理步驟，但它們無法衡量受保護特徵值的類別不平衡或標籤差異。截斷與縮放能標準化輸入，但無法解決多模態偏差分布的需求。
- **D.** 在資料分布合適時，標準差有助於識別數值離群值，但它無法評估文字或影像的代表性，也無法比較不同受保護特徵值的標籤結果。單純以數值閾值刪除資料甚至可能扭曲多模態分布。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查訓練前資料偏差（pretraining bias）的量化指標與多模態資料緩解策略。核心需求包含三點：檢查受保護特徵在多模態間的樣本分布不均（CI）、檢查有利標籤比例是否因特徵而異（DPL），以及在不改變資料原意的前提下改善資料集（重平衡與保留語意的資料擴增）。
- **🔍 各選項用途**：
  - **A.** BERTScore：用於衡量生成文字與參考文字的語意相似度，無法偵測受保護特徵的樣本不平衡或標籤偏差，且依相似度過濾可能加劇資料偏差。
  - **B.（✅ 正解）** CI（Class Imbalance）與 DPL（Difference in Proportions of Labels）搭配重平衡與領域保留擴增：SageMaker Clarify 定義的標準訓練前偏差指標，精準對應「樣本代表性」與「有利標籤比例差異」，並能安全緩解偏差，為最佳解。
  - **C.** Token 數與影像尺寸標準化（截斷、縮放）：屬於模型輸入格式相容性與成本控制的前處理手段，完全無法衡量或修正特徵與標籤的偏差問題。
  - **D.** 數值欄位標準差離群值過濾：僅能處理單一數值模態的極端值，無法評估文字、影像模態的代表性或跨特徵的標籤比例差異。

---

## 第 16 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某市政府福利辦公室正在更新一個使用 Amazon Bedrock 來草擬補助資格規則白話說明的生成式 AI 應用程式。ML 工程團隊修改了提示詞範本（prompt template）並改用較新的基礎模型（foundation model）。在晉升上線前，CI/CD 流程必須能偵測正確性、完整性、相關性與安全性的退化（regressions），且有效回答的措辭可能與參考答案不同。

哪一種解決方案最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A municipal benefits office is updating a generative AI application that uses Amazon Bedrock to draft plain-language explanations of eligibility rules. The ML engineering team changed the prompt template and selected a newer foundation model. Before promotion, the CI/CD process must detect regressions in correctness, completeness, relevance, and safety. Valid answers can be phrased differently from the reference answers.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 使用精確字串比對（exact string matching）將候選回應與儲存的參考答案進行比較，拒絕有效的改寫，並在管線中強制執行相等性檢查。
- **B.** 將候選版本部署至 Amazon Bedrock Guardrails 後方，在正式環境中拒絕被阻擋的回應，並跳過晉升前的評估作業。
- **C.** 量測候選版本的輸入與輸出 token 數，拒絕超出成本目標的發布版本，並在效率提升時核准晉升。
- **D.** 使用 Amazon Bedrock Model Evaluations 搭配提示詞資料集來評估候選版本，對品質與安全性進行評分，並在管線中強制執行閾值關卡。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

針對生成式 AI 的變更，發布關卡（release gate）應使用具代表性的評估資料集來評估候選提示詞或模型，並將評分與接受閾值進行比較。Amazon Bedrock Model Evaluations 支援自動化評估、人工評估與 LLM-as-a-judge 評估等方式，讓團隊能針對工作負載衡量正確性、完整性、相關性與安全性等面向。詳見 Amazon Bedrock model evaluation [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html] 與 Amazon Bedrock model evaluation metrics [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-metrics.html]。

重要的心智模型在於：生成式 AI 的評估通常是語意與行為導向，而非逐位元組（byte-for-byte）比對。精確字串檢查過於脆弱，因為可接受的回答往往與參考答案措辭不同；token 用量等成本量測雖有助於性價比分析，但無法證明回答品質；而 Guardrails 是用於執行時期過濾或阻擋違規內容的防護機制，評估則是部署前的行為量測，負責任的 AI 工作流程應兩者並用，而非互相取代。

**各選項官方回饋（中文）**：
- **A.** 精確字串比對不適合作為生成式 AI 的品質關卡，因為模型輸出經常在保留原意的情況下使用不同措辭。此方法會誤擋可接受的改寫，且可能漏掉需要語意、安全性或任務專屬評估才能發現的品質問題。
- **B.** Guardrails 有助於在執行時期對請求與回應強制實施政策，但無法取代發布前的評估。團隊仍需要晉升前的評估步驟，以量化候選版本在品質與安全性標準上是否出現退化。
- **C.** 計算 token 數有助於估算推論成本與管理提示詞長度，但成本與效率指標無法評估回應是否正確、完整、相關或安全。
- **D.** 此選項利用評估資料集與評估指標，在晉升前測試候選提示詞與模型。由於生成文字無須與參考答案逐字相符即可在語意上正確，以接受閾值（acceptance thresholds）作為 CI/CD 品質關卡是最合適的做法。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查生成式 AI 應用程式在 CI/CD 上線前的品質回歸測試機制。關鍵需求為：在更新 prompt 與基礎模型後、部署上線之前，針對正確性、完整性、相關性與安全性進行自動化品質把關，且必須容許語意正確但措辭不同的回答。
- **🔍 各選項用途**：
  - **A.** 精確字串比對（Exact string matching）：適用於傳統確定性軟體測試，但對非確定性的 LLM 輸出過於死板，會誤殺語意正確的改寫且無法評估安全性。
  - **B.** Amazon Bedrock Guardrails：用於正式環境推論時的即時安全防護與政策強制執行，不能取代上線前的回歸品質評估，跳過發布前評估會導致品質退化直接影響使用者。
  - **C.** Token 用量量測：用於估算推論成本與監控提示詞效率，完全無法驗證回答的正確性、完整性、相關性與安全性。
  - **D.（✅ 正解）** Amazon Bedrock Model Evaluations：提供自動化、人工與 LLM-as-a-judge 評估能力，能對提示詞資料集量化品質與安全性分數並設為 CI/CD 閾值關卡，完美符合需求。

---

## 第 17 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家牙科保險福利管理機構正在 Amazon Bedrock 上建置客服助理，用於草擬理賠與方案保障範圍的回覆。該機構必須防止應用程式在提示詞（prompts）或回應（responses）中洩漏敏感個人資訊，並且必須在正式環境的請求處理期間強制執行禁用主題的政策限制。

哪一種解決方案最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A dental benefits administrator is building a customer service assistant on Amazon Bedrock. The assistant drafts responses about claims and plan coverage. The administrator must prevent the application from exposing sensitive personal information in prompts or responses. The application also must enforce policy restrictions on disallowed subject areas during production requests.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 使用 Amazon Macie 掃描已儲存的提示詞與回應日誌，並隔離包含敏感資料的 S3 物件。
- **B.** 在核准每個提示詞範本進行部署前，先執行包含安全性指標的 Amazon Bedrock Model Evaluations。
- **C.** 為每次推論呼叫設定包含敏感資訊保護（sensitive-information protection）與禁用主題（denied topics）的 Amazon Bedrock Guardrails。 ✅ **[正確答案]**
- **D.** 建立包含政策提醒的 Amazon Bedrock Prompt Management 範本，並在各應用程式中重複使用這些範本。

### 正確答案與中文解析
**正確答案**：`C`

Amazon Bedrock Guardrails 專為生成式 AI 應用程式的執行時期（runtime）政策強制執行而設計。它可套用於提示詞與模型回應，讓防護措施在實際推論期間生效，而不僅限於測試階段。Guardrails 支援內容過濾器、禁用主題（denied topics）與敏感資訊保護（sensitive-information protection）等控制項，詳見 Overview of Amazon Bedrock Guardrails safeguards [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html] 與 Sensitive information filters [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html]。

Amazon Bedrock Model Evaluations 可協助團隊針對提示詞資料集量測模型行為，但評估屬於量測活動，無法取代對每次請求的即時強制管控。Amazon Macie 適合掃描儲存於 S3 的靜態敏感資料，但不是即時 Bedrock 提示詞與回應的攔截點。Prompt Management 適合管理提示詞版本與重用，但由於模型輸出具有機率性，單靠提示詞措辭的約束力遠不如明確的 Guardrail。實務上，負責任的 AI 架構通常會在部署前使用 Evaluations、部署後進行監控，並在應用程式的推論路徑上配置 Guardrails 以強制執行正式環境政策。

**各選項官方回饋（中文）**：
- **A.** Amazon Macie 有助於在 Amazon S3 中探索敏感資料，適用於資料治理與事後檢查。但此方式無法阻止敏感資訊出現在即時模型回應中，也無法在推論當下阻擋禁用主題。
- **B.** 模型評估有助於依據評估資料集衡量品質、安全性、偏差或其他行為，但無法在應用程式部署後對每一次即時的提示詞與回應強制執行執行時期政策。
- **C.** 此選項正確，因為 Amazon Bedrock Guardrails 提供可套用於模型輸入與輸出的執行時期防護機制。敏感資訊保護能管控個人資料的外洩，而禁用主題能阻擋違反應用程式政策的討論領域。
- **D.** 提示詞範本有助於跨應用程式標準化指示與回應格式，但單靠提示詞指令並非執行時期防護機制，模型仍可能產生違反敏感資料或負責任 AI 政策的輸出。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查生成式 AI 應用程式的「執行時期（runtime）」安全與合規防護機制。核心需求為：在正式環境每次推論請求當下，即時防止提示詞與回應洩漏敏感個資（PII），並強制阻擋禁用主題，而非事後稽核或僅在部署前測試。
- **🔍 各選項用途**：
  - **A.** Amazon Macie：用於探索與保護儲存於 Amazon S3 中的靜態敏感資料，屬於事後掃描與資料治理工具，無法在即時推論時攔截敏感資訊或禁用主題。
  - **B.** Amazon Bedrock Model Evaluations：用於部署前以測試資料集評估模型的品質與安全表現，屬於離線量測機制，無法對正式環境的每次推論執行即時政策防護。
  - **C.（✅ 正解）** Amazon Bedrock Guardrails：專為推論路徑設計的執行時期防護層，原生支援敏感資訊過濾（PII 遮蔽/阻擋）與禁用主題（denied topics）設定，直接滿足所有需求。
  - **D.** Amazon Bedrock Prompt Management：用於集中建立、版本控制與重用提示詞範本；由於 LLM 具機率性，僅靠提示詞內的文字提醒無法保證強制合規。

---

## 第 18 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家醫療器材製造商的文件團隊維護著一個生成式 AI 助理，該助理使用 Amazon Bedrock Knowledge Bases 先檢索維修手冊章節，再為技術人員草擬回答。團隊擁有一組精選的測試問題與主題專家（SME）核准的參考答案，需要一種可重複執行的監控方法，重點評估「檢索是否回傳了正確的佐證上下文」，而不只是最終回答是否流暢。

哪一種解決方案最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A medical device manufacturer's documentation team maintains a generative AI assistant that uses Amazon Bedrock Knowledge Bases to retrieve service manual sections before drafting answers for technicians. The team has a curated set of test questions and SME-approved reference answers. The team needs a repeatable monitoring method that focuses on whether retrieval returns the right supporting context, not only whether the final answer is fluent.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 使用精確比對將最終生成的回答與參考字串比較，只要任何措辭不同就判定發布失敗。
- **B.** 監控知識庫的 Amazon CloudWatch 執行時期指標，並將延遲、錯誤與節流（throttling）作為檢索分數。
- **C.** 使用提示詞資料集執行 Amazon Bedrock RAG evaluations，並追蹤上下文相關性（context relevance）與上下文覆蓋率（context coverage）指標。 ✅ **[正確答案]**
- **D.** 將 Amazon Bedrock Guardrails 套用於 RAG 應用程式，並將禁用主題命中數與 PII 偵測結果視為檢索準確度。

### 正確答案與中文解析
**正確答案**：`C`

對於 RAG 應用程式，檢索品質應與回答流暢度分開評估，因為語氣流暢的回答仍可能建立在錯誤的上下文之上。Amazon Bedrock RAG evaluations 支援使用提示詞資料集與檢索導向指標來評估檢索行為，詳見 Overview of Amazon Bedrock RAG evaluations [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html]。

Context relevance（上下文相關性）與 Context coverage（上下文覆蓋率）等指標能回答兩個實務關鍵問題：檢索出的段落是否與問題相關，以及這些段落是否包含足以支撐預期答案的資訊。指標定義可參考 Amazon Bedrock RAG evaluation metrics [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html]。CloudWatch 可觀測性對於執行時期健康、追蹤與擷取狀態依然重要，但維運遙測是檢索準確度評估的互補而非替代，詳見 Observability for Amazon Bedrock Knowledge Bases [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-managed-observability.html]。

Guardrails 負責在請求處理期間強制執行安全政策，而評估則是對照評估集衡量系統行為。精確字串比對同樣不適合作為生成系統的品質關卡，因為同一個正確答案可以有多種表達方式，因此使用具閾值的評估指標更適合進行回歸監控。

**各選項官方回饋（中文）**：
- **A.** 精確字串比對對生成式 AI 過於脆弱，因為有效回答常在保留原意的情況下使用不同措辭。此外，此做法評估的是最終回應，並未獨立衡量 RAG 系統的檢索品質。
- **B.** CloudWatch 指標適用於維運監控，可呈現執行時期的健康狀態、效能與錯誤，但無法判斷檢索出的段落是否與技術人員的問題相關，或是否充分涵蓋參考答案所需資訊。
- **C.** 此方案透過將檢索到的上下文與評估資料集進行比較，直接評估 RAG 系統的檢索環節。上下文相關性與上下文覆蓋率皆為檢索導向指標，能讓團隊掌握知識庫是否回傳了有用的佐證段落。
- **D.** Guardrails 用於執行時期的安全性政策防護（如過濾有害內容或保護敏感資訊）。雖然安全防護很重要，但它無法衡量檢索出的上下文對問題而言是否準確或相關。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 RAG 系統「檢索品質（retrieval quality）」的專項評估方法。情境關鍵在於團隊已備妥測試題與 SME 參考答案，且目標明確聚焦於「檢索是否帶回正確且充分的佐證段落」，而非僅評估生成流暢度或系統維運指標。
- **🔍 各選項用途**：
  - **A.** 精確字串比對（Exact matching）：只比對最終生成文字的字面一致性，不僅對 LLM 改寫過於脆弱，也完全沒有獨立評估 RAG 的檢索層表現。
  - **B.** Amazon CloudWatch 執行時期指標：用於監控延遲、錯誤率與節流等基礎設施與服務健康狀態，無法衡量檢索回傳內容的語意相關性或資訊完整性。
  - **C.（✅ 正解）** Amazon Bedrock RAG evaluations（Context relevance & Context coverage）：專為評估 Knowledge Bases 檢索成效而設，直接量化檢索段落與問題的相關性以及對參考答案的覆蓋度，完全符合需求。
  - **D.** Amazon Bedrock Guardrails：負責推論期間的安全性與合規過濾（如禁用主題與 PII），與檢索準確度無關。

---

## 第 19 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某海運保險分析團隊在 Amazon SageMaker AI 中訓練一個表格式（tabular）理賠嚴重程度預測模型。目前團隊在筆記本中一次手動執行一個實驗，以嘗試不同的學習率（learning rates）、樹深度（tree depths）與取樣值（sampling values）。團隊希望由 SageMaker AI 自動探索候選數值、執行訓練作業，並以最少的自訂編排工作回傳在驗證集 RMSE（validation RMSE）上表現最佳的模型版本。

哪一種解決方案最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A marine insurance analytics team trains a tabular claim-severity model in Amazon SageMaker AI. The team currently starts notebook experiments one at a time to try different learning rates, tree depths, and sampling values. The team wants SageMaker AI to explore candidate values, run the training jobs, and return the model version that performs best on validation RMSE with the least custom orchestration.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 建立一個 SageMaker AI 自動模型調校（automatic model tuning）作業，將 validation RMSE 設為目標指標，並為選定的超參數指定可調校範圍。 ✅ **[正確答案]**
- **B.** 建立一個 SageMaker AI Processing 作業來抽樣候選超參數，並在每次執行後於 Amazon CloudWatch 中檢查產生的指標。
- **C.** 建立一個包含多個生產變體（production variants）的 SageMaker AI 端點，並將加權流量路由至以不同超參數訓練出的模型。
- **D.** 從筆記本啟動多個固定超參數值的 SageMaker AI 訓練作業，並在 MLflow 中比較記錄的指標。

### 正確答案與中文解析
**正確答案**：`A`

超參數最佳化（Hyperparameter optimization, HPO）屬於訓練階段的作業：系統會重複執行候選訓練作業、依據目標指標評估每個候選模型，並找出表現最佳的組態。在 SageMaker AI 中，自動模型調校作業（automatic model tuning job）是受管的最佳做法，只需提供訓練定義、可調校的超參數範圍，以及由訓練作業輸出的目標指標（例如 `validation:rmse`）。

MLflow 等實驗追蹤工具可協助團隊比較執行結果並保留指標以利重現，但「追蹤」並不等於「自動編排搜尋」。雖然也能透過自訂 Processing 作業或筆記本迴圈來抽樣超參數，但這會增加維運負擔，因為團隊必須自行實作搜尋策略、排程與最佳候選模型挑選邏輯。

生產變體（production variants）等部署機制解決的是另一類問題：在推論流量下比較已訓練完成的模型；而本題需求是在部署前依據驗證指標自動挑選超參數。詳見 Perform automatic model tuning with SageMaker AI [https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning.html] 與 Define metrics and environment variables for automatic model tuning [https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-metrics-variables.html]。

**各選項官方回饋（中文）**：
- **A.** 此方案使用專為以不同超參數值執行多個訓練作業而設計的受管調校功能。將 validation RMSE 設為目標指標，完全契合模型選優的需求。
- **B.** Processing 作業雖能執行自訂程式碼，CloudWatch 也能擷取維運日誌與指標，但此方式需要自行撰寫搜尋邏輯並人工判讀結果，而非使用受管的超參數最佳化服務。
- **C.** 生產變體適用於透過推論流量對已部署的模型進行受控比較，它解決的是正式環境評估問題，而非訓練階段的自動化超參數探索。
- **D.** MLflow 適合用來追蹤實驗參數、指標、產物與比較結果，但此做法仍仰賴人工挑選並啟動固定組態，未能滿足最少自訂編排的需求。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon SageMaker AI 的受管超參數最佳化（HPO）能力。核心需求是將目前手動逐一測試超參數的流程自動化，依據 validation RMSE 找出最佳模型，且限制條件為「最少的自訂編排（least custom orchestration）」。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** SageMaker AI Automatic Model Tuning（HPO）：專為自動探索超參數空間、排程多組訓練作業並依指定目標指標（validation RMSE）回傳最佳模型而設計的受管功能，完全符合需求。
  - **B.** SageMaker AI Processing Job + CloudWatch：Processing 作業用於自訂資料前處理或評估腳本，若拿來做超參數抽樣需自行實作搜尋與挑選邏輯，違背最少自訂編排的要求。
  - **C.** SageMaker AI Endpoint 多生產變體（Production Variants）：用於部署後的線上 A/B 測試或流量分配，屬於推論期評估，而非訓練期超參數搜尋。
  - **D.** 筆記本手動啟動訓練作業 + MLflow：MLflow 擅長實驗追蹤與指標對比，但不會自動探索與排程超參數組合，仍需人工編排。

---

## 第 20 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家線上教育平台使用 AWS CodePipeline 來發布輔導助理的變更，包含 Amazon Bedrock 提示詞與一個小型編排用 AWS Lambda 函式。由於有效的基礎模型回應在每次執行間會有所差異，先前使用字面字串比對的測試常導致誤報失敗（false failures）。團隊必須新增一道自動化關卡，在部署前使用「未曾用於微調該提示詞」的測試題目，攔截回應品質的退化。

哪一種解決方案最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

An online education platform uses AWS CodePipeline to release changes to an Amazon Bedrock prompt and a small orchestration AWS Lambda function for a tutoring assistant. Valid foundation model responses vary between runs, and previous tests that used literal string comparisons caused false failures. The team must add an automated gate that catches regressions in response quality before deployment, using prompts that were not used to tune the prompt.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 新增一個 CodeBuild 測試動作，將生成的回應與儲存的精確字串比對，只要有任何輸出不同就阻擋部署。
- **B.** 新增一個 CodeBuild 測試動作，重複使用提示詞調校資料集，僅檢查平均 token 數，並在成本上升時阻擋部署。
- **C.** 新增一個部署後（post-deployment）的 CodeBuild 動作，抽樣呼叫正式環境流量，以人工檢視失敗案例，並在使用者回報後進行回滾。
- **D.** 新增一個 CodeBuild 測試動作，執行保留測試集（held-out prompt dataset），依據品質標準對回應評分，並在未達閾值時阻擋部署。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

針對生成式 AI 工作負載，回歸測試應評估回應是否達到既定的品質標準，而不是要求逐字相符。由於基礎模型輸出具變異性但仍可接受，CI/CD 關卡應執行一份穩定的評估資料集，涵蓋一般案例、邊界案例與重要業務情境。

使用保留提示詞資料集（held-out prompt dataset）至關重要，因為它能測試模型與提示詞在未曾用於調校之樣本上的泛化表現。管線可在 AWS CodePipeline 中使用 AWS CodeBuild 作為測試動作，執行評估命令、彙整評分結果，並在未達閾值時讓管線失敗以阻擋部署。詳見 CodePipeline 文件 Using AWS CodeBuild as a build or test action [https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-CodeBuild.html]。

Amazon Bedrock evaluations 同樣呼應此測試思維，可結合自動化評估、人工評估、LLM-as-a-judge 評估、報告與指標來比較模型或應用行為。關鍵權衡在於：自動化發布關卡必須在可重複性與基礎模型輸出的非確定性之間取得平衡，採用評分閾值而非字面相等檢查。更多背景可參閱 Amazon Bedrock model and resource evaluation [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html]。

**各選項官方回饋（中文）**：
- **A.** 精確字串比對對基礎模型輸出過於脆弱，因為有效回應在多次執行間可能不同。此做法容易誤擋可接受的變更，不符合以品質為導向的生成式 AI 回歸測試。
- **B.** 重複使用提示詞調校資料集會削弱測試效力，因為發布關卡沒有評估未見過的案例。此外，token 數雖有助於估算成本，但單憑 token 數無法衡量輔導回應是否維持正確或有幫助。
- **C.** 部署後檢查不符合「在部署前攔截退化」的要求；且仰賴人工檢視與使用者回報後才回滾，也喪失了自動化 CI/CD 關卡的價值。
- **D.** 此方案將生成式 AI 測試視為品質評估而非精確輸出比對。使用保留的提示詞資料集有助於在不重用調校樣本的前提下偵測品質退化。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查生成式 AI 在 AWS CodePipeline 中的自動化發布前品質關卡設計。核心要求為三點：部署前（pre-deployment）自動攔截品質退化、容許 FM 非確定性輸出（避免字面比對誤報），以及使用未參與提示詞調校的保留測試集（held-out dataset）。
- **🔍 各選項用途**：
  - **A.** CodeBuild 精確字串比對：正是題目指出會造成誤報失敗的反模式，無法應對 LLM 每次執行措辭變化的特性。
  - **B.** CodeBuild 重用調校集並只檢查 token 數：同時違反「使用未參與調校之提示詞」與「評估回應品質」兩項核心需求，token 數僅反映成本。
  - **C.** 部署後抽樣與人工回滾：屬於上線後的被動補救而非「部署前自動化關卡」，無法防止劣質版本影響正式使用者。
  - **D.（✅ 正解）** CodeBuild 執行保留提示詞集並依品質分數閾值把關：結合 CodePipeline/CodeBuild 自動化關卡、held-out 測試集與品質評分門檻，完整滿足所有需求。

---

## 第 21 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一支再生能源預測團隊在 Amazon SageMaker AI 端點上運行正式環境模型。維運團隊已經建立 Amazon CloudWatch 儀表板與警示，用於監控端點延遲、錯誤與執行個體使用率。現在內部稽核人員需要相關證據，以確認「是誰變更了端點設定」，以及「ML 資源是否長期持續符合已核准的組態政策」。

哪一種解決方案最能滿足這些稽核與合規需求？

<details>
<summary>查看英文原題</summary>

A renewable energy forecasting team runs production models on Amazon SageMaker AI endpoints. The operations team already has Amazon CloudWatch dashboards and alarms for endpoint latency, errors, and instance utilization. Internal auditors now need evidence of who changed endpoint settings and whether ML resources remain compliant with approved configuration policies over time.

Which solution will meet the auditing and compliance requirements?

</details>

### 選項
- **A.** 使用 CloudTrail 稽核 SageMaker API 活動，並使用 AWS Config 規則記錄組態變更與評估合規性。 ✅ **[正確答案]**
- **B.** 使用 CloudWatch 儀表板稽核使用者 API 活動，並使用 CloudWatch 警示評估端點組態合規性。
- **C.** 使用 CloudTrail Insights 監控端點延遲異常，並使用 Cost Explorer 報表強制執行組態政策。
- **D.** 啟用端點請求的 SageMaker data capture，並使用 Athena 查詢來識別端點組態變更。

### 正確答案與中文解析
**正確答案**：`A`

CloudWatch、CloudTrail 與 AWS Config 各自回答不同的維運問題。CloudWatch 是效能監控、日誌、儀表板與警示的正確工具，適用於端點呼叫次數、延遲、錯誤與資源使用率；CloudTrail 則回答「誰在何時呼叫了哪個 API」，涵蓋使用者、角色與 AWS 服務的操作行為。

AWS Config 與 CloudTrail 相輔相成，負責長期記錄資源的組態變更歷史，並依據合規規則評估資源是否合規。對 ML 平台而言，這項區別非常重要，因為一個端點即使在維運效能上完全健康，仍可能偏離已核准的安全或組態政策。結合 CloudTrail 與 AWS Config，能同時提供稽核人員所需的 API 活動軌跡與組態合規紀錄。

SageMaker AI 監控文件說明了如何為 SageMaker 工作負載搭配使用 CloudWatch、CloudWatch Logs、CloudTrail 與相關監控工具，詳見 SageMaker AI monitoring overview [https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-overview.html]。關於稽核日誌，請參閱 Logging Amazon SageMaker AI API calls with AWS CloudTrail [https://docs.aws.amazon.com/sagemaker/latest/dg/logging-using-cloudtrail.html]；關於組態記錄與合規追蹤，請參閱 Resource types supported by AWS Config [https://docs.aws.amazon.com/config/latest/developerguide/resource-config-reference.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項將維運監控與稽核、合規追蹤明確區分。CloudTrail 會記錄使用者、角色與 AWS 服務的 API 活動，而 AWS Config 會記錄資源組態歷史並依據合規規則評估資源。
- **B.** CloudWatch 適用於追蹤延遲或錯誤等系統行為的指標、日誌、儀表板與警示，但無法取代 CloudTrail 的 API 稽核功能，也無法取代 AWS Config 的組態合規評估。
- **C.** CloudTrail Insights 用於偵測管理活動中的異常模式，而非模型延遲或基礎設施效能。Cost Explorer 適用於成本與使用量分析，並非組態合規強制執行服務。
- **D.** 擷取端點輸入與輸出資料有助於模型品質分析、疑難排解與候選模型評估，但請求與回應的資料擷取無法提供可靠的組態變更稽核軌跡或合規狀態。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 AWS 治理與監控服務的分工：CloudWatch（效能/日誌）vs. CloudTrail（API 稽核）vs. AWS Config（組態歷史與合規評估）。情境已有 CloudWatch 效能監控，新增需求為稽核「誰改了設定」以及「資源是否持續符合組態政策」。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** AWS CloudTrail + AWS Config：CloudTrail 記錄所有 SageMaker API 呼叫者與時間以供稽核，AWS Config 追蹤組態變更並以規則持續評估合規性，精準對應兩項需求。
  - **B.** Amazon CloudWatch（儀表板與警示）：專注於系統執行指標、日誌與效能告警，無法提供完整的 API 稽核紀錄或資源組態合規評估。
  - **C.** CloudTrail Insights + Cost Explorer：CloudTrail Insights 偵測異常管理 API 呼叫而非端點延遲，Cost Explorer 負責費用分析，兩者都與組態合規評估無關。
  - **D.** SageMaker Data Capture + Amazon Athena：Data Capture 記錄的是推論請求與回應 payload，用於漂移與品質分析，無法追蹤基礎設施組態變更與合規狀態。

---

## 第 22 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家獨立電影製片廠的媒體 AI 團隊使用 Amazon Bedrock 基礎模型進行劇本摘要，並使用 Amazon SageMaker AI 端點進行場景分類。財務部門需要一種低維運負擔的方式，依製作專案追蹤每月 ML 支出、預測支出是否將超出目標，並在超支發生前通知專案負責人。團隊已經為相關 AWS 資源套用了專案標籤（project tags）。

哪一種解決方案最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

An independent film studio's media AI team uses Amazon Bedrock foundation models for script summarization and Amazon SageMaker AI endpoints for scene classification. Finance needs a low-overhead way to track monthly ML spend by production project, forecast whether spend will exceed a target, and notify project owners before overruns occur. The team has already applied project tags to the relevant AWS resources.

Which solution will best meet these requirements?

</details>

### 選項
- **A.** 針對 Amazon Bedrock 的 token 指標建立 CloudWatch 警示，並為 SageMaker AI 端點呼叫次數與延遲指標建立 CloudWatch 儀表板。
- **B.** 將專案標籤啟用為成本分配標籤（cost allocation tags），建立依標籤篩選的 AWS Budgets 成本預算，並於 Cost Explorer 報表中依標籤分組檢視。 ✅ **[正確答案]**
- **C.** 檢視 Cost Optimization Hub 對 SageMaker AI 端點的節省建議，並檢視帳號層級的 Trusted Advisor 成本最佳化檢查。
- **D.** 在 Service Quotas 中檢視 Amazon Bedrock 與 SageMaker AI 的配額使用率，並為接近上限的工作負載申請配額提升。

### 正確答案與中文解析
**正確答案**：`B`

當團隊需要依據「實際支出」或「預測支出」觸發告警時，AWS Budgets 是最合適的成本治理工具。透過使用已啟用的專案成本分配標籤（cost allocation tags）來篩選成本預算，團隊能為每個製作專案設定每月目標，並在支出超出核定門檻前通知負責人。

AWS Cost Explorer 與 Budgets 相輔相成，能協助團隊視覺化並分析成本與使用量趨勢。當資源具有一致的標籤且已啟用為成本分配標籤後，Cost Explorer 報表即可依業務職能、產品或專案將費用分組，特別適合 Bedrock token 用量與 SageMaker AI 端點費用會隨應用波動的 ML 工作負載。

維運遙測對 ML 與生成式 AI 系統仍然重要：CloudWatch 的端點呼叫數、延遲、錯誤、資源使用率與 token 相關指標能幫助工程師找出最佳化機會，但 CloudWatch 並非主要的財務報表或預算告警服務。

Service Quotas、Trusted Advisor 與 Cost Optimization Hub 解決的是相關但不同的問題：Quotas 管理服務容量上限，Trusted Advisor 提供帳號檢查建議，Cost Optimization Hub 則協助排定節省機會的優先順序。若要兼顧每月支出目標、預測告警與專案層級趨勢分析，Budgets 與 Cost Explorer 是最佳組合。詳見 AWS Budgets: creating cost and usage budgets [https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html] 與 AWS Cost Explorer [https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html]。

**各選項官方回饋（中文）**：
- **A.** CloudWatch 指標有助於掌握 token 用量、端點流量、延遲與錯誤等維運能見度，但 CloudWatch 儀表板與指標警示並非依專案標籤進行每月成本預測或預算通知的主要工具。
- **B.** 此方案利用 AWS Budgets 依據實際或預測支出發送成本治理通知；同時 Cost Explorer 可依已啟用的成本分配標籤分析並分組呈現成本與使用量趨勢，支援依製作專案進行成本分攤（chargeback）或費用呈現（showback）。
- **C.** Cost Optimization Hub 與 Trusted Advisor 有助於找出省錢機會與帳號層級的最佳化建議，但無法提供題目要求的專案層級每月支出目標、預測以及負責人超支通知。
- **D.** Service Quotas 協助團隊檢視已套用的配額值、監控配額使用率並申請提高上限，它管理的是服務容量與使用限制，並不提供依製作專案劃分的每月支出預測或預算警示。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 AWS 雲端財務管理（FinOps）工具在 ML 工作負載上的應用。核心需求為：利用既有專案標籤、以低維運負擔追蹤每月專案支出、預測是否超支並事前告警，對應的核心機制是「啟用成本分配標籤 + AWS Budgets + Cost Explorer」。
- **🔍 各選項用途**：
  - **A.** Amazon CloudWatch 指標與警示：用於監控 token 用量、呼叫數與延遲等技術維運指標，不提供依專案標籤計算的財務費用預測與預算告警。
  - **B.（✅ 正解）** Cost Allocation Tags + AWS Budgets + AWS Cost Explorer：啟用標籤後，Budgets 可針對實際與預測支出觸發事前超支通知，Cost Explorer 則能依專案分組分析每月支出，完美符合需求。
  - **C.** Cost Optimization Hub + AWS Trusted Advisor：用於探索資源右調（rightsizing）與節省建議，缺乏專案別預算目標、預測與超支通知能力。
  - **D.** AWS Service Quotas：用於檢視與申請調整服務容量上限（limits），與財務成本追蹤及預算告警無關。

---

## 第 23 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家連鎖生鮮零售商的定價分析團隊在 Amazon SageMaker AI 端點上運行一個表格式（tabular）需求預測模型。團隊已擷取預測請求與回應，且實際銷售結果會於隔天取得。團隊需要以已核准的模型版本建立基準（baseline），並在正式環境中偵測輸入資料分布與預測品質兩者的漂移（drift）。團隊正在啟動全新的監控實作，並希望避免使用處於維護模式（maintenance mode）的服務。

哪一種解決方案最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A grocery retailer's pricing analytics team runs a tabular demand-forecasting model on an Amazon SageMaker AI endpoint. The team captures prediction requests and responses, and actual sales outcomes are available the next day. The team needs to establish a baseline from the approved model version and detect production drift in both input distributions and forecast quality. The team is starting a new monitoring implementation and wants to avoid maintenance-mode services.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 建立 SageMaker Model Monitor 的資料品質與模型品質基準，並排程監控作業將擷取的端點流量與約束條件進行比較。
- **B.** 從驗證資料集建立 Amazon Bedrock 模型評估作業，在晉升每個版本前比較各基礎模型候選者的內建指標。
- **C.** 為端點延遲、呼叫錯誤與 CPU 使用率建立 CloudWatch 警示，並將持續性的基礎設施變化視為模型漂移違規。
- **D.** 使用 MLflow 與 Evidently AI 依據驗證資料與帶標籤的結果建立基準報告，並將漂移與品質指標發佈至 CloudWatch 以設定警示。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

針對全新的傳統 ML 模型監控實作，實務模式是為已核准的模型版本保留參考基準，接著隨時間將正式環境資料與延遲到達的真實標籤（delayed labels）與基準進行比較。輸入特徵用於檢查資料漂移（data drift），而預測結果搭配隔日實際銷售標籤則用於檢查模型品質（model quality，例如預測誤差變化）。

MLflow 可協助保留實驗指標、模型版本與血緣，讓漂移異常能追溯回對應的模型；Evidently AI 則能產生資料漂移與模型品質報告；Amazon CloudWatch 可接收自訂指標以建立儀表板、警示與異常偵測。這種組合將 ML 專屬的統計分析與維運告警解耦，正是這些工具設計上所支援的最佳平衡。

SageMaker Model Monitor 文件仍說明了漂移監控背後的基準、排程、比對與違規報告概念（見 SageMaker Model Monitor overview [https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html]）；然而針對新專案，現行考試指引將 SageMaker Model Monitor 視為處於維護模式，並優先推薦結合開源工具（如 MLflow、Evidently AI）與 CloudWatch 及儀表板的 AWS 公開監控架構。

**各選項官方回饋（中文）**：
- **A.** 此選項描述的是傳統 SageMaker 監控模式，能將擷取資料與基準統計及約束條件比對。然而，SageMaker Model Monitor 目前已處於維護模式，因此不符合本情境中全新監控實作的要求。
- **B.** Amazon Bedrock 模型評估是針對基礎模型與生成式 AI 應用程式使用提示詞資料集進行評估。本題的工作負載是部署在 SageMaker AI 端點上的傳統表格式模型，且需求是持續性的正式環境漂移偵測，而非僅限發布前的 FM 評估。
- **C.** CloudWatch 的基礎設施與端點指標有助於偵測延遲、錯誤、節流與資源壓力等維運問題，但無法建立模型效能基準，也無法直接將正式環境的輸入特徵與標籤結果與參考行為進行比較。
- **D.** 此選項利用參考資料集與帶標籤的結果同時建立資料漂移與模型品質基準。MLflow 可保留實驗與模型脈絡，Evidently AI 能產出漂移與品質報告，而 CloudWatch 則提供維運警示與儀表板。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查傳統表格式模型在正式環境的資料漂移（data drift）與模型品質（model quality）監控，並加入關鍵限制「避免使用處於維護模式（maintenance mode）的服務」。這明確排除了 SageMaker Model Monitor，指向以開源工具（MLflow + Evidently AI）結合 CloudWatch 的現代化監控方案。
- **🔍 各選項用途**：
  - **A.** SageMaker Model Monitor：雖原為 SageMaker 內建的資料與模型品質漂移監控工具，但在新考綱指引下已處於維護模式，直接違反題目限制條件。
  - **B.** Amazon Bedrock Model Evaluations：用於發布前評估生成式 AI / 基礎模型，不適用於傳統表格式 ML 模型的正式環境持續漂移監控。
  - **C.** Amazon CloudWatch 基礎設施指標：僅能反映延遲、錯誤與 CPU 等硬體/服務健康度，無法偵測特徵分布漂移或預測準確度退化。
  - **D.（✅ 正解）** MLflow + Evidently AI + CloudWatch：由 MLflow 記錄模型版本與基準脈絡、Evidently AI 計算資料漂移與延遲標籤的模型品質指標，再發送自訂指標至 CloudWatch 告警，避開維護模式服務並完整滿足需求。

---

## 第 24 題｜複選題（選 2 項）
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家野生動物救援非營利組織的 ML 團隊正在為獸醫建置生成式 AI 助理。語料庫包含文字診療筆記、PDF 照護指南、動物照片與簡短音訊觀察紀錄。團隊希望為原始內容提供高耐久性的物件儲存、為助理提供語意檢索能力，並將自訂索引程式碼降至最低。

ML 工程師應採取哪兩項行動以滿足這些需求？（請選兩項）

<details>
<summary>查看英文原題</summary>

A wildlife rescue nonprofit's ML team is building a generative AI assistant for veterinarians. The corpus includes text treatment notes, PDF care guides, animal photos, and short audio observations. The team wants durable object storage for the original content, semantic retrieval for the assistant, and minimal custom indexing code.

Which TWO actions should the ML engineer take to meet these requirements?

</details>

### 選項
- **A.** 將檔案儲存於 Amazon S3，並將該儲存貯體（bucket）作為 Bedrock 知識庫的資料來源。 ✅ **[正確答案]**
- **B.** 透過 Kinesis Data Streams 串流傳輸這些檔案，並建置自訂消費者（consumers）來建立檢索索引。
- **C.** 使用 Amazon Data Firehose 將串流記錄傳送至 Amazon S3，以供日後查詢。
- **D.** 將檔案儲存於 SageMaker Feature Store，並使用 Athena 查詢離線存放區（offline store）以進行檢索。
- **E.** 啟用對嵌入模型（embedding model）的存取，並使用受支援的向量資料庫（vector store）作為索引。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`A, E`

Amazon S3 常被用作 AI 與 ML 來源資料的高耐久性著陸區（landing zone），因為它以物件形式儲存資料而不需固定資料表結構（schema）。這使它非常適合存放混合文字、PDF、影像與音訊的語料庫，同時保留原始檔案以利重新處理或稽核。詳見 What is Amazon S3? [https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html]。

然而，對於必須檢索相關內容的生成式 AI 助理而言，僅有儲存空間是不夠的。檢索系統必須擷取來源物件、透過嵌入模型（embedding model）產生嵌入向量，並將向量存入向量資料庫（vector store），才能依語意相似度匹配使用者的問題。Amazon Bedrock Knowledge Bases 可將 Amazon S3 作為資料來源，並針對支援的內容自動管理大部分的檢索建置流程，詳見 Amazon S3 data source connector for Knowledge Bases for Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html] 與 Process multimodal data in Knowledge Bases for Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-multimodal.html]。

SageMaker Feature Store、Athena、Kinesis Data Streams 與 Amazon Data Firehose 在資料工程工作流程中各有用途，但解決的是不同問題：Feature Store 用於管理可重用的模型特徵，Athena 用於 SQL 查詢，Kinesis Data Streams 用於自訂即時串流處理，Data Firehose 用於受管的串流記錄傳遞；這些選項本身都無法提供本題助理所需的受管嵌入與向量檢索能力。

**各選項官方回饋（中文）**：
- **A.** Amazon S3 是極為合適的高耐久性物件儲存服務，可存放文字、文件、影像與音訊等多元來源檔案。將儲存貯體連接至 Bedrock 知識庫，可由受管服務自動擷取內容以供檢索，無須自行撰寫爬蟲與索引程式。
- **B.** Kinesis Data Streams 適用於需要自訂生產者與消費者的即時串流記錄場景。此方式會增加自訂索引開發工作，且無法針對已儲存的多模態語料庫提供題目要求的受管語意檢索層。
- **C.** Amazon Data Firehose 可將串流記錄傳送至 Amazon S3 等目的地，並可呼叫 Lambda 進行記錄轉換。此服務用於串流資料傳遞，而非為既有的多模態語料庫建立語意檢索索引，也不會產生嵌入向量或向量檢索層。
- **D.** SageMaker Feature Store 專為組織與提供 ML 特徵而設計，其離線存放區可透過 Athena 等相容 S3 的分析工具查詢。查詢離線特徵存放區不會產生語意嵌入向量，也無法為混合文件與多媒體提供受管檢索索引。
- **E.** 知識庫需要嵌入向量，才能將檢索內容與使用者的問題進行語意比對。向量資料庫負責儲存這些嵌入向量，並支援助理在檢索階段進行相似度搜尋。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題為複選題（選 2 項），考查多模態 RAG 系統的受管儲存與語意檢索建置要素。核心需求為：高耐久性物件儲存（支援文字/PDF/圖片/音訊）、語意檢索能力，以及最少自訂索引程式碼，直接對應 Amazon S3 + Bedrock Knowledge Bases（搭配 Embedding Model 與 Vector Store）。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon S3 + Bedrock Knowledge Base 資料來源：S3 提供非結構化多模態檔案的高耐久性儲存，直接連結 Bedrock 知識庫即可自動擷取與建索引，免寫自訂索引碼（正確選項之一）。
  - **B.** Amazon Kinesis Data Streams + 自訂消費者：適用於高吞吐量即時串流資料處理，但需要撰寫大量自訂索引程式，不適合靜態多模態語料庫。
  - **C.** Amazon Data Firehose：負責將即時串流記錄自動批次寫入 S3 等目的地，並不提供嵌入向量生成或語意索引功能。
  - **D.** SageMaker Feature Store + Amazon Athena：用於存放結構化 ML 特徵與執行 SQL 分析查詢，不具備多模態文件的向量嵌入與語意搜尋能力。
  - **E.（✅ 正解）** Embedding Model + Vector Store：Bedrock Knowledge Base 實現語意檢索的兩大核心元件，前者將內容轉為向量，後者負責儲存並執行相似度搜尋（正確選項之二）。

---

## 第 25 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家區域航空公司的營運自動化團隊使用 Amazon Bedrock 基礎模型（FM），在天候異常期間為登機門地勤人員生成簡短回覆。該應用程式屬於互動式應用，在暴風雨期間單一 AWS 區域（Region）的請求量可能急劇飆升。團隊已確認所選的 FM 在應用程式可使用的區域內符合受管跨區域呼叫路由（managed multi-Region invocation routing）的資格。團隊希望繼續使用 Amazon Bedrock 執行時期 API、避免管理 SageMaker AI 端點，並避免購買專屬容量承諾（dedicated capacity commitment）。

團隊應選擇哪一種部署選項？

<details>
<summary>查看英文原題</summary>

A regional airline's operations automation team uses an Amazon Bedrock foundation model (FM) to generate short responses for gate agents during weather disruptions. The application is interactive, and request volume can spike sharply in one Region during storms. The team has confirmed that the selected FM is eligible for managed multi-Region invocation routing in the Regions that the application can use. The team wants to keep using the Amazon Bedrock runtime API, avoid managing SageMaker AI endpoints, and avoid a dedicated capacity commitment. Which deployment option should the team choose?

</details>

### 選項
- **A.** 透過跨區域推論設定檔（cross-Region inference profile）呼叫所選的 Bedrock FM。 ✅ **[正確答案]**
- **B.** 依排程將即時提示詞提交至 Amazon Bedrock 批次推論（batch inference）。
- **C.** 為所選的 FM 購買專屬的 Amazon Bedrock Provisioned Throughput。
- **D.** 將所選的 FM 部署至 SageMaker AI 多模型即時端點（multi-model real-time endpoint）。

### 正確答案與中文解析
**正確答案**：`A`

對於在單一區域可能出現尖峰流量的互動式 Amazon Bedrock 應用程式而言，只要所選模型支援，使用跨區域推論設定檔（cross-Region inference profile）即是最佳選擇。應用程式透過推論設定檔呼叫 Amazon Bedrock，Bedrock 即可自動將請求路由至設定好的目標區域，而不必將所有流量受限於單一區域。詳見 Amazon Bedrock 文件 inference profiles [https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html] 與 model availability and compatibility [https://docs.aws.amazon.com/bedrock/latest/userguide/models.html]。

此方案的主要權衡在於：它能協助分散尖峰需求且免去維運模型伺服器，但仍取決於模型與區域的支援性。Provisioned Throughput 屬於另一種定價與容量模式，適合需要穩定專屬吞吐量的工作負載，但與本題「避免專屬容量承諾」的要求衝突。SageMaker AI 即時託管適合需要直接控制端點或自訂託管的情境，但會引入本題明確排除的端點維運工作。批次推論則是針對非同步、大規模提示詞處理最佳化，不適合即時登機門地勤回覆。

**各選項官方回饋（中文）**：
- **A.** 此選項可在應用程式繼續使用 Amazon Bedrock 的同時，將受支援的 Bedrock 模型呼叫流量分散至多個 AWS 區域。它適合互動式推論，且免去維運 SageMaker AI 託管基礎設施或購買專屬吞吐量的需求。
- **B.** 批次推論專為非同步處理大量提示詞而設計，通常以 Amazon S3 作為輸入與輸出位置，不適合在即時營運事件中需要立即回應的互動式應用程式。
- **C.** Provisioned Throughput 適用於需要購買專屬保障吞吐量的工作負載。本情境明確要求避免專屬容量承諾，因此此選項不符合成本與維運需求。
- **D.** SageMaker AI 多模型端點雖可在共用託管基礎設施上整合多個模型，但此選項會使工作負載離開 Amazon Bedrock 執行時期 API，並增加管理 SageMaker AI 端點的負擔。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon Bedrock 應對區域性突發流量的受管路由選項。關鍵條件包括：互動式即時回應、單區尖峰流量、保留 Bedrock Runtime API、不管理 SageMaker 端點，以及避免專屬容量承諾，精準指向 Cross-Region Inference Profile。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon Bedrock Cross-Region Inference Profile：以受管方式將即時推論請求自動路由至多個支援的 AWS 區域，吸收單區流量尖峰，無需專屬容量承諾亦無需管理端點，完全符合需求。
  - **B.** Amazon Bedrock Batch Inference：用於非同步、大規模離線處理 S3 中的提示詞批次，無法滿足地勤人員的即時互動回覆需求。
  - **C.** Amazon Bedrock Provisioned Throughput：透過預先承諾購買專屬吞吐量以保障穩定高流量效能，直接違反題目「避免專屬容量承諾」的限制。
  - **D.** SageMaker AI Multi-Model Real-Time Endpoint：用於在 SageMaker 共用執行個體上自管多個模型，違背「繼續使用 Bedrock Runtime API」與「避免管理 SageMaker 端點」兩項限制。

---

## 第 26 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一支半導體良率分析團隊在 Amazon SageMaker AI 中維護三個經過微調的基礎模型（fine-tuned foundation models）。這些模型支援不同的工廠工作流程，但團隊希望將它們託管在共用的 SageMaker AI 端點機群（endpoint fleet）上以提高資源使用率。各模型的流量模式不同，其中一個模型會出現突發流量，而另外兩個模型大多處於閒置狀態。團隊需要能針對「每個模型」分配端點資源並獨立擴展容量，而不是將所有模型一起擴展。

ML 工程師應使用哪一種部署組態？

<details>
<summary>查看英文原題</summary>

A semiconductor yield-analysis team maintains three fine-tuned foundation models in Amazon SageMaker AI. The models support different factory workflows, but the team wants to keep them on a shared SageMaker AI endpoint fleet to improve utilization. Traffic patterns differ by model, and one model receives bursts while the other two are mostly idle. The team needs to allocate endpoint resources and scale capacity per model rather than scaling all models together.

Which deployment configuration should the ML engineer use?

</details>

### 選項
- **A.** 使用推論元件（inference components）將這些模型部署至 SageMaker AI 端點，並為每個模型設定各自的擴展政策（scaling policy）。 ✅ **[正確答案]**
- **B.** 將這些模型部署至 SageMaker AI 多容器端點（multi-container endpoint），並為該端點變體設定單一擴展政策。
- **C.** 將這些模型部署至 SageMaker AI 多模型端點（multi-model endpoint），並為共用端點設定單一擴展政策。
- **D.** 將這些模型部署至各自獨立的 SageMaker AI 端點，並為每個端點針對預期尖峰負載進行過度佈建（overprovision）。

### 正確答案與中文解析
**正確答案**：`A`

SageMaker AI 推論元件（inference components）提供了一種在共用端點基礎設施上放置多個模型，同時在「模型層級」分配運算資源與擴展行為的機制。這個心智模型與傳統端點組態不同，後者通常只能針對整個端點或生產變體（production variant）統一進行容量決策。

多模型端點（multi-model endpoints）與多容器端點（multi-container endpoints）雖然都能提高整合度，但解決的是不同的託管問題：多模型端點主要用於讓大量模型共用服務基礎設施，而多容器端點則用於將多個容器或框架封裝在單一端點後方。當核心需求是在共用 SageMaker AI 託管上為每個基礎模型設定獨立的擴展政策時，這兩者都不是最佳解。

為每個模型建立獨立端點並過度佈建雖然維運簡單，但會犧牲資源使用率與成本效益。對於具有突發特性的工作負載，較佳的設計是量測使用率、有意識地分配資源，並只擴展實際承接流量的服務單位。詳見 SageMaker AI 文件 Deploy models to real-time endpoints [https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html] 與 Deploy models for inference [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項正確，因為 SageMaker AI 推論元件專為在單一端點上託管多個模型而設計，同時能為每個模型提供獨立的資源配置與擴展設定。這滿足了共用端點容量、卻不必強制所有模型作為單一單位一起擴展的需求。
- **B.** 多容器端點適用於需要在單一端點後方託管不同容器或框架的情境。然而此選項仍將整個端點變體作為共用服務單位進行擴展，無法提供本情境所需的個別模型獨立擴展行為。
- **C.** 多模型端點雖可透過共用基礎設施託管多個模型來提升使用率，但端點層級的擴展無法滿足依個別流量模式獨立擴展每個基礎模型的需求。
- **D.** 獨立端點雖能隔離工作負載，但未將模型維持在共用端點機群上；而且在工作負載包含長時間閒置的情況下，為每個端點按尖峰負載過度佈建屬於成本反模式。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon SageMaker AI 在共用端點機群上託管多個微調基礎模型並進行「模型級資源分配與獨立自動擴展」的最佳架構。關鍵痛點在於各模型流量差異極大（一個突發、兩個閒置），必須避免全體綁定擴展或獨立過度佈建，正解為 Inference Components。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** SageMaker AI Inference Components：支援在共用端點基礎設施上託管多個模型（特別適合基礎模型），並允許為每個模型獨立指定硬體資源配額與自動擴展政策，完全符合需求。
  - **B.** SageMaker AI Multi-Container Endpoint：用於在單一端點部署多個不同容器或框架（可串接推論管線或直接呼叫），但擴展粒度在端點變體層級，無法依個別模型獨立擴展。
  - **C.** SageMaker AI Multi-Model Endpoint（MME）：適合大量小型模型共用單一容器動態載入以節省成本，但僅支援端點層級擴展，不適合需獨立配置資源與獨立擴展的微調 FM。
  - **D.** 獨立端點搭配尖峰過度佈建：雖有完全隔離性，但違反共用端點機群提高使用率的要求，且對長期閒置的模型按尖峰佈建會造成嚴重成本浪費。

---

## 第 27 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家生物技術檢測實驗室使用 Amazon SageMaker AI Model Registry 來管理核准的模型套件（model packages）。模型成品（model artifacts）儲存在 Amazon S3 儲存貯體中，並使用 AWS KMS 進行加密。研究人員必須檢視套件中繼資料（metadata）並將核准的版本升級（promote），但不得擁有模型成品物件的直接讀取存取權或廣泛的 S3 權限。發布管線（release pipeline）會將核准的套件部署到 SageMaker AI 端點（endpoints）。

哪個解決方案最能設定模型成品的最小權限存取（least privilege access）？

<details>
<summary>查看英文原題</summary>

A biotechnology assay lab uses Amazon SageMaker AI Model Registry to manage approved model packages. The model artifacts are stored in an Amazon S3 bucket and are encrypted with AWS KMS. Researchers must review package metadata and promote approved versions, but they must not have direct read access to model artifact objects or broad S3 permissions. A release pipeline deploys approved packages to SageMaker AI endpoints.

Which solution best configures least privilege access to the model artifacts?

</details>

### 選項
- **A.** 授予研究人員共用的筆記本執行角色（notebook execution role），並在實驗室中重複使用該角色進行端點部署與成品讀取。
- **B.** 授予研究人員成品 S3 前置詞（prefixes）的讀取存取權，並使用 CloudTrail 在部署後稽核成品存取記錄。
- **C.** 僅授予研究人員所需的 Model Registry 權限，並使用具備限定範圍 S3 與 KMS 存取權的專屬部署角色。 ✅ **[正確答案]**
- **D.** 授予研究人員 AmazonSageMakerFullAccess 權限，並依靠模型核准狀態（model approval status）來控制 S3 成品讀取。

### 正確答案與中文解析
**正確答案**：`C`

ML 成品的最小權限原則通常意味著將控制平面（control-plane）工作流程權限與資料平面（data-plane）成品權限分離。研究人員可以被允許在 SageMaker AI Model Registry 中檢視和更新模型套件中繼資料，而無需獲得直接讀取包含 `model.tar.gz` 成品之 S3 物件的權限。部署管線（或管線使用的 SageMaker AI 執行角色）則應獲得嚴格限定範圍的權限，僅能存取所需的 S3 前置詞與相關的 KMS 金鑰。

像 `AmazonSageMakerFullAccess` 這類廣泛的政策在實驗階段很方便，但在生產環境發布權限中，當較小的政策即可表達所需操作時，這屬於反模式（anti-pattern）。模型核准狀態有助於治理升級流程，但實際授權存取成品的是 IAM、S3 儲存貯體政策與 KMS 金鑰政策。如需更多資訊，請參閱 SageMaker AI roles [https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html] 與 Restrict access to model artifacts in Amazon S3 [https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-restrict-s3-access.html]。

**各選項官方回饋（中文）**：
- **A.** 在筆記本與部署之間重複使用共用角色，會使套用最小權限原則以及將存取歸屬到正確工作負載變得困難。筆記本使用者會繼承原本應僅保留給部署路徑的成品讀取權限。
- **B.** 直接授予模型成品的 S3 讀取權限違反了「研究人員不得直接讀取物件」的要求。CloudTrail 稽核雖能提供可見度，但無法強制執行所需的存取隔離。
- **C.** 此方法將人員對 Model Registry 中繼資料的存取，與部署時期對模型成品的存取分離。部署角色可以僅限於 SageMaker AI 建立端點所需的特定 S3 前置詞與 KMS 金鑰權限。
- **D.** 對於僅需要 Model Registry 工作流程存取權的研究人員而言，廣泛的受管政策並非最小權限設定。模型核准狀態僅屬於生命週期中繼資料，無法取代 S3 或 KMS 的授權控制。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為 SageMaker AI Model Registry 與 S3/KMS 模型成品的最小權限（Least Privilege）權限隔離設計。關鍵需求是讓研究人員能審核與核准模型套件中繼資料，但嚴禁其直接讀取加密的模型檔案，並由發布管線負責部署。正確作法是將「控制平面（Model Registry 操作）」與「資料平面（S3 成品與 KMS 解密）」的 IAM 角色與權限徹底分離。
- **🔍 各選項用途**：
  - **A.** 共用筆記本執行角色雖簡化設定，但會讓研究人員繼承部署與讀取 S3 模型成品的權限，違反最小權限與職責分離要求。
  - **B.** CloudTrail 用於事後稽核與追蹤 API 活動，屬於偵測性控制而非預防性存取隔離；直接給予 S3 讀取權已違反題目限制。
  - **C.（✅ 正解）** 分離研究人員的 Model Registry 權限與專屬部署角色的限定 S3/KMS 權限，能精準滿足最小權限並確保僅部署流程可存取模型成品，最符合需求。
  - **D.** AmazonSageMakerFullAccess 權限過大且不符合最小權限，而 Model Registry 的核准狀態僅為生命週期標籤，不具備 S3/KMS 的實際授權控制能力。

---

## 第 28 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一個電競賽事平台的內容自動化團隊使用 Amazon Bedrock 來生成賽後摘要。經過兩個月的 CloudWatch 與 token 數量資料觀察後，團隊發現在每日賽事期間具有持續穩定的高請求量、極少的閒置時間，以及可預測的輸入與輸出 token 使用量。團隊必須降低單位推論成本，同時保留所選的基礎模型（foundation model, FM）與現有的應用程式整合。

哪種購買方案將能滿足這些需求？

<details>
<summary>查看英文原題</summary>

An esports tournament platform's content automation team uses Amazon Bedrock to generate post-match summaries. After two months of CloudWatch and token-count data, the team sees consistently high request volume during daily events, minimal idle time, and predictable input and output token usage. The team must reduce the unit cost of inference while keeping the selected foundation model and the existing application integration.

Which purchasing approach will meet these requirements?

</details>

### 選項
- **A.** 為該 FM 購買 Amazon Bedrock Provisioned Throughput，並根據實測的 token 需求規劃模型單位（model units）大小。 ✅ **[正確答案]**
- **B.** 繼續使用該 FM 的 Amazon Bedrock 隨需（on-demand）調用，並在每場賽事後檢視 Cost Explorer 報表。
- **C.** 將工作負載遷移至 SageMaker AI 非同步端點（asynchronous endpoints），並使用 SageMaker Savings Plan 涵蓋託管費用。
- **D.** 將所有請求路由至較小的 FM，並維持生成賽事摘要的隨需計費模式。

### 正確答案與中文解析
**正確答案**：`A`

對於生產環境的生成式 AI 工作負載，購買決策應依據實測的使用率而非推測。當調用需求持續且可預測時，Amazon Bedrock Provisioned Throughput 是更合適的選擇，因為團隊可以為所選模型購買固定吞吐量，並依據觀察到的 token 使用量來規劃容量大小。

隨需推論（on-demand inference）對於實驗階段、突發流量或有長時間閒置的工作負載仍是良好的預設選項，但無法利用穩定的使用模式來降低單位成本。遷移至 SageMaker AI 託管會改變營運模式，且在應用程式已使用 Amazon Bedrock 的情況下並無必要。模型路由與較小的 FM 是有效的成本最佳化技術，但它們屬於模型選擇變更而非購買選項變更，且與「保留相同 FM」的要求衝突。如需更多資訊，請參閱 Amazon Bedrock Provisioned Throughput [https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html]。

**各選項官方回饋（中文）**：
- **A.** Provisioned Throughput 專為需要可預測模型調用容量的工作負載而設計。由於團隊已量測出穩定的流量與可預測的 token 使用量，依據觀察到的需求規劃模型單位大小可讓購買量與實際使用率相符。
- **B.** 當流量變動大或不確定時，隨需調用因無需承諾容量而非常實用。檢視 Cost Explorer 報表有助於成本可見度，但不會改變購買選項或保留可預測的容量。
- **C.** SageMaker AI 非同步端點適用於託管在 SageMaker AI 上的模型，無法保留現有的 Amazon Bedrock 調用路徑。SageMaker Savings Plan 可最佳化 SageMaker 使用成本，但無法購買 Amazon Bedrock 的模型調用容量。
- **D.** 當較小的模型仍能滿足品質要求時，切換模型確實能降低成本。但題目要求保留所選的基礎模型，因此將所有流量切換至另一個 FM 不符合既定限制。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為 Amazon Bedrock 的計費與成本最佳化方案選擇（On-Demand vs. Provisioned Throughput）。情境關鍵在於流量持續高檔、閒置時間極少且 token 用量可預測，並限制必須保留原基礎模型與現有應用程式架構。因此最適合透過購買 Provisioned Throughput 並依實測需求配置 model units 來降低單位推論成本。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon Bedrock Provisioned Throughput 用於預留固定模型吞吐量，最適合高流量、低閒置且用量可預測的工作負載，能有效降低單位成本並保留原模型與整合，符合本題需求。
  - **B.** On-Demand 計費適合變動或低量工作負載，Cost Explorer 僅用於成本檢視與分析，兩者都無法在穩定高流量下降低單位推論費率。
  - **C.** SageMaker AI 非同步端點與 SageMaker Savings Plan 用於託管在 SageMaker 上的模型，無法涵蓋 Bedrock 費用，且會破壞保留現有 Bedrock 整合的要求。
  - **D.** 改用較小模型屬於模型選擇層面的成本最佳化，雖然可能省錢，但直接違反題目必須保留所選基礎模型的限制。

---

## 第 29 題｜複選題（選 2 項）
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一個公共圖書館的數位典藏團隊正在為歸檔的明信片準備檢索功能。每筆記錄都有簡短的目錄描述以及儲存在 Amazon S3 中的掃描影像。使用者必須能夠透過文字片語或上傳參考影像進行搜尋，且系統必須針對同一個語意索引（semantic index）比對這兩種類型的查詢。

ML 工程師應採取哪些行動來為此檢索功能準備資料？（選擇兩項）

<details>
<summary>查看英文原題</summary>

A public library's digital collections team is preparing a retrieval feature for archived postcards. Each record has a short catalog description and a scanned image in Amazon S3. Users must be able to search by a text phrase or by uploading a reference image, and the system must compare both types of queries against the same semantic index.

Which actions should the ML engineer take to prepare the data for this retrieval feature? (Select TWO)

</details>

### 選項
- **A.** 將影像位元組（image bytes）編碼為 base64，並連同可選文字一起傳送至嵌入（embedding）請求中。 ✅ **[正確答案]**
- **B.** 將原始影像檔案儲存為向量欄位，並透過餘弦距離（cosine distance）進行比對。
- **C.** 使用文字分詞器（text tokenizer）將每個影像檔案名稱進行分詞，並將 token ID 作為嵌入向量使用。
- **D.** 在建立向量索引之前，使用文字生成模型為每張影像產生摘要。
- **E.** 選擇一個能為文字與影像產生相容向量的多模態嵌入模型（multimodal embedding model）。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`A, E`

在多模態檢索中，一個實用的心智模型是：嵌入模型會將輸入轉換為數值向量，而相似的語意或視覺概念在向量空間中會彼此接近。如果應用程式必須支援針對同一典藏庫進行文字查詢與影像查詢，資料準備步驟就應該使用專為將文字與影像嵌入到相容表示空間而設計的模型。

Amazon Bedrock 的多模態嵌入請求通常需要先將影像位元組進行編碼（例如 base64），再放入模型請求主體（request body）中。產生的向量接著可儲存在向量資料庫（vector store）中並透過最近鄰相似度（nearest-neighbor similarity）進行搜尋，而標題、日期、館藏或存取控制等中繼資料則可保留為獨立的中繼資料欄位，而不被當作主要內容嵌入。

文字生成、檔案名稱與原始影像都無法取代嵌入向量。圖說或摘要雖有助於豐富中繼資料，但屬於會遺失資訊的中間表示法。Token ID 是模型輸入符號而非語意向量，而原始影像位元組在未經嵌入模型轉換前，無法直接使用向量距離函數進行比對。

如需更多詳細資訊，請參閱 Amazon Bedrock 的 Amazon Titan Multimodal Embeddings G1 文件 [https://docs.aws.amazon.com/bedrock/latest/userguide/titan-multiemb-models.html] 以及 Amazon Bedrock Knowledge Bases 如何使用向量嵌入進行語意檢索 [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html]。

**各選項官方回饋（中文）**：
- **A.** 對於多模態嵌入（multimodal embedding）請求，影像內容必須轉換為模型請求可承載的表示格式。請求可以包含影像輸入、文字輸入或兩者兼具，讓模型回傳數值向量。
- **B.** 原始影像檔案是二進位物件，而非嵌入向量。相似度搜尋需要先由嵌入模型生成數值向量，距離計算才具有意義。
- **C.** Token ID 用於識別離散的文字 token，而非影像內容的語意嵌入向量。檔案名稱也很少包含足夠的視覺資訊來代表掃描的明信片本身。
- **D.** 生成的摘要可作為有用的中繼資料，但它並非影像的直接數值表示。此方法可能會遺失影像查詢在進行語意相似度搜尋時所需的視覺細節。
- **E.** 多模態嵌入模型能將不同的媒體類型映射到共用的向量空間中。這讓文字查詢與影像查詢都能透過相似度比對同一個索引中的記錄。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為多模態語意檢索（Multimodal Semantic Retrieval）的資料準備與向量化流程。關鍵需求是讓使用者同時支援「以文搜圖」與「以圖搜圖」，並共用同一個語意向量索引。因此必須選用能將文字與影像映射到同一向量空間的多模態嵌入模型，並依 API 規範將影像位元組編碼為 base64 送入請求。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 將影像位元組編碼為 base64 並與可選文字一同送入嵌入 API，是 Amazon Bedrock 多模態嵌入模型的標準輸入格式，符合本題需求。
  - **B.** 原始影像為二進位資料而非語意向量，無法直接當作向量欄位計算餘弦距離，不適用於語意搜尋。
  - **C.** Tokenizer 產生的 token ID 僅代表離散字詞索引，不具語意向量意義，且檔名缺乏明信片的視覺細節，無法滿足需求。
  - **D.** 用文字模型生成影像摘要雖可輔助中繼資料，但會遺失大量視覺特徵，無法精準支援以圖搜圖的語意相似度比對。
  - **E.（✅ 正解）** 多模態嵌入模型（如 Titan Multimodal Embeddings）能將文字與影像轉換為相容的共用向量空間，是實現跨模態檢索的核心，符合本題需求。

---

## 第 30 題｜複選題（選 2 項）
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一個包裹物流分析團隊在 Amazon SageMaker AI 中訓練路線延遲模型。訓練資料是儲存在 Amazon S3 中的大量 CSV 檔案。該團隊使用預設的 S3 輸入行為。多次執行在訓練開始前的啟動階段就因「裝置上沒有剩餘空間（no space left on device）」而失敗，而成功執行的作業在讀取第一個批次之前也花費了很長的時間來暫存（staging）資料。團隊希望將來源資料保留在 Amazon S3 中，並透過設定變更而非重寫訓練程式碼來解決問題。

團隊應採取哪些行動？（選擇兩項）

<details>
<summary>查看英文原題</summary>

A parcel logistics analytics team trains a route-delay model in Amazon SageMaker AI. The training data is a large set of CSV files in Amazon S3. The team uses the default S3 input behavior. Several runs fail during startup with no space left on device before training begins, and successful runs spend a long time staging data before reading the first batch. The team wants to keep the source data in Amazon S3 and make configuration changes rather than rewrite the training code.

Which actions should the team take? (Select TWO.)

</details>

### 選項
- **A.** 在每次訓練執行之前，針對 S3 前置詞執行 AWS Glue crawler。
- **B.** 在啟動訓練前，為該 S3 前置詞啟用 EMRFS Consistent View。
- **C.** 將 S3 訓練輸入通道從 File 模式（File mode）變更為 Fast File 模式（Fast File mode）。 ✅ **[正確答案]**
- **D.** 透過 Amazon Data Firehose 將資料集傳送至新的 S3 交付串流（delivery stream）。
- **E.** 提高分配給 SageMaker AI 訓練作業的本機磁碟容量。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`C, E`

對於從 Amazon S3 讀取資料的 SageMaker AI 訓練作業，所選的輸入模式決定了作業是否必須在訓練腳本讀取資料前先將資料集暫存至本機。在預設的 File 模式下，訓練資料會從 S3 複製到訓練容器的本機儲存空間，這種方式雖然簡單，但在分配的磁碟過小時會失敗，且對大型資料集而言會延遲訓練啟動時間。增加訓練作業的本機磁碟容量可直接解決回報的空間不足狀況。

針對啟動瓶頸，Fast File 模式是更好的設定變更，因為訓練無需等待整個 S3 資料集下載完成即可開始。這項權衡能讓資料集保留在 S3 中、避免大規模架構變更，同時仍以通常相容於檔案式（file-based）訓練工作負載的方式呈現資料（無需大幅改寫程式碼）。如需更多詳細資訊，請參閱 SageMaker AI 關於選擇訓練資料輸入模式與儲存來源的指南 [https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data-best-practices.html] 以及訓練作業儲存行為文件 [https://docs.aws.amazon.com/sagemaker/latest/dg/model-train-storage-tips-considerations.html]。

其他行動針對的是資料平台的不同部分。EMRFS Consistent View 適用於 Amazon EMR，AWS Glue crawlers 用於更新查詢與 ETL 工具的中繼資料，而 Amazon Data Firehose 用於近即時資料交付串流。這些變更皆無法增加 SageMaker AI 訓練作業使用的本機容量，也無法改變 SageMaker AI 從 S3 讀取訓練輸入的方式。

**各選項官方回饋（中文）**：
- **A.** AWS Glue crawler 可以探索結構描述（schemas）並更新 Amazon S3 資料的 AWS Glue Data Catalog。更新資料表中繼資料並無法解決本機磁碟容量不足的問題，也無法縮短因輸入暫存導致的 SageMaker AI 訓練啟動時間。
- **B.** EMRFS Consistent View 是 Amazon EMR 的功能，用於追蹤 EMRFS 所使用 S3 物件的一致性。它不會改變 SageMaker AI 暫存輸入資料的方式，也不會增加 SageMaker AI 訓練作業可用的儲存空間。
- **C.** 此行動解決了必須等待完整本機下載才能開始訓練所導致的漫長啟動時間。Fast File 模式允許訓練在不先下載整個資料集的情況下立即啟動，同時仍以 Amazon S3 作為資料來源。
- **D.** Amazon Data Firehose 專為將串流資料交付至 Amazon S3、Amazon Redshift 與 Amazon OpenSearch Service 等目的地而設計。透過 Firehose 重新交付現有的靜態訓練資料集，既不會改變 SageMaker AI 輸入模式，也無法解決本機暫存容量問題。
- **E.** 此行動解決了訓練作業在本機暫存輸入資料時發生的容量不足故障。在預設的 S3 輸入行為下，SageMaker AI 會將訓練資料從 Amazon S3 複製到訓練容器的本機檔案系統，因此分配的儲存空間必須足以容納該資料及其他作業成品。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為 SageMaker AI 訓練作業的 S3 輸入模式（File Mode vs. Fast File Mode）與本機磁碟容量（VolumeSizeInGB）配置。情境面臨兩個痛點：啟動前磁碟空間不足失敗、以及下載大型資料集導致啟動過慢，且限制資料留在 S3 並不重寫訓練程式碼。因此應調高訓練作業的本機磁碟容量，並將輸入通道切換為無需改寫檔案讀取程式碼的 Fast File 模式。
- **🔍 各選項用途**：
  - **A.** AWS Glue crawler 用於探索資料結構描述並更新 Glue Data Catalog，與 SageMaker 訓練容器的磁碟空間及資料載入速度無關。
  - **B.** EMRFS Consistent View 是 Amazon EMR 用來確保 S3 物件一致性的舊功能，對 SageMaker AI 訓練作業的儲存與輸入模式毫無作用。
  - **C.（✅ 正解）** Fast File 模式可直接從 S3 串流資料並模擬 POSIX 檔案系統，讓訓練立即啟動且不需重寫讀取程式碼，直接解決啟動延遲與全量下載問題，符合本題需求。
  - **D.** Amazon Data Firehose 用於即時串流資料擷取與交付，對靜態 S3 CSV 訓練資料的 SageMaker 載入效率與磁碟不足問題沒有幫助。
  - **E.（✅ 正解）** 提高 SageMaker 訓練作業的 EBS 本機磁碟容量，能直接解決資料暫存與中間產物導致的 no space left on device 錯誤，符合本題需求。

---

## 第 31 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一個房貸服務自動化團隊在 Amazon Bedrock AgentCore 上執行多代理人（multi-agent）工作流程。其中一個工作代理人（worker）有時在交接（handoff）後永遠不會交回控制權。部分串流回應會在回答中途停止，且數個 Gateway 工具呼叫會因外部 API 逾時而間歇性失敗。該團隊需要一個生產環境方案，能協助偵測這些問題並自動復原，同時不會重複執行已成功的外部動作。

哪個解決方案將能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A mortgage servicing automation team runs a multi-agent workflow on Amazon Bedrock AgentCore. One worker sometimes never returns control after a handoff. Some streamed responses stop mid-answer, and several Gateway tool calls fail intermittently because an external API times out. The team needs a production approach that helps detect these issues and recover automatically without duplicating successful external actions.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 僅在 CloudWatch 中記錄最終回應、停用串流、提高回應 token 上限，並立即重試失敗的工具呼叫直到請求成功。
- **B.** 每晚執行離線的 Bedrock Model Evaluations、提高提示詞品質門檻、縮短檢索的上下文，並將所有不確定的代理人案例送交人工審查。
- **C.** 將編排移至排程批次作業、將使用者提示詞儲存在 Amazon S3、輪詢（poll）代理人完成狀態，並在未儲存狀態的情況下重播逾時的工作流程。
- **D.** 追蹤（trace）代理人步驟、對交接建立檢查點（checkpoint）、檢查停止原因（stop reasons）、緩衝串流區塊（buffer stream chunks），並使用結構化錯誤與退避機制（backoff）重試具冪等性的工具呼叫。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

代理人應用程式需要執行階段的可觀測性（runtime observability）加上復原邏輯，因為許多故障並非單純的模型品質問題。多代理人交接可能會卡住、串流可能在應用程式收到完整答案前就中斷，或者工具呼叫可能在外部系統已完成部分工作後才失敗。

實務上的模式是追蹤每個代理人步驟、將指標與日誌發送至 CloudWatch、針對錯誤率或執行停滯設定警示（alarm），並保留足夠的狀態以安全恢復。對於串流，應用程式應檢查停止原因（stop reason）、緩衝事件，並在可能時從已知點重試。對於工具，結構化錯誤能為模型或控制器提供有用資訊，而指數退避（exponential backoff）與冪等操作（idempotent operations）則有助於防止重複的副作用。

離線評估與人工審查仍有價值，但它們解決的是不同問題。評估用於衡量提示詞、模型與應用程式在測試資料集上的表現是否可接受，無法取代針對即時協調故障的生產環境追蹤、警示、重試、檢查點與安全工具執行。

Amazon Bedrock AgentCore 的可觀測性與 CloudWatch 整合，可用於追蹤、除錯與監控代理人效能。如需更多資訊，請參閱 Overview of Amazon Bedrock AgentCore Observability [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html] 與 View Amazon Bedrock AgentCore observability data in CloudWatch [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-view.html]。關於排查代理人編排與工具故障，亦可參閱 Amazon Bedrock Agents trace events [https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html]。

**各選項官方回饋（中文）**：
- **A.** 僅記錄最終回應無法顯示是哪個代理人步驟、交接或工具調用導致了問題。停用串流雖可避開其中一個症狀，但無法診斷截斷問題，而未具備冪等性（idempotency）的立即重試可能會重複執行已成功的外部動作。
- **B.** 模型評估有助於衡量品質、安全性與迴歸行為，但無法針對卡住的交接或失敗的工具呼叫提供執行階段復原。人工審查適用於高風險或不確定的決策，但將廣泛的營運故障導向人工並無法實現代理人協調管理的自動化。
- **C.** 批次編排與輪詢無法提供多代理人協調或串流截斷的步驟級可見度。在未儲存狀態下重播逾時工作流程可能會重複執行工具呼叫，並遺失從失敗交接點恢復所需的上下文。
- **D.** 此選項在問題發生的節點直接解決各種故障模式。追蹤與檢查點有助於偵測卡住的交接，檢查停止原因與區塊緩衝有助於識別並從截斷的串流中復原，而具備結構化錯誤的冪等性工具重試則可降低重複外部副作用的風險。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為 Amazon Bedrock AgentCore 多代理人系統的執行階段可觀測性（Observability）與容錯復原設計。情境包含三大生產故障：交接卡死、串流中斷截斷、以及外部工具 API 逾時，且要求自動復原並避免重複觸發外部副作用。正確解法必須結合步驟追蹤、交接檢查點、串流 stop reason 檢查與緩衝，以及具冪等性與退避機制的工具重試。
- **🔍 各選項用途**：
  - **A.** 僅記最終結果與盲目立即重試無法定位多代理人內部步驟故障，且缺乏冪等性保護會導致外部 API 動作被重複執行，不符合要求。
  - **B.** Bedrock Model Evaluations 用於離線品質評測，人工審查用於高風險決策，兩者皆無法在執行階段自動偵測與復原系統協調及逾時故障。
  - **C.** 改為批次輪詢且無狀態重播會喪失步驟級追蹤與中斷點狀態，重播時更會重複呼叫已成功的外部工具，違反限制。
  - **D.（✅ 正解）** 透過步驟追蹤、檢查點、stop reason 檢查、串流緩衝與冪等退避重試，精準對應所有故障模式並防止重複副作用，完全符合生產需求。

---

## 第 32 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家進修教育機構的 AI 團隊正在更新用於 Amazon Bedrock 基礎模型的提示詞範本（prompt template），該模型負責草擬學生論文的回饋意見。團隊擁有一組具代表性的提示詞評估資料集。自動化分數對迴歸測試很有用，但在提示詞版本升級發布前，講師必須判斷回應在教學上是否具有幫助性、準確、完整且安全。團隊希望採用整合式的 AWS 方法，以避免自行建置客製化的標註應用程式。

哪個解決方案將能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A continuing education provider's AI team is updating a prompt template for an Amazon Bedrock foundation model that drafts feedback on student essays. The team has an evaluation dataset of representative prompts. Automated scores are useful for regression testing, but instructors must judge whether responses are pedagogically helpful, accurate, complete, and safe before the prompt version can be promoted. The team wants an integrated AWS approach that avoids building a custom annotation application.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 為每個請求設定具備內容篩選器、拒絕主題（denied topics）與敏感資訊篩選器的 Amazon Bedrock Guardrails。
- **B.** 使用 BERTScore、F1、毒性（toxicity）指標與相同的提示詞資料集，執行 Amazon Bedrock 自動模型評估作業。
- **C.** 使用講師工作團隊（work team）、提示詞資料集與任務專屬的評分標準，執行 Amazon Bedrock 人工模型評估作業（human model evaluation job）。 ✅ **[正確答案]**
- **D.** 新增一個 CI/CD 品質閘門（quality gate），在升級發布前針對評估資料集的每一項，將生成的回應與完全一致的預期字串進行比對。

### 正確答案與中文解析
**正確答案**：`C`

針對主觀的文字生成評估，人工評估是正確的選擇，因為人類能判斷單靠詞彙、嵌入向量或安全性指標難以捕捉的品質。Amazon Bedrock 模型評估可搭配人工工作團隊，依據提示詞資料集評估模型或提示詞行為，從而提供整合式工作流程，無需自行開發客製化標註應用程式。請參閱 Amazon Bedrock evaluations overview [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html] 與 Create a human-based model evaluation job [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-jobs-management-create-human.html]。

自動化方法（例如 BERTScore、F1、毒性檢查或 LLM-as-a-judge）適合用於可重複的迴歸測試與早期比較，但當領域專家必須判斷正確性、相關性、安全性與任務專屬品質時，自動化方法並非完整的替代方案。Guardrails 的用途不同：它們用於在執行階段強制執行提示詞與回應的安全及政策控制。在 CI/CD 中，實用的生成式 AI 品質閘門應依據門檻評估分數，因為要求完全相符的輸出字串過於脆弱，且會錯誤懲罰有效的不同表述。

**各選項官方回饋（中文）**：
- **A.** 此選項不正確，因為護欄（guardrails）是在應用程式使用期間強制執行階段政策。護欄雖然是重要的安全防護措施，但並不會建立用於在升級發布前評分候選提示詞或模型行為的人工評估工作流程。
- **B.** 此選項不正確，因為自動化指標無法完全取代講師對主觀教學品質標準的判斷。BERTScore、F1 與毒性等指標適合用於可重複的比較，但無法提供關於回饋在教學上是否恰當的人工評估。
- **C.** 此選項正確，因為當需要主觀審查時，Amazon Bedrock 模型評估支援人工評估。講師可以使用團隊的評估資料集，針對幫助性、正確性、完整性與安全性等標準進行評分，而非僅依賴自動化分數。
- **D.** 此選項不正確，因為生成式 AI 的輸出往往會有所變化，同時仍然正確且有用。品質閘門應將評估分數與接受門檻進行比較，而非要求每個生成的回應都必須完全符合特定文字。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為 Amazon Bedrock Model Evaluation 的人工評估（Human-based Evaluation）工作流程。情境需要領域專家（講師）在版本發布前，針對教學幫助性、完整性等主觀標準進行審查，並要求使用 AWS 原生整合方案以避免自建標註工具。因此應使用 Bedrock 的人工模型評估作業並指派講師工作團隊。
- **🔍 各選項用途**：
  - **A.** Amazon Bedrock Guardrails 用於執行階段（runtime）即時過濾不當內容與敏感資訊，並非用於發布前的主觀教學品質人工審查。
  - **B.** Amazon Bedrock 自動模型評估（BERTScore、F1 等）適合客觀指標與迴歸測試，但無法取代講師對教學適切性的主觀判斷。
  - **C.（✅ 正解）** Amazon Bedrock 人工模型評估作業原生整合人工工作團隊與自訂評分標準，免去自建標註介面，完美滿足講師發布前審查需求。
  - **D.** CI/CD 完全字串比對不適合具多樣性的生成式 AI 輸出，容易誤判高品質但措辭不同的回饋，且缺乏人工主觀評鑑。

---

## 第 33 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家居家醫療照護供應商的排程自動化團隊正在建置一個 Amazon Bedrock AgentCore 代理人。該代理人會呼叫工具來查詢臨床人員的可用時間並建立病患訪視行程。護理師經常在排程進行到一半時中斷，並於稍後從另一台裝置返回。代理人必須能為同一位護理師恢復原本的對話與工作流程，同時不將舊對話加入應用程式提示詞中，也不將其索引為政策文件。

哪個解決方案將能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A home healthcare provider's scheduling automation team is building an Amazon Bedrock AgentCore agent. The agent calls tools to check clinician availability and create patient visits. Nurses often stop partway through scheduling and return later from another device. The agent must resume the same conversation and workflow for the same nurse without adding old chats to the application prompt or indexing them as policy documents.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 將目前的病患訪視請求儲存在 Amazon Bedrock Knowledge Base 中，並使用語意搜尋來復原每位護理師先前的對話。
- **B.** 在提示詞變數（prompt variables）中傳遞完整的互動歷史記錄，並僅將累積的狀態保留在用戶端瀏覽器中。
- **C.** 將排程工作流程狀態儲存在持久化的個別護理師狀態儲存庫（durable per-nurse state store）中，並在護理師返回時擷取已儲存的狀態。 ✅ **[正確答案]**
- **D.** 將所有先前的護理師訊息加入 Amazon Bedrock 提示詞版本（prompt version），並在每次換班後部署新的提示詞。

### 正確答案與中文解析
**正確答案**：`C`

代理人工作流程通常需要兩種不同類型的上下文：應用程式設定（例如提示詞範本與工具結構描述）以及執行階段狀態（例如目前對話、已收集的工具參數與部分完成的工作流程步驟）。排程代理人需要的是針對特定護理師的持久化狀態，而非新版本的應用程式提示詞，也不是文件檢索索引。

以護理師為鍵值（key）的伺服器端狀態儲存庫可以保存目前的排程工作流程以及足夠的對話上下文，以便稍後恢復任務。當護理師返回時，應用程式可擷取已儲存的狀態，並僅將相關上下文提供給代理人及其工具。

Knowledge Bases 在 RAG 中極具價值，代理人藉此檢索外部事實或政策內容以增強模型回應。Prompt Management 則有助於對具備變數與變體的可重複使用提示詞進行版本控制。這兩種產物都不應被當作個別使用者動態工作流程狀態的主要儲存庫，因為它們代表的是知識或設定，而非代理人的即時進度。

如需更多資訊，請參閱 Amazon Bedrock session management [https://docs.aws.amazon.com/bedrock/latest/userguide/sessions.html] 與 Amazon Bedrock AgentCore Runtime sessions [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-sessions.html]。

**各選項官方回饋（中文）**：
- **A.** Knowledge Bases 適用於針對文件與參考資料等外部內容進行檢索增強生成（RAG）。將 Knowledge Base 作為使用者專屬工作流程進度的主要儲存庫並不適合，因為語意檢索並非狀態檢查點（state checkpointing）機制。
- **B.** 提示詞變數可在調用時將結構化值插入提示詞中，但本身不提供持久化的狀態管理。將唯一副本保留在用戶端瀏覽器中將無法滿足從另一台裝置恢復的需求，且可能遺失工作流程進度。
- **C.** 持久化的伺服器端狀態儲存庫可以獨立於護理師使用的裝置來保存工作流程進度。為同一位護理師擷取已儲存的狀態，讓代理人能夠恢復工作流程，而無需將舊對話視為提示詞設定或 Knowledge Base 內容。
- **D.** 提示詞版本適用於管理可重複使用的提示詞範本與受控的提示詞變更。將使用者對話歷史記錄更新至已部署的提示詞中，會混淆應用程式設定與執行階段狀態，且無法針對個別使用者的工作流程連續性進行擴展。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為 AI 代理人系統中「執行階段工作階段狀態（Session/Workflow State）」與「應用程式設定（Prompt）」或「外部知識庫（RAG）」的區隔。關鍵需求是讓護理師能跨裝置中斷並接續排程對話，且不得汙染提示詞或政策知識庫。正確作法是在伺服器端建立以使用者為鍵值的持久化狀態儲存庫，於返回時載入狀態。
- **🔍 各選項用途**：
  - **A.** Amazon Bedrock Knowledge Base 用於文件與政策的語意檢索（RAG），非精確的狀態檢查點機制，且題目明確要求不可將舊對話索引為政策文件。
  - **B.** 僅在用戶端瀏覽器儲存狀態無法支援跨裝置接續工作流程，一旦更換裝置或關閉瀏覽器即會遺失進度。
  - **C.（✅ 正解）** 伺服器端持久化個別使用者狀態儲存庫（或 AgentCore Session 管理）能獨立於裝置保存與恢復進度，且不混雜於提示詞或知識庫，完全符合需求。
  - **D.** Amazon Bedrock Prompt Management 用於版本控管可重用的提示詞範本，將即時使用者對話塞入提示詞版本會混淆設定與狀態，且違反題目限制。

---

## 第 34 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家線上法律文件服務公司正在準備一個 JSONL 資料集，以微調（fine-tune）Amazon Bedrock 基礎模型。該資料集是由歷史客戶問題與律師核准的回應所組成。ML 工程師必須降低客製化作業失敗的風險，並防止模型學習到不安全、敏感、重複或相互矛盾的範例。

在微調之前，哪個解決方案最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

An online legal document service is preparing a JSONL dataset to fine-tune an Amazon Bedrock foundation model. The dataset was assembled from historical customer questions and attorney-approved responses. The ML engineer must reduce the risk of customization job failures and prevent the model from learning unsafe, sensitive, duplicated, or contradictory examples.

Which solution will best meet these requirements before fine-tuning?

</details>

### 選項
- **A.** 產生 SageMaker Data Wrangler 的資料品質與洞察報告（Data Quality and Insights report），檢視遺漏值與離群值，並在匯出未變更的 JSONL 資料集後進行微調。
- **B.** 使用 AWS Glue 將訓練資料轉換為 Parquet 格式，在 Amazon Athena 中查詢範例資料列，並在資料表回傳預期記錄數後進行微調。
- **C.** 執行前處理工作流程，驗證 JSONL 結構描述（schema）、檢查提示詞與回應的一致性、移除格式錯誤或重複的記錄，並篩選不安全或敏感的內容。 ✅ **[正確答案]**
- **D.** 將 Amazon Bedrock Guardrail 附加至生產環境應用程式、記錄被拒絕的提示詞與回應，並在資料集上傳驗證成功後開始微調。

### 正確答案與中文解析
**正確答案**：`C`

對於微調而言，訓練資料完整性不僅僅代表檔案能夠成功上傳。資料集必須在結構上有效（例如具備預期提示詞與完成欄位的有效 JSONL），且在語意上值得信賴，意即每個提示詞都配對到預期的高品質回應。格式錯誤的記錄、遺漏欄位、重複項、矛盾配對、不安全內容與敏感資訊都可能導致客製化作業失敗，或讓模型學到不良行為。

Amazon Bedrock Guardrails 有助於在執行階段強制執行安全政策，而獨立的 Guardrail API（ApplyGuardrail）也可用於篩選工作流程中。然而，僅將護欄附加到已部署的應用程式並不會清理微調資料集本身。Data Wrangler 與 Athena 可協助資料剖析或查詢，但本身無法驗證生成式 AI 訓練所需的提示詞與回應對齊或內容適切性。請參閱 Amazon Bedrock 關於準備模型客製化資料集 [https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html]、排解微調資料問題 [https://docs.aws.amazon.com/bedrock/latest/userguide/fine-tuning-troubleshooting.html] 以及獨立使用 ApplyGuardrail [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html] 的文件。

**各選項官方回饋（中文）**：
- **A.** 資料品質報告有助於識別常見的表格式資料問題，例如遺漏值、無效值、資料不平衡與離群值。此選項並未驗證提示詞與完成內容（prompt-completion）的正確性，也未移除不安全、重複、矛盾或違反政策的訓練範例。
- **B.** 轉換資料格式與檢查資料列數可支援分析與具成本效益的查詢，但這些步驟並未驗證 AI 訓練資料的完整性。此方法無法確保 JSONL 記錄格式符合微調要求，也無法確保回應對其提示詞而言是安全且正確的。
- **C.** 此選項在資料集用於訓練前，同時驗證了結構完整性與語意品質。檢查必要欄位、移除不良記錄、驗證提示詞與回應配對，以及篩選不安全或敏感內容，直接解決了題目所述的所有風險。
- **D.** Guardrails 是實用的執行階段提示詞與回應安全防護措施，但執行階段控制無法取代訓練資料準備。資料集即使通過上傳檢查，仍可能包含矛盾、重複、低品質或不安全的範例，進而影響微調結果。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為 Amazon Bedrock 基礎模型微調（Fine-tuning）前的訓練資料品質驗證與清理。關鍵需求是同時確保「結構完整性（避免微調作業失敗）」與「語意與安全品質（去除重複、矛盾、不安全與敏感資料）」。因此必須在微調前建立專屬的前處理管線，針對 JSONL 格式與內容雙重把關。
- **🔍 各選項用途**：
  - **A.** SageMaker Data Wrangler 的資料品質報告主要針對表格式資料統計（如缺失值、離群值），且匯出未變更的資料集並未實際清理重複、矛盾或不安全文本。
  - **B.** AWS Glue 轉檔為 Parquet 與 Athena 檢查筆數屬於資料分析查詢流程，無法驗證微調所需的 JSONL 結構與提示詞配對品質。
  - **C.（✅ 正解）** 完整的前處理工作流程涵蓋 JSONL schema 驗證、去重、一致性檢查與敏感/不安全內容篩選，直接消除作業失敗與模型學壞的風險，最符合需求。
  - **D.** 將 Bedrock Guardrails 附加於生產環境僅屬於推論階段防護，無法清理訓練資料集本身存在的重複、矛盾或有害範例。

---

## 第 35 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一個博物館數位化團隊在由通用型 CPU 執行個體支援的 Amazon SageMaker AI 即時端點（real-time endpoint）上執行影像標記模型。CloudWatch 指標顯示在穩定的日常流量下使用率偏高，團隊需要降低每次預測的成本並同時提升吞吐量。該工作負載僅進行推論，端點上不會執行任何模型訓練。

ML 工程師應最先採取哪項行動？

<details>
<summary>查看英文原題</summary>

A museum digitization team runs an image tagging model on an Amazon SageMaker AI real-time endpoint backed by general-purpose CPU instances. CloudWatch metrics show high utilization during steady daily traffic, and the team needs lower cost per prediction while improving throughput. The workload is only inference; no model training is performed on the endpoint.

Which action should the ML engineer take FIRST?

</details>

### 選項
- **A.** 在 R7i 執行個體上建立測試端點，並在近似生產環境的流量下進行記憶體使用率基準測試。
- **B.** 在 Inf2 執行個體上建立測試端點，並進行延遲、吞吐量與每次推論成本的基準測試。 ✅ **[正確答案]**
- **C.** 在 Trn1 執行個體上建立測試端點，並在近似生產環境的流量下進行訓練吞吐量基準測試。
- **D.** 在 P5 執行個體上建立測試端點，並在近似生產環境的流量下進行 GPU 使用率基準測試。

### 正確答案與中文解析
**正確答案**：`B`

對於僅執行推論的 SageMaker AI 端點，實務目標是追求最佳性價比（price performance）：在最低可接受的每次預測成本下，獲得足夠的吞吐量與延遲餘裕。基於 AWS Inferentia 的執行個體系列（例如 Inf 系列）是專為 ML 推論打造的硬體，當 CPU 端點已達飽和且團隊希望改善推論經濟效益時，這是最值得優先評估的執行個體系列。

基於 Trainium 的執行個體主要針對深度學習訓練，因此不符合僅提供推論服務的工作負載。高階 GPU 系列雖然可以託管模型，但通常用於明確需要 GPU 加速的場景，對於常規推論成本最佳化而言，往往不是成本最低的首選。記憶體最佳化 CPU 執行個體有助於解決 RAM 成為限制資源的情況，但無法提供同等的 ML 推論加速效益。

重要的營運原則是不要假設某個執行個體系列在所有情況下都是最佳解。應先建立測試端點、執行近似生產環境的流量，並在切換生產流量前比較延遲、吞吐量、使用率與每次推論成本。SageMaker 文件在 Optimize inference costs using Amazon SageMaker AI [https://docs.aws.amazon.com/sagemaker/latest/dg/inference-cost-optimization.html] 中討論了推論成本最佳化與選擇合適的執行個體類型，而 EC2 執行個體系列命名規則彙整於 Amazon EC2 instance type naming conventions [https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-type-names.html]。

**各選項官方回饋（中文）**：
- **A.** 記憶體最佳化 CPU 執行個體適用於記憶體容量為主要瓶頸的情況。此情境描述的是深度學習推論端點的吞吐量與成本壓力，因此記憶體最佳化系列並非最優先評估的執行個體系列。
- **B.** AWS Inferentia 執行個體專為高效能、低成本的 ML 推論工作負載打造。建立測試端點進行基準測試遵循性價比原則，可在變更生產流量前驗證延遲、吞吐量與成本。
- **C.** AWS Trainium 執行個體主要專為深度學習訓練工作負載設計。此端點僅提供預測服務，因此量測訓練吞吐量並無法解決生產環境的推論瓶頸。
- **D.** GPU 執行個體適用於部分推論工作負載，特別是非常大型或高度依賴 GPU 的模型。然而，對於以成本為導向的推論最佳化，第一步就跳到高階 GPU 系列並不符合優先採用推論專用硬體的原則。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為 AWS 機器學習專用硬體執行個體選型（Inf2 vs. Trn1 vs. P5 vs. R7i）與推論成本最佳化實務。情境為純推論的影像標記即時端點，在通用 CPU 上已飽和，目標是降低單位推論成本並提高吞吐量。最優先作法是選用專為低成本高效能推論設計的 AWS Inferentia（Inf2）建立測試端點並進行基準測試。
- **🔍 各選項用途**：
  - **A.** R7i 為記憶體最佳化 CPU 執行個體，適合記憶體受限的工作負載，無法提供深度學習推論所需的專用加速與最佳單位成本。
  - **B.（✅ 正解）** Inf2 搭載 AWS Inferentia2 晶片，專為高吞吐量、低成本 ML 推論打造，先建測試端點驗證延遲與成本最符合題目需求。
  - **C.** Trn1 搭載 AWS Trainium 晶片，主要用於深度學習模型訓練，與純推論端點需求不符。
  - **D.** P5 為頂級 GPU 執行個體（NVIDIA H100），成本高昂，通常用於超大型模型訓練或極端推論需求，不符合以降低成本為導向的首選策略。

---

## 第 36 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一個區域野生動物保育團體的分析團隊維護著一個 Python 訓練腳本，該腳本匯入 scikit-learn 來建立分類模型，並使用 pandas 進行前處理。該腳本在筆記型電腦上能順利完成訓練。團隊希望將訓練與部署遷移至具備受管基礎設施的 Amazon SageMaker AI，盡量保持程式碼不變，並避免維護容器映像檔（container images）。

哪個解決方案能以最少的營運開銷（LEAST operational overhead）滿足這些需求？

<details>
<summary>查看英文原題</summary>

A regional wildlife conservation group's analytics team maintains a Python training script that imports scikit-learn for a classification model and pandas for preprocessing. The script trains successfully on a laptop. The team wants to move training and deployment to Amazon SageMaker AI with managed infrastructure, keep the code largely unchanged, and avoid maintaining container images.

Which solution will meet these requirements with the LEAST operational overhead?

</details>

### 選項
- **A.** 使用 SageMaker AI 受管的 Scikit-learn 框架容器（framework container）來執行現有的訓練腳本。 ✅ **[正確答案]**
- **B.** 重寫工作流程，改用 SageMaker AI 內建演算法容器（built-in algorithm container）進行模型訓練。
- **C.** 在 Amazon EC2 執行個體上執行訓練腳本，並手動註冊模型成品。
- **D.** 建置包含 Scikit-learn 的客製化 Docker 映像檔，並將該映像檔用於訓練與託管。

### 正確答案與中文解析
**正確答案**：`A`

針對常見的 ML 函式庫，SageMaker AI 提供受管框架容器（managed framework containers），讓團隊可以自帶訓練程式碼（bring your own script），同時由 SageMaker 管理訓練作業的基礎設施。在此情境中，最實務的選擇是使用受管的 Scikit-learn 框架容器，因為現有腳本已經使用 Scikit-learn，且團隊希望避免客製化容器的維護作業。

一個實用的心智模型是選擇仍能符合工作負載需求的最底層營運抽象層。當 SageMaker 提供的演算法符合問題與預期資料格式時，使用內建演算法；當模型是以支援的函式庫（如 Scikit-learn、PyTorch、TensorFlow 或 Hugging Face）實作時，使用受管框架容器；只有在受管容器無法滿足執行階段或相依套件需求時，才建置客製化 Docker 映像檔。

直接於 Amazon EC2 上執行是此需求下的常見反模式，因為它放棄了 SageMaker AI 提供的許多受管訓練生命週期優勢。雖然這可能適用於特殊工作負載，但會大幅增加環境設定、作業編排、擴展與可重複性方面的維護責任。如需更多資訊，請參閱 Frameworks and languages supported by Amazon SageMaker AI [https://docs.aws.amazon.com/sagemaker/latest/dg/frameworks.html]、Use Scikit-learn with Amazon SageMaker AI [https://docs.aws.amazon.com/sagemaker/latest/dg/sklearn.html] 以及 Choose an algorithm [https://docs.aws.amazon.com/sagemaker/latest/dg/algorithms-choose.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項正確，因為 SageMaker AI 為常見的 ML 函式庫（如 Scikit-learn）提供受管框架容器。團隊可以將現有的訓練腳本直接帶入受管訓練基礎設施，而無需建置和維護客製化的 Docker 映像檔。
- **B.** 此選項不正確，因為內建演算法容器最適合訓練問題本身即符合該容器預期演算法介面與資料格式的情境。重寫現有的 Scikit-learn 工作流程會增加不必要的工作，且無法保留目前的訓練程式碼。
- **C.** 此選項不正確，因為這只是將訓練作業移至 AWS 運算資源，並未使用 SageMaker AI 的受管訓練功能。團隊將需要自行管理比必要更多的基礎設施與營運步驟。
- **D.** 此選項不正確，因為客製化映像檔適用於執行環境需要不受支援的函式庫或客製化系統相依套件的情況。在此情境中，團隊希望避免維護容器映像檔，而受管框架容器能提供更低的營運開銷。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為 Amazon SageMaker AI 訓練選項的營運開銷權衡（Built-in Algorithms vs. Managed Framework Containers vs. Custom Containers vs. EC2）。關鍵需求是保留既有的 scikit-learn/pandas 訓練程式碼、採用 SageMaker 受管基礎設施，且避免維護 Docker 映像檔。因此採用 SageMaker 受管 Scikit-learn 框架容器（Script Mode）是營運開銷最低的最佳解。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** SageMaker 受管 Scikit-learn 框架容器專為「自帶腳本（Script Mode）」設計，免維護 Docker 映像檔即可保留原程式碼並在受管環境訓練與部署，最符合需求。
  - **B.** SageMaker 內建演算法容器免寫模型程式碼，但必須重寫既有工作流程並配合特定資料格式，不符合保留程式碼的要求。
  - **C.** 直接在 EC2 執行並手動註冊模型失去了 SageMaker 受管訓練與生命週期管理的優勢，營運開銷過高。
  - **D.** 自建客製化 Docker 映像檔適用於官方未支援的特殊相依套件，但會帶來額外的映像檔維護負擔，違反題目限制。

---

## 第 37 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一個市政府水務局的 ML 平台團隊正在根據感測器讀數與服務記錄建置漏水風險模型。特徵值（feature values）整天都會持續更新。推論應用程式必須依據鍵值（key）讀取最新的特徵值，而資料科學家必須透過 Athena 存取 Amazon S3 中的歷史特徵值來執行批次訓練作業。團隊希望擁有一個受管的特徵儲存庫，並將客製化同步程式碼降至最低。

哪種儲存設定將能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A municipal water authority's ML platform team is building a leak-risk model from sensor readings and service records. Feature values are updated throughout the day. The inference application must read the latest feature values by key, and data scientists must run batch training jobs against historical feature values from Amazon S3 with Athena access. The team wants a managed feature repository and minimal custom synchronization code.

Which storage configuration will meet these requirements?

</details>

### 選項
- **A.** 將所有特徵儲存在 SageMaker Feature Store 線上儲存庫（online store）中，並手動將快照匯出至 Amazon S3。
- **B.** 將特徵串流至 Amazon Data Firehose，並將轉換後的記錄交付至 Amazon OpenSearch Service。
- **C.** 將所有特徵儲存在 Amazon S3 中，並在每次推論請求時直接從 Athena 查詢資料集。
- **D.** 設定 Amazon SageMaker Feature Store，同時啟用線上儲存庫（online store）與位於 Amazon S3 的離線儲存庫（offline store）。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

Amazon SageMaker Feature Store 專為常見的 ML 模式而設計：相同的工程特徵需要以兩種不同的方式被使用。線上儲存庫（online store）向應用程式提供最新的特徵記錄，而離線儲存庫（offline store）則將歷史特徵資料保存在 Amazon S3 中，供訓練、批次評分與分析使用。

這種分離是一種儲存權衡。線上服務優先考量最新值的快速查詢，而基於 S3 的離線儲存庫則優先考量可擴展的歷史儲存，以及與 Athena、Data Wrangler 等支援 S3 和資料目錄之批次工具的相容性。同時使用兩種儲存庫可減少在獨立服務與訓練儲存庫之間建置客製化同步層的需求。

僅將所有資料儲存在 Amazon S3 中非常適合資料湖式的批次分析，但並非每次推論請求查詢特徵的正確存取路徑。僅使用線上儲存庫雖能滿足即時推論讀取，但缺少受管的歷史訓練儲存庫。Amazon Data Firehose 適合用於資料擷取與交付至目的地，但無法取代跨訓練與推論工作流程管理可重複使用 ML 特徵的特徵儲存庫。

如需更多資訊，請參閱 Feature Store storage configurations [https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-storage-configurations.html]。

**各選項官方回饋（中文）**：
- **A.** 線上儲存庫支援為推論工作負載提供最新的特徵值。然而，僅使用線上儲存庫會缺少受管的 S3 歷史儲存庫，且手動匯出會增加題目要求盡量減少的同步作業。
- **B.** Amazon Data Firehose 可將串流記錄交付至受管目的地並可調用 AWS Lambda 進行轉換。然而，此方法並非能同時協調線上與離線特徵儲存以供推論和訓練使用的受管特徵儲存庫。
- **C.** Amazon S3 對歷史批次訓練而言具備高耐用性與成本效益，且 Athena 可查詢 Amazon S3 中的資料。然而，針對每個推論請求查詢 Athena 並非受管的特徵服務模式，也無法以最少的客製化程式碼提供最新特徵查詢路徑。
- **D.** 此設定支援應用程式透過線上儲存庫存取最新的特徵記錄，並透過離線儲存庫將歷史記錄儲存在 Amazon S3 中。離線儲存庫可透過目錄整合（catalog integration）供 Athena 等批次與分析工具使用。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為 Amazon SageMaker Feature Store 的雙儲存架構（Online Store + Offline Store）。情境同時需要「依鍵值快速讀取最新特徵供推論使用」與「在 S3 保留歷史特徵並用 Athena 查詢供批次訓練」，且要求受管並減少同步程式碼。啟用 Feature Store 同時配置線上與離線儲存庫即可自動同步並滿足雙重存取模式。
- **🔍 各選項用途**：
  - **A.** 僅啟用 Feature Store 線上儲存庫雖支援即時查詢，但缺少 S3 歷史儲存庫，手動匯出快照會增加維運與同步負擔。
  - **B.** Amazon Data Firehose 搭配 OpenSearch Service 用於串流資料交付與搜尋分析，並非具備線上/離線自動同步的受管 ML 特徵儲存庫。
  - **C.** Amazon S3 搭配 Athena 適合離線批次查詢，但每次推論都呼叫 Athena 延遲過高，不符合低延遲最新特徵查詢的需求。
  - **D.（✅ 正解）** SageMaker Feature Store 同時配置線上儲存庫（低延遲最新值）與 S3 離線儲存庫（自動同步歷史值且整合 Glue/Athena），完全符合所有需求。

---

## 第 38 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家專科藥局的 ML 工程團隊正在將處方支援聊天機器人從開發人員的筆記型電腦遷移至執行於 AWS 受管運算資源上的生產服務。該服務針對每個請求都會呼叫 Amazon Bedrock 基礎模型。安全要求規定該服務必須使用最小權限（least-privilege permissions），且必須避免在應用程式設定中儲存持有者權杖（bearer tokens）或長期存取金鑰（long-lived access keys）。該團隊應採用哪種憑證方案？

<details>
<summary>查看英文原題</summary>

A specialty pharmacy's ML engineering team is moving a prescription support chatbot from a developer laptop to a production service running on AWS managed compute. The service calls Amazon Bedrock foundation models for every request. Security requirements state that the service must use least-privilege permissions and must avoid storing bearer tokens or long-lived access keys in application configuration. Which credential approach should the team use?

</details>

### 選項
- **A.** 為應用程式執行環境指派一個 IAM 角色（IAM role），並僅允許所需的 Amazon Bedrock 動作。 ✅ **[正確答案]**
- **B.** 核發開發人員 Bedrock API 金鑰，並將服務設定為定期輪替這些金鑰。
- **C.** 為該服務建立一個 IAM 使用者（IAM user），並在啟動時從環境變數載入加密的存取金鑰。
- **D.** 將長期的 Amazon Bedrock API 金鑰儲存在 Secrets Manager 中，並在服務啟動時讀取。

### 正確答案與中文解析
**正確答案**：`A`

對於在 AWS 上執行的生產應用程式，首選模式是使用具備暫時憑證的 IAM 角色（IAM roles）。該角色會成為工作負載身分，並由 IAM 政策精確定義應用程式可以使用哪些 Amazon Bedrock 動作與資源。這避免了將持有者權杖或長期金鑰放入設定檔、容器映像檔或環境變數中。

當開發人員在實驗階段想要以較簡單的持有者權杖方式呼叫 Bedrock API 時，Amazon Bedrock API 金鑰非常實用。然而，這種便利性伴隨著權衡：持有者權杖必須像機密資訊一樣受到保護，且長期 API 金鑰並非高安全性生產服務的正確預設選擇。Bedrock 文件在 Getting started with the Amazon Bedrock API [https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started-api.html] 中比較了 API 金鑰與基於 IAM 的存取，並在 Amazon Bedrock API keys [https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys-reference.html] 中說明了 Bedrock API 金鑰的行為。

一個良好的心智模型是：將 API 金鑰用於快速的人工實驗，而將 IAM 角色用於部署在 AWS 上的工作負載。Secrets Manager 在無法避免使用機密時有助於保護它們，但並不會將長期持有者權杖轉變為生產環境 Bedrock 應用程式的最佳憑證類型。

**各選項官方回饋（中文）**：
- **A.** 此方法對生產工作負載使用 AWS IAM 授權與暫時憑證（temporary credentials）。團隊可以為角色附加最小權限政策，而無需在應用程式設定中儲存持有者權杖或長期存取金鑰。
- **B.** 開發人員 API 金鑰適合用於快速實驗，並不適合需要嚴格授權邊界的生產環境 AWS 工作負載。此方法也會將服務與開發人員產生的憑證耦合，而非使用具備最小權限的工作負載身分。
- **C.** IAM 使用者存取金鑰屬於長期憑證，團隊必須自行建立、分發、輪替與保護。此方法不符合「避免在應用程式設定中儲存長期存取金鑰」的要求。
- **D.** 長期的 Amazon Bedrock API 金鑰屬於持有者權杖類型的憑證，旨在用於探索或開發用途，而非具備更高安全要求的生產工作負載。將金鑰儲存在 Secrets Manager 雖優於寫死在程式碼中，但服務仍然依賴持有者權杖。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為 AWS 生產工作負載呼叫 Amazon Bedrock 的安全認證最佳實務（IAM Role 暫時憑證 vs. IAM User Access Keys / Bedrock API Keys）。關鍵安全限制為必須遵循最小權限，且嚴禁使用持有者權杖或長期存取金鑰。在 AWS 受管運算環境中，最安全的標準作法是直接指派具備限定 Bedrock 權限的 IAM 角色。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** IAM 角色為 AWS 運算環境提供自動輪替的暫時憑證並可精準控管 Bedrock 動作權限，無需儲存任何長期金鑰或權杖，完全符合安全要求。
  - **B.** Bedrock API 金鑰適合開發與快速測試使用，屬於持有者權杖且缺乏生產工作負載的嚴格身分邊界，不符合本題限制。
  - **C.** IAM 使用者的存取金鑰屬於長期憑證，即使加密放於環境變數仍違反避免長期金鑰的要求，且增加金鑰管理風險。
  - **D.** AWS Secrets Manager 雖能安全存放機密，但存放長期 Bedrock API 金鑰本質上仍依賴持有者權杖，非 AWS 內部工作負載的最佳實務。

---

## 第 39 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一個串流健身平台的 ML 工程團隊使用 Amazon Bedrock 基礎模型來生成個人化教練訊息。團隊正準備發布新的提示詞版本，並可能切換至成本較低的模型。單元測試皆已通過，但每次執行生成的措辭可能會有所不同。團隊需要一種可重複的方法，在升級發布前依據預期答案衡量回應品質、安全性與語意相似度，並能跨版本比較結果。

哪個解決方案將能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A streaming fitness platform's ML engineering team uses Amazon Bedrock foundation models to generate personalized coaching messages. The team is preparing to release a new prompt version and might switch to a less expensive model. Unit tests pass, but generated wording can vary between runs. The team needs a repeatable way to measure response quality, safety, and semantic similarity against expected answers before promotion, and to compare the results across versions.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 將 Amazon Bedrock Guardrails 附加至應用程式流程，設定拒絕主題與內容篩選器，並將被封鎖的回應數量作為發布比較依據。
- **B.** 為調用次數、延遲、token 使用量、節流（throttles）與錯誤建立 CloudWatch 儀表板，並在基礎設施指標維持健康時核准發布。
- **C.** 在 Amazon Bedrock Prompt Management 中對提示詞進行版本控制，將流量路由至最新版本，並在部署後比較生產環境的客訴數量。
- **D.** 使用固定的提示詞資料集執行 Amazon Bedrock 模型評估（model evaluations），比較每個模型版本的品質與安全性分數，並儲存報告以供發布審查。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

對於生成式 AI 應用程式而言，單元測試並不足夠，因為基礎模型的輸出即使有所變化仍可能是可接受的。實務上的發布閘門（release gate）會使用固定的提示詞或評估資料集、可選的參考答案，以及準確性、毒性、穩健性、相關性或語意相似度等評分標準。Amazon Bedrock 模型評估正是專為跨模型、提示詞或應用程式變更進行此類比較而設計，且評估報告可在 CI/CD 或發布流程中進行審查。

CloudWatch 依然重要，但它回答的是不同的問題。調用次數、延遲、token 消耗、節流與錯誤等執行階段指標用於監控推論的健康狀況與成本概況，而非判斷生成的教練訊息是否正確、安全或在語意上接近預期答案。Guardrails 也扮演獨立的角色：它們負責強制執行階段政策，而模型評估則是衡量行為表現，讓團隊能決定是否應該升級發布變更。

如需更多資訊，請參閱 Amazon Bedrock evaluations overview [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html]、Model evaluation tasks [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks.html] 以及 Amazon Bedrock runtime CloudWatch metrics [https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html]。

**各選項官方回饋（中文）**：
- **A.** Guardrails 有助於對請求與回應強制執行階段安全政策。它們無法取代在提示詞或模型升級發布前，依據固定資料集對生成輸出進行評分的結構化評估流程。
- **B.** CloudWatch 執行階段指標對於 Bedrock 推論的營運監控非常有用，包含請求量、延遲、token 使用、節流與故障。這些指標不會直接衡量語意品質、安全性或與預期答案的相似度，因此不足以作為發布比較依據。
- **C.** 提示詞版本控制有助於管理提示詞成品，但本身不會評估輸出品質或安全性。在部署後比較客訴數量具有延遲性、主觀性，且不如在發布前執行一致的評估資料集來得受控。
- **D.** 此解決方案在部署前使用可重複的評估資料集來比較不同提示詞與模型版本的行為。Amazon Bedrock 模型評估可視評估設計採用自動化指標、人工審查或 LLM-as-a-judge 方法來評測模型輸出。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為生成式 AI 發布前的品質閘門設計，區分 Amazon Bedrock Model Evaluations 與 Guardrails、CloudWatch、Prompt Management 的職責。情境要求在更換提示詞或切換較低成本模型前，以可重複的方式衡量品質、安全性與語意相似度並跨版本比較。因此應使用固定提示詞資料集執行 Amazon Bedrock 模型評估並留存報告。
- **🔍 各選項用途**：
  - **A.** Amazon Bedrock Guardrails 負責執行階段的內容安全攔截，僅看被封鎖次數無法衡量語意相似度與整體回覆品質，非發布前評測工具。
  - **B.** CloudWatch 儀表板監控的是延遲、錯誤與 token 消耗等系統營運指標，無法評估生成文字的語意正確性與安全性。
  - **C.** Bedrock Prompt Management 用於提示詞版本控管；直接上線再看客訴屬於事後被動反應，無法在發布前受控且可重複地驗證品質。
  - **D.（✅ 正解）** Amazon Bedrock 模型評估支援使用固定資料集衡量品質、安全性與語意相似度，並產出可跨版本比較的報告，完全符合發布前驗證需求。

---

## 第 40 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某鐵路網路營運團隊將列車的車輪振動事件串流至 Amazon MSK。ML 工程團隊需要計算滾動特徵摘要（rolling feature summaries）、清理格式錯誤的記錄，並將整理後的資料寫入 Amazon S3 以供 Athena 查詢。該團隊還需要重用轉換邏輯來執行歷史回填（historical backfills），且不想管理叢集容量。

哪種解決方案能以最少的維運負擔（LEAST operational overhead）滿足這些需求？

<details>
<summary>查看英文原題</summary>

A rail network operations team streams wheel vibration events from trains into Amazon MSK. The ML engineering team needs to compute rolling feature summaries, cleanse malformed records, and write curated data to Amazon S3 for Athena queries. The team also needs to reuse the transformation logic for historical backfills and does not want to manage cluster capacity.

Which solution will meet these requirements with the LEAST operational overhead?

</details>

### 選項
- **A.** 啟動一個長期運行的 Amazon EMR 叢集並搭配 Spark Streaming，讀取 Amazon MSK、執行特徵邏輯，並將中繼資料保存在 HDFS 中。
- **B.** 設定一個 Amazon Data Firehose 傳遞串流，從 Amazon MSK 讀取資料、針對每個緩衝區叫用 Lambda 函式，並將轉換後的輸出寫入 Amazon S3。
- **C.** 建立一個 AWS Lambda 消費者，讀取 Amazon MSK 主題、將滾動特徵狀態儲存在函式記憶體中，並將特徵檔案直接寫入 Amazon S3。
- **D.** 建立一個 AWS Glue streaming ETL 作業，從 Amazon MSK 讀取資料、使用 Spark Structured Streaming 執行特徵邏輯，並將整理後的輸出寫入 Amazon S3。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

AWS Glue streaming ETL 是一種託管方式，可在無需自行維運叢集基礎設施的情況下執行基於 Spark 的串流轉換。當轉換需求超出單純的逐筆記錄格式變更時（例如清理格式錯誤的事件、計算滾動特徵，以及將整理後的資料集寫入 Amazon S3 以供後續分析），這項服務非常合適。

Spark Streaming 以微批次（micro-batches）方式處理資料，且其程式設計模型與批次 Spark 作業相近，這有助於在執行歷史回填時重用相同的特徵邏輯。這與 Amazon Data Firehose 的取捨不同：Firehose 擅長託管傳遞與輕量級 Lambda 轉換，但並非有狀態（stateful）特徵工程與回填重用的最佳選擇。

Lambda 消費者適用於事件驅動處理，但仰賴記憶體中的函式狀態來維護滾動 ML 特徵是一種反模式（anti-pattern），因為 Lambda 執行環境並非持久的狀態儲存體。Amazon EMR 搭配 Spark 雖能滿足轉換需求，但若團隊必須運行與管理長期存在的叢集，就無法滿足將維運負擔降至最低的要求。

欲了解更多資訊，請參閱 Adding streaming ETL jobs in AWS Glue [https://docs.aws.amazon.com/glue/latest/dg/add-job-streaming.html] 與 AWS Glue streaming concepts [https://docs.aws.amazon.com/glue/latest/dg/glue-streaming-concepts.html]。

**各選項官方回饋（中文）**：
- **A.** Amazon EMR 可以執行 Spark Streaming 工作負載並處理來自串流來源的資料。然而，長期運行的叢集會增加容量管理的維運負擔，且 HDFS 資料與叢集生命週期綁定，並非整理後訓練資料的理想持久儲存目標。
- **B.** Amazon Data Firehose 搭配 Lambda 適用於在將資料傳遞至 Amazon S3 等目的地之前進行輕量級記錄轉換。然而，這種方式較不適合需要同時支援歷史回填的可重用 Spark 特徵邏輯與滾動聚合（rolling aggregations）。
- **C.** Lambda 可以處理串流記錄，但將滾動特徵狀態儲存在函式記憶體中並非可靠的設計，因為執行環境僅會視情況重用且隨時可能被替換。此外，此方法也沒有提供託管的 Spark 環境來針對歷史資料重用轉換邏輯。
- **D.** 此選項正確，因為 AWS Glue streaming ETL 作業可以持續消費 Kafka 或 Amazon MSK 等串流來源並執行基於 Spark 的轉換。Spark Structured Streaming 非常適合滾動特徵計算，且讓團隊能將類似的轉換邏輯重用於批次型歷史回填，而無需管理 EMR 叢集。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查串流資料特徵工程與無伺服器架構選型。核心需求為從 Amazon MSK 讀取事件、執行有狀態的滾動特徵計算與資料清理、輸出至 S3，並要求邏輯可重用於歷史回填且「無需管理叢集容量（最少維運負擔）」。
- **🔍 各選項用途**：
  - **A.** Amazon EMR 搭配 Spark Streaming 適合高度客製化的大規模 Spark 串流運算，但長期運行叢集需要自行管理容量且 HDFS 非持久儲存，違反最少維運負擔的限制。
  - **B.** Amazon Data Firehose 搭配 Lambda 適合無狀態的輕量級格式轉換與串流落地 S3，不適合有狀態的滾動窗口特徵工程與歷史回填邏輯重用。
  - **C.** AWS Lambda 適合無狀態事件驅動處理，將滾動特徵狀態存在函式記憶體中不具持久性且容易遺失，也無法提供 Spark 回填環境。
  - **D.（✅ 正解）** AWS Glue streaming ETL 提供全託管無伺服器的 Spark Structured Streaming 環境，支援 MSK 串流滾動計算、寫入 S3 並與批次 Spark 回填共用邏輯，最符合需求。

---

## 第 41 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某消費性電子製造商的 ML 團隊在 Amazon SageMaker AI 即時端點（real-time endpoint）上託管了一個產品退貨風險模型。該團隊已訓練出一個候選模型版本，必須在全面推出前以真實客戶請求驗證其在正式環境中的行為。在測試期間，可以讓一小部分使用者接收候選模型的預測結果。團隊希望針對每個模型分別監控叫用次數、延遲、錯誤和模型品質指標，並在候選模型表現較佳時逐步轉移流量。

哪種解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A consumer electronics manufacturer's ML team hosts a product-return risk model on an Amazon SageMaker AI real-time endpoint. The team has trained a candidate model version and must validate production behavior with real customer requests before a full rollout. A small percentage of users can receive candidate predictions during the test. The team wants to monitor invocations, latency, errors, and model-quality indicators separately for each model while gradually shifting traffic if the candidate performs better.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 將候選模型部署至獨立的 SageMaker AI 端點，將兩個端點的日誌匯出至 Amazon S3，並僅比較排程的批次報告。
- **B.** 以候選模型取代目前的端點組態，啟用 CloudWatch 警示，並在延遲或錯誤增加時回復（roll back）。
- **C.** 將候選模型作為影子變體（shadow variant）部署在現有的 SageMaker AI 端點上，鏡像複製即時請求，並維持僅回傳目前模型的預測結果。
- **D.** 將候選模型作為另一個正式變體（production variant）部署在現有的 SageMaker AI 端點上，設定流量權重，並依變體比較 CloudWatch 指標。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

Amazon SageMaker AI 支援透過在單一端點後方託管多個正式變體（production variants）並為這些變體指派流量權重來進行 A/B 測試。這種設計讓 ML 團隊能夠將受控比例的即時請求導向候選模型、觀察其行為，並在不變更用戶端應用程式端點 URL 的情況下增減流量。請參閱 SageMaker AI 關於在正式環境中進行 A/B 測試的指南：testing models in production with A/B testing [https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html]。

正式環境監控應結合模型層面與基礎設施層面的訊號。CloudWatch 指標（例如叫用次數、延遲與錯誤率）有助於識別不同變體在真實流量下是否有異常表現，而當標籤或回饋可用時，則可將模型品質指標與這些營運指標一同發布或分析。SageMaker AI 也在 Monitor Amazon SageMaker AI with Amazon CloudWatch [https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html] 中說明了包含變體層級可視性的 CloudWatch 端點監控方式。

影子測試（Shadow testing）是相關的驗證模式，但其設計是將流量複製給候選模型，同時僅將原正式變體的回應回傳給使用者。這使它在不影響使用者的測試中更安全，但無法滿足讓一小部分使用者接收候選模型預測結果的需求。立即取代模型在此情境下屬於部署反模式，因為它移除了讓 A/B 測試發揮價值的並列比較機制。

**各選項官方回饋（中文）**：
- **A.** 獨立的端點可以託管候選模型，但流量分配與關聯分析必須在端點之外處理。僅比較排程報告也無法滿足在逐步轉移流量的同時分別監控測試的需求。
- **B.** 直接取代目前模型會立即將所有即時流量導向候選模型。這會導致無法在模型版本之間進行受控比較，也無法在驗證期間提供逐步轉移流量的能力。
- **C.** 影子測試（Shadow testing）適用於團隊想在複製的正式環境流量上觀察候選模型，同時不影響使用者回應的情境。然而題目需求允許一小部分使用者接收候選預測，因此此作法並未執行所需的 A/B 測試。
- **D.** 此方法利用 SageMaker AI 正式變體（production variants）在同一個端點後方同時運行兩個模型版本。加權路由只會將設定比例的即時流量導向候選模型，且可使用 CloudWatch 比較每個變體的營運指標。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 SageMaker AI 正式環境模型驗證與 A/B 測試部署模式。關鍵需求是讓「一小部分真實使用者接收候選模型預測」、分別監控各版本的延遲/錯誤/品質指標，並支援逐步轉移流量。
- **🔍 各選項用途**：
  - **A.** 獨立端點搭配 S3 批次報告需要額外在外部實作流量分流邏輯，且無法即時按變體監控與平滑調整流量權重。
  - **B.** 直接替換端點組態屬於一次性全量切換，缺乏受控的並列比較與漸進式流量轉移能力，風險過高。
  - **C.** SageMaker Shadow Variant（影子變體）用於複製流量進行不影響使用者的暗中驗證，不會將候選預測回傳給使用者，不符合本題 A/B 測試需求。
  - **D.（✅ 正解）** SageMaker Production Variants（正式變體）支援在單一端點內設定流量權重進行 A/B 測試與漸進放量，並原生提供依變體區分的 CloudWatch 指標，完全符合需求。

---

## 第 42 題｜複選題（選 2 項）
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某海事保險核保公司的 AI 團隊正在使用 Amazon Bedrock 模型蒸餾（model distillation）來建立一個較小的模型，用於撰寫理賠摘要草稿。該團隊擁有理賠筆記、過往支援對話以及領域專家（SME）撰寫的範例。學生模型（student model）必須學習理賠工作流程，且不得記住格式錯誤、相互矛盾或違反政策的範例。

在準備蒸餾資料集時，該團隊應採取哪兩項行動？（請選擇兩項。）

<details>
<summary>查看英文原題</summary>

A maritime insurance underwriter's AI team is using Amazon Bedrock model distillation to create a smaller model for claim-summary drafts. The team has claim notes, prior support conversations, and SME-written examples. The student model must learn the claims workflow without memorizing malformed, contradictory, or policy-violating examples.

Which actions should the team take when preparing the distillation dataset? (Select TWO.)

</details>

### 選項
- **A.** 建立涵蓋例行請求、各種變化、邊緣案例（edge cases）與領域情境的 JSONL 提示詞（prompt）記錄。 ✅ **[正確答案]**
- **B.** 僅將原始理賠手冊儲存為向量，然後使用嵌入向量 ID（embedding IDs）作為學生模型的訓練標籤。
- **C.** 審查教師模型（teacher model）產生的回應，移除格式錯誤或不安全的範例，並保留獨立的評估資料。 ✅ **[正確答案]**
- **D.** 將完整的聊天歷史紀錄串接至每個提示詞中，然後提高輸出上限以最大化回應細節。
- **E.** 僅使用最常見的簡短提示詞進行訓練，然後仰賴教師模型來填補涵蓋範圍的缺口。

### 正確答案與中文解析
**正確答案**：`A, C`

在模型蒸餾（model distillation）中，資料準備工作始於能反映小型模型所須處理之工作負載的提示詞。教師模型會針對這些提示詞產生高品質回應，而這些提示詞-回應範例隨後會用於微調學生模型。代表性的涵蓋範圍至關重要，因為學生模型無法可靠地學習從未在訓練資料中出現過的工作流程、例外狀況與領域用語。

訓練資料的完整性與涵蓋範圍同等重要。格式錯誤的記錄、相互矛盾的提示詞-完成配對、重複範例、不安全內容或違反政策的資料，都可能直接教導模型產生不良行為。保留獨立的評估資料集則能協助團隊衡量學生模型是否具備泛化能力，而不只是死背訓練範例。

RAG 資料準備與蒸餾資料準備雖有相關但本質不同。向量資料庫有助於在推論時檢索理賠手冊，但嵌入向量或向量 ID 無法取代格式良好的 JSONL 提示詞或提示詞-回應訓練範例。同樣地，將所有可用的聊天歷史加入每筆資料是常見的反模式，因為這會增加成本與雜訊，卻無法保證更好的學習效果。

欲了解更多資訊，請參閱 Amazon Bedrock distillation dataset preparation [https://docs.aws.amazon.com/bedrock/latest/userguide/distillation-prepare-datasets.html]、Amazon Bedrock model distillation overview [https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html] 與 Amazon Bedrock data preparation for fine-tuning [https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html]。

**各選項官方回饋（中文）**：
- **A.** 此行動正確，因為蒸餾資料應從代表正式環境工作負載的提示詞開始。涵蓋例行任務、變化、邊緣案例與領域情境，能幫助學生模型學習理賠工作流程中真正重要的行為。
- **B.** 此行動不正確，因為向量嵌入（vector embeddings）是用於支援檢索（retrieval），而非模型蒸餾所需的提示詞-回應（prompt-response）訓練結構。嵌入向量識別碼並非高品質的生成結果，無法教導學生模型如何產生理賠摘要。
- **C.** 此行動正確，因為教師模型的回應會成為較小學生模型的訓練資料。審查樣本、移除品質不佳或不安全的記錄，並將評估資料分開保存，可降低教導學生模型錯誤行為的風險。
- **D.** 此行動不正確，因為在每筆記錄中加入完整的對話歷史會引入無關的上下文、不一致的範例以及不必要的 token 成本。準備有效的訓練資料需要專注且具代表性的範例，而非將所有可用上下文全數塞入每個提示詞。
- **E.** 此行動不正確，因為最常見的簡短提示詞可能會遺漏例外狀況、較長的工作流程與特定領域的邊緣案例。教師模型只能針對給定的提示詞產生回應，無法彌補提示詞集合本身缺乏涵蓋範圍的問題。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon Bedrock Model Distillation（模型蒸餾）的資料準備最佳實務。核心考點在於確保提示詞資料集具代表性與多樣性（JSONL 格式），並嚴格過濾教師模型生成的異常、矛盾或違規回應，同時保留獨立的評估集。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 使用 JSONL 格式建立涵蓋常規與邊緣情境的提示詞集，是 Bedrock 蒸餾資料準備的標準輸入格式與確保模型泛化能力的關鍵，符合需求。
  - **B.** 向量儲存與嵌入 ID 屬於 RAG 檢索架構的用途，無法作為模型蒸餾所需的 prompt-response 訓練標籤，不適用。
  - **C.（✅ 正解）** 審查並清理教師模型生成的不良或違規樣本，並切分獨立評估集，能防止學生模型學到錯誤或違規行為並確保客觀評估，符合需求。
  - **D.** 將完整對話歷史塞入每筆提示詞會引入大量雜訊、增加 token 成本並稀釋關鍵任務訊號，屬於資料準備反模式。
  - **E.** 僅使用高頻短提示詞會導致長尾與邊緣案例缺失，教師模型無法憑空補齊未提供的輸入情境，不適用。

---

## 第 43 題｜複選題（選 2 項）
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某農產品大宗商品交易所的 ML 工程團隊在 Amazon SageMaker AI 中微調一個基礎模型（foundation model），用於為經紀商摘要市場報告。每次訓練管線執行都會產生一個候選模型成品（artifact）。該微調模型採用 Amazon Bedrock 支援自訂模型匯入與部署（custom model import and deployment）的架構。團隊希望建立一個可稽核的發布流程，能夠記錄模型版本、在投入正式環境前需要核准，並且僅在提示詞回歸測試（prompt regression tests）通過後才自動更新應用程式的 Amazon Bedrock 自訂模型推論資源。

ML 工程師應採取哪兩項行動？

<details>
<summary>查看英文原題</summary>

An agricultural commodities exchange's ML engineering team fine-tunes a foundation model in Amazon SageMaker AI to summarize market reports for brokers. Each training pipeline run creates a candidate model artifact. The fine-tuned model uses an architecture that Amazon Bedrock supports for custom model import and deployment. The team wants an auditable release process that records model versions, requires approval before production use, and automatically updates the application's Amazon Bedrock custom model inference resource only after prompt regression tests pass.

Which TWO actions should the ML engineer take?

</details>

### 選項
- **A.** 使用 CI/CD 執行測試，然後針對狀態為 Approved（已核准）的版本使用 Bedrock Custom Model Import 並更新自訂模型推論資源。 ✅ **[正確答案]**
- **B.** 將每個新模型成品儲存在固定的 Amazon S3 物件鍵（object key）下，並讓部署作業在測試後覆寫先前的模型參照。
- **C.** 透過將生成的回應與預期字串進行精確比對（exact string matches）來驗證每個候選模型，並在每個回應都完全吻合時部署模型。
- **D.** 使用 Amazon Bedrock Prompt Management 作為模型權重的發布登錄檔，並在測試通過時晉升提示詞版本。
- **E.** 將每個候選模型成品連同發布中繼資料與核准狀態，登錄至 SageMaker Model Registry 的模型群組（model group）中。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`A, E`

針對微調模型的部署自動化，應將「模型版本治理」與「發布編排」兩個關注點分離。SageMaker Model Registry 提供託管環境來編目模型版本、附加中繼資料並追蹤核准狀態，相關說明請見 SageMaker Model Registry documentation [https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html]。

CI/CD 工作流程應在晉升候選模型前使用固定且保留的提示詞評估資料集與品質門檻，因為 GenAI 回歸測試評估的是模型行為而非精確字串。當候選模型通過評估並達到 Approved 發布狀態後，自動化流程即可針對支援的模型架構使用官方文件說明的 Bedrock 自訂模型匯入與部署路徑。接著工作流程可建立或更新對應的 Bedrock 自訂模型推論資源，具體流程請參閱 Use a customized model [https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-use.html]。S3 適合用來儲存成品，但僅使用固定物件鍵會失去受控晉升所需的託管版本與核准語意。Prompt Management 適合進行提示詞與範本的版本控制，但它無法對微調模型權重本身進行版本管理。

**各選項官方回饋（中文）**：
- **A.** CI/CD 工作流程可以執行固定的提示詞評估資料集、檢查品質門檻，並僅晉升已核准的版本。由於該微調模型採用 Bedrock 支援的自訂模型匯入與部署路徑，因此工作流程可針對已核准的成品使用 Bedrock 自訂模型部署流程。
- **B.** Amazon S3 可以儲存模型成品，但覆寫固定鍵值本身並不構成可稽核的模型發布流程。此作法無法提供模型版本核准狀態，也沒有基於登錄檔（registry）的正式環境部署晉升閘道。
- **C.** 基礎模型的回應在不同次執行間可能有所差異，因此 GenAI 回歸測試應依據品質標準與門檻來評分，而非要求精確文字相符。精確字串比對非常脆弱，可能拒絕可接受的模型表現，同時遺漏更廣泛的品質問題。
- **D.** Amazon Bedrock Prompt Management 用於管理可重用的提示詞範本、變數與提示詞版本。它不能作為微調模型權重的登錄檔，也無法取代部署自動化所需的模型版本核准機制。
- **E.** SageMaker Model Registry 專為編目模型版本並為每個版本關聯中繼資料而設計。核准狀態（approval status）可作為 CI/CD 流程在將模型晉升至正式環境前的發布閘道。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 SageMaker 微調模型整合至 Amazon Bedrock 的 MLOps/LLMOps 發布治理流程。關鍵需求包含：可稽核的版本記錄、正式環境前的核准閘道（approval gate），以及在提示詞回歸測試通過後自動匯入並更新 Bedrock 自訂模型推論資源。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 透過 CI/CD 執行回歸測試並僅針對 Approved 版本執行 Bedrock Custom Model Import 與推論資源更新，實現自動化且受控的發布流程，符合需求。
  - **B.** 在 S3 中覆寫固定物件鍵會破壞版本追蹤與稽核能力，缺乏正式的核准閘道機制，不適用。
  - **C.** 精確字串比對（exact string matching）不適合非決定性的生成式 AI 輸出，無法有效衡量語意品質，屬於 GenAI 測試反模式。
  - **D.** Amazon Bedrock Prompt Management 用於管理提示詞範本與版本，並非用來登錄與控管微調後的模型權重成品，不適用。
  - **E.（✅ 正解）** SageMaker Model Registry 專用於模型版本編目、中繼資料追蹤與核准狀態（Approved）管理，是可稽核發布閘道的標準元件，符合需求。

---

## 第 44 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某語言學習平台的 AI 工程團隊正在打造一個生成式 AI 家教。大多數請求只是簡短的文法修正或單字提示，但部分請求需要針對學習者的文章進行多輪推理（multi-turn reasoning）。初步測試顯示，大型基礎模型（foundation model）在所有請求上都能產生優異結果，但 token 成本與回應延遲均超出團隊可接受的範圍。該團隊擁有一份評估資料集，並針對每種任務類型設定了品質門檻。

該團隊應採用哪種模型選擇方法？

<details>
<summary>查看英文原題</summary>

A language-learning platform's AI engineering team is building a generative AI tutor. Most requests ask for short grammar corrections or vocabulary hints, but some requests require multi-turn reasoning about a learner's essay. Initial testing shows that a large foundation model produces strong results for all requests, but token cost and response latency are higher than the team can accept. The team has an evaluation dataset with quality thresholds for each task type.

Which model selection approach should the team use?

</details>

### 選項
- **A.** 對所有提示詞都使用最大的 FM，並在從日誌評估延遲與可用性後晉升該模型。
- **B.** 選擇能與參考字串精確吻合的最小 FM，並在正式環境中將所有提示詞都路由至該模型。
- **C.** 依任務複雜度將提示詞路由至不同層級的 FM，並在完成品質與 token 成本評估後晉升該路由策略。 ✅ **[正確答案]**
- **D.** 對所有提示詞都使用成本最低的 FM，並在測試中評估 token 數量與延遲後晉升該模型。

### 正確答案與中文解析
**正確答案**：`C`

對於混合型 GenAI 工作負載而言，模型選擇是在成本與能力之間做取捨。分層路由（tiered routing）方法會將簡單的提示詞導向較小或較低成本的 FM，將較困難的提示詞導向能力更強的模型，藉此在不強迫單一模型處理所有任務的前提下，降低 token 成本與延遲。

路由策略應使用評估資料集加以驗證，而非檢查生成的回應是否與單一預期字串完全一致。Amazon Bedrock 支援多種模型評估方法，可透過自動指標、人工評估或 LLM 裁判（LLM judge）來比較輸出，詳情請見 Evaluate the performance of Amazon Bedrock resources [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html]。Bedrock 模型目錄也能協助團隊依供應商與模型家族比較可用的 FM，如 Amazon Bedrock models at a glance [https://docs.aws.amazon.com/bedrock/latest/userguide/model-cards.html] 所示。

對每個請求都選擇最大模型往往是方向錯誤的過度配置，因為它會在簡單任務上浪費 token 並增加延遲。對每個請求都選擇最便宜的模型則犯了相反的錯誤，因為它在確認複雜任務品質達標之前就先片面最佳化成本。

**各選項官方回饋（中文）**：
- **A.** 對每個請求都使用最大模型雖可維持品質，但無法解決題目所述的成本與延遲問題。延遲與可用性日誌雖是有用的營運訊號，但無法證明該模型選擇在可接受的 token 成本下符合品質門檻。
- **B.** 精確字串比對對生成式 AI 而言是糟糕的品質閘道，因為正確回應可以使用不同措辭表達相同意思。將所有提示詞都路由至單一小型模型，也忽略了例行提示詞與需要深度推理的提示詞之間的差異。
- **C.** 此方法對例行提示詞使用較小或成本較低的模型，並將較大的模型保留給需要更強推理能力的提示詞。根據門檻評估品質並比較 token 成本，有助於在發布前取得務實的性價比平衡。
- **D.** 對所有任務使用最便宜的模型雖可降低成本與延遲，但可能導致複雜推理請求失敗。僅測試 token 數量與延遲並無法驗證模型是否達到各任務類型的品質門檻。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查混合複雜度 GenAI 工作負載的模型選擇與成本/延遲最佳化策略。關鍵在於多數請求簡單、少數需深度推理，因此應採用「依複雜度分層路由（tiered routing）」，並以評估資料集同時驗證品質門檻與 token 成本。
- **🔍 各選項用途**：
  - **A.** 一律使用最大 FM 雖能確保品質，但無法解決高 token 成本與高延遲問題，且僅看營運日誌缺乏品質與成本驗證。
  - **B.** 以精確字串比對篩選單一最小模型，既違背 GenAI 語意評估原則，也無法應付複雜的多輪文章推理需求。
  - **C.（✅ 正解）** 依任務複雜度分層路由至不同規模的 FM，並透過評估資料集驗證品質與 token 成本後再上線，能精準平衡效能、品質與費用，最符合需求。
  - **D.** 一律使用最低成本模型且僅看 token 數與延遲，忽略複雜任務的品質門檻，會導致高難度請求品質不達標。

---

## 第 45 題｜複選題（選 2 項）
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某法律證據開示（legal discovery）軟體供應商的 AI 工程團隊使用 Amazon Bedrock 基礎模型來摘要案件文件並回答律師問題。正式環境日誌顯示，大多數提示詞屬於例行格式整理或簡單擷取任務，僅有一小部分需要較深入的推理。該團隊目前將每個請求都傳送至最大的已核准模型。團隊擁有一份評估提示詞資料集，並設定了正確性、相關性、安全性與任務特定品質的門檻。

為了降低推論成本同時維持可接受的品質，該團隊應採取哪兩項行動？

<details>
<summary>查看英文原題</summary>

A legal discovery software provider's AI engineering team uses Amazon Bedrock foundation models to summarize case documents and answer attorney questions. Production logs show that most prompts are routine formatting or simple extraction tasks, but a smaller subset requires deeper reasoning. The team currently sends every request to the largest approved model. The team has an evaluation prompt dataset with thresholds for correctness, relevance, safety, and task-specific quality.

Which TWO actions should the team take to reduce inference cost while preserving acceptable quality?

</details>

### 選項
- **A.** 設定智慧提示詞路由（intelligent prompt routing），將例行提示詞導向成本較低的模型，將複雜提示詞導向能力較高的模型。 ✅ **[正確答案]**
- **B.** 透過比對精確回應字串作為部署閘道，僅當所有輸出完全相符時才晉升成本最低的模型。
- **C.** 將較大的模型蒸餾（distill）成較小的學生模型，並使用評估提示詞資料集驗證該學生模型。 ✅ **[正確答案]**
- **D.** 將每個候選模型部署在獨立的 SageMaker AI 端點上，針對每個請求叫用所有端點，再從中挑選一個回應。
- **E.** 以回應快取（response caching）取代模型路由，並繼續將所有未命中快取的提示詞傳送至能力最高的模型。

### 正確答案與中文解析
**正確答案**：`A, C`

當應用程式同時存在簡單與複雜請求時，對每個提示詞都使用單一大型基礎模型往往是可避免的成本來源。務實的模式是分層使用 FM：系統將例行提示詞路由至較小或較便宜的模型，並將能力更強的模型保留給需要深度推理的提示詞。

Amazon Bedrock 智慧提示詞路由（intelligent prompt routing）正是為此類成本與品質取捨而設計，詳情請見 Amazon Bedrock intelligent prompt routing [https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html]。路由決策應透過評估資料集加以驗證，因為目標不是一味使用最便宜的模型，而是使用仍能滿足工作負載品質門檻的最低成本模型。

模型蒸餾（model distillation）是另一種結合模型以最佳化成本的方法。利用較大的教師模型來建立或強化特定使用案例的較小學生模型，在任務範圍明確時能在維持可接受行為的前提下降低推論成本。關於 Bedrock 的託管功能，請參閱 Amazon Bedrock model distillation [https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html]。

對每個請求叫用所有模型是相反的取捨，除非有經證實的集成（ensemble）效益，否則只會成倍增加推論工作量。快取對重複請求有幫助，但無法解決未命中快取之提示詞的模型選擇問題。精確字串比對對生成式 AI 也是不適當的晉升閘道，因為語意正確的回應常有不同措辭，使用品質分數與門檻才是較佳的控制方式。

**各選項官方回饋（中文）**：
- **A.** 智慧提示詞路由支援依據每個提示詞的特性進行分層模型選擇。當較小模型即可達到評估門檻時，這種作法可避免使用最大模型，進而降低成本。
- **B.** 精確字串比對對生成式 AI 而言過於脆弱，因為有效答案可以用不同措辭保留相同語意。較佳的品質閘道應比較正確性、相關性與安全性等維度的評估分數是否達到門檻。
- **C.** 模型蒸餾利用較大的教師模型來提升較小學生模型在特定使用案例上的表現。驗證步驟非常關鍵，因為唯有在品質仍維持於團隊可接受門檻內時，才應晉升該小型模型。
- **D.** 針對每個請求叫用所有模型會增加延遲與成本，因為每個請求都會消耗所有已部署模型的資源。這種模式僅在可量測的品質提升足以合理化額外成本時才有意義，與題目降低成本的目標相衝突。
- **E.** 快取可以減少常見提示詞的重複計算，但它並未結合多個模型或為簡單請求選擇較低成本的模型。新的或不常見的提示詞仍會使用最昂貴的模型，主要的成本驅動因素幾乎沒有改變。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查在 Amazon Bedrock 上降低大型 FM 推論成本並維持品質的兩大核心技術。針對「多數簡單、少數複雜」的混合工作負載，標準解法為「智慧提示詞路由（Intelligent Prompt Routing）」與「模型蒸餾（Model Distillation）」，並搭配評估資料集把關品質。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon Bedrock Intelligent Prompt Routing 可自動依提示詞複雜度分流至低成本或高能力模型，直接降低推論費用並維持品質，符合需求。
  - **B.** 精確字串比對無法評估語意正確性，會錯誤淘汰合規的生成式 AI 輸出，不適合作為品質閘道。
  - **C.（✅ 正解）** Amazon Bedrock Model Distillation 將大模型的特定領域能力轉移至小模型，經評估集驗證達標後即可大幅降低推論成本，符合需求。
  - **D.** 同時呼叫所有端點再挑選結果會使推論成本與延遲倍增，與降低成本的目標背道而馳。
  - **E.** 回應快取僅對完全重複的請求有效，所有未命中快取的簡單請求仍會呼叫最貴的模型，無法根本解決成本問題。

---

## 第 46 題｜複選題（選 2 項）
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某商用航空維修供應商的 ML 團隊正在訓練一個多模態分類器（multimodal classifier），利用數值感測器摘要、技師筆記與檢測照片來識別關鍵引擎磨損。關鍵磨損標籤僅出現在 3% 的歷史訓練記錄中。該團隊有一個獨立的保留驗證集（held-out validation set），應持續代表正式環境的資料分佈。

ML 工程師應採取哪兩項行動來解決訓練資料中的類別不平衡（class imbalance）問題？

<details>
<summary>查看英文原題</summary>

A commercial aviation maintenance provider's ML team is training a multimodal classifier to identify critical engine wear from numeric sensor summaries, mechanic notes, and inspection photos. The critical-wear label appears in only 3% of historical training records. The team has a separate held-out validation set that should continue to represent the production distribution.

Which TWO actions should the ML engineer take to address the class imbalance in the training data?

</details>

### 選項
- **A.** 為訓練集中的少數類別筆記與照片建立保留標籤（label-preserving）的資料增強（augmentations）。 ✅ **[正確答案]**
- **B.** 對結構化數值訓練特徵套用 SageMaker Data Wrangler 的 SMOTE 轉換。 ✅ **[正確答案]**
- **C.** 在計算模型品質指標前，對驗證集中的少數類別記錄進行過採樣（oversample）。
- **D.** 直接移除多數類別記錄，而不檢查是否遺失重要的特徵模式。
- **E.** 僅仰賴原封不動地複製少數類別記錄，直到訓練標籤的數量相等。

### 正確答案與中文解析
**正確答案**：`A, B`

類別不平衡（class imbalance）屬於訓練資料準備問題，因此主要調整應施加於訓練集，同時保持評估資料的真實意義。針對結構化數值特徵，SMOTE 等技術會產生合成的少數類別範例，而不只是重複相同的資料列，在適當套用下能改善模型對少數類別的學習效果。

對於文字與影像輸入，核心觀念相同，但轉換必須保留標籤與語意。例如為罕見狀況建立額外具代表性的技師筆記、加入領域特定措辭，或對少數類別照片進行適當的影像增強。目標並非單純強迫每個資料切分都擁有相等數量，而是提升少數類別訓練範例的多樣性與實用性。

當需求是衡量貼近正式環境的效能時，保留驗證集通常應維持不變。對驗證集記錄進行過採樣只會改變量測分佈，而不會真正改善模型。欲了解更多在 SageMaker 中準備與轉換資料的資訊，請參閱 Prepare ML Data with Amazon SageMaker Data Wrangler [https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項正確，因為文字與影像資料集通常需要為代表性不足的案例補充具代表性的範例。資料增強應保留原本的標籤與語意，使模型學到有用的變化而非雜訊。
- **B.** 此選項正確，因為 SMOTE 可以為結構化特徵資料產生合成的少數類別範例，有助於模型在訓練期間看到更多少數類別的模式。該轉換應僅套用於訓練資料，而非保留的驗證集。
- **C.** 此選項不正確，當團隊希望獲得貼近真實情況的模型品質指標時，驗證集應保持代表正式環境的分佈。即使訓練資料經過重新平衡，改變驗證集的類別分佈仍會導致評估結果產生誤導。
- **D.** 此選項不正確，因為盲目的欠採樣（undersampling）可能會丟棄多數類別中具價值的範例。某些工作流程中雖可考慮欠採樣，但必須審慎執行並驗證重要特徵模式的涵蓋率。
- **E.** 此選項不正確，因為原封不動地重複複製並不會增加關於少數類別的新資訊。模型可能會對重複記錄過度擬合（overfit），而無法學到穩健的少數類別模式。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查多模態（數值、文字、影像）資料集的類別不平衡處理原則。核心考點包含：針對不同模態選擇合適的增強方式（結構化數值用 SMOTE、文字/影像用保留標籤的資料增強），且所有重平衡操作只能施加於訓練集，絕不可更動代表真實分佈的驗證集。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 對少數類別的文字與影像進行 label-preserving 資料增強，可增加有效樣本多樣性且不破壞語意，適合多模態非結構化資料，符合需求。
  - **B.（✅ 正解）** SageMaker Data Wrangler 的 SMOTE 轉換可為結構化數值特徵合成新的少數類別樣本，避免單純複製導致過度擬合，符合需求。
  - **C.** 對驗證集進行過採樣會破壞正式環境的真實分佈，導致評估指標失真，違反機器學習驗證的基本原則。
  - **D.** 未經檢查即盲目刪除多數類別（欠採樣）可能丟失關鍵資訊與特徵分佈，風險過高。
  - **E.** 單純原樣複製少數類別無法提供新資訊，容易導致模型對重複樣本嚴重過度擬合（overfitting）。

---

## 第 47 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
某數位病理學新創公司的 AI 營運團隊在 Amazon Bedrock 上運行一個 GenAI 報告助理。每次提示詞或模型更新後，該團隊都必須在晉升前使用固定的評估資料集比較品質與安全性。在正式環境中，團隊必須隨著使用者案例變化，監控延遲、錯誤、token 使用量以及模型行為偏移（model behavior shifts）。該團隊需要儀表板與警示功能，且不想在新的監控工作上採用處於維護模式（maintenance mode）的服務。

哪種解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A digital pathology startup's AI operations team runs a GenAI report assistant on Amazon Bedrock. After each prompt or model update, the team must compare quality and safety against a fixed evaluation dataset before promotion. In production, the team must watch latency, errors, token usage, and model behavior shifts as user cases change. The team wants dashboarding and alarms and does not want to adopt services that are in maintenance mode for new monitoring work.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 使用 CloudTrail 追蹤與 AWS Config 規則稽核 Bedrock 組態變更，每季進行人工提示詞審查，並將部署事件與支援工單數量發布至營運儀表板。
- **B.** 為 Bedrock 工作負載建立新的 SageMaker Model Monitor 排程與 Clarify 作業，將不確定的回應送交 Amazon A2I，並將生成的筆記本報告作為正式環境監控流程來檢閱。
- **C.** 啟用搭配儀表板與警示的 CloudWatch 生成式 AI 可觀測性（generative AI observability），在固定資料集上執行 Amazon Bedrock Model Evaluations，並將自訂漂移與品質指標發布至 CloudWatch。 ✅ **[正確答案]**
- **D.** 將提示詞與回應儲存在 Amazon S3 中以供每週 Athena 查詢，依據最低 token 價格選擇未來模型，並在共用的 QuickSight 儀表板中彙整使用者回報的品質問題。

### 正確答案與中文解析
**正確答案**：`C`

正式環境的 GenAI 監控最佳實務，是將營運遙測、事前評估與漂移或品質分析視為相關但獨立的回饋迴路。CloudWatch generative AI observability [https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/GenAI-observability.html] 可協助團隊觀測 GenAI 工作負載的叫用次數、延遲、錯誤、追蹤（traces）與 token 使用量等訊號，並將其轉化為儀表板與警示。Amazon Bedrock evaluations [https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html] 則適合在部署前針對固定資料集比較模型或提示詞行為，並視工作負載採用自動化、人工或 LLM-as-a-judge 評估方式。

漂移監控與一次性基準測試不同。在正式環境中，輸入分佈、檢索到的上下文、提示詞模式與輸出品質都可能隨時間偏移，因此透過自訂漂移偵測管線計算漂移或品質指標並發布至 CloudWatch，能讓營運人員掌握可量化的趨勢以進行調查。CloudTrail 與 AWS Config 對於稽核與合規問題仍然重要，但它們回答的是「誰在何時改了什麼」，而非「模型表現是否依然良好」。離線的 S3 與 Athena 分析可作為監控輔助，但延遲檢閱與單純挑選最便宜模型並無法滿足負責任的正式環境營運需求。

**各選項官方回饋（中文）**：
- **A.** CloudTrail 與 AWS Config 適用於稽核 API 活動與組態狀態，但無法量測模型品質、token 使用量、延遲或漂移（drift）。每季人工審查與支援工單數量屬於延遲訊號，無法提供團隊所需的正式環境警示或固定資料集評估工作流程。
- **B.** 此方法採用了在新監控或審查工作流程上處於維護模式的服務，違反題目明訂的限制。此外，它以 SageMaker 端點監控及較舊的偏差或人工審查服務為中心，而非採用 CloudWatch GenAI 可觀測性、Bedrock 評估與現代漂移管線模式。
- **C.** 此解決方案將營運可觀測性、晉升前評估與正式環境漂移分析妥善分離。CloudWatch 提供正式環境訊號的儀表板與警示，Bedrock Model Evaluations 針對評估資料集評分行為，而自訂漂移偵測管線則可發布漂移與品質指標以供持續監控。
- **D.** Amazon S3、Athena 與 QuickSight 可支援離線分析，但每週查詢無法針對延遲、錯誤、token 使用量或行為變化提供即時警示。主要依據最低 token 價格選擇模型是一種反模式，因為 GenAI 營運需要在成本與品質、安全性及延遲之間取得平衡。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon Bedrock GenAI 應用的完整營運監控與評估架構。關鍵需求涵蓋三個層面：上線前固定資料集的品質與安全評估、正式環境即時遙測（延遲/錯誤/token）與告警儀表板、行為漂移監控，且明確排除處於維護模式的舊服務（如部分舊版監控/A2I 流程）。
- **🔍 各選項用途**：
  - **A.** CloudTrail 與 AWS Config 用於 API 與組態合規稽核，無法監控推論延遲、token 或模型漂移；季度人工審查也過於滯後。
  - **B.** 為 Bedrock 新建 SageMaker Model Monitor、Clarify 與 Amazon A2I 不僅架構不匹配，且違反題目「不採用處於維護模式服務」的明確限制。
  - **C.（✅ 正解）** 結合 CloudWatch GenAI 可觀測性（即時指標/儀表板/警示）、Bedrock Model Evaluations（固定資料集事前評估）與自訂漂移指標發布至 CloudWatch，完整且現代化地滿足所有需求。
  - **D.** S3 + Athena 每週查詢屬於離線滯後分析，無法提供即時告警；僅依最低 token 價格選模型更忽略了品質與安全需求。

---

## 第 48 題｜複選題（選 2 項）
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某區域大眾運輸管理局的 ML 平台團隊使用 GitHub 原始碼儲存庫與 AWS CodePipeline 來發布票價需求預測模型。該團隊希望在開發、測試與正式環境中可重複地佈建 Amazon SageMaker AI 端點運算資源。另一個獨立的 AWS Step Functions 工作流程將在模型核准步驟後更新該端點。該工作流程必須在無需手動編輯或硬編碼（hard-coded）數值的情況下，接收運算堆疊（compute stack）所建立的端點數值。

ML 工程師應採取哪兩項行動以滿足這些需求？

<details>
<summary>查看英文原題</summary>

A regional public transit authority's ML platform team uses a GitHub source repository and AWS CodePipeline to release a fare-demand forecasting model. The team wants repeatable provisioning of Amazon SageMaker AI endpoint compute across development, test, and production. A separate AWS Step Functions workflow will update the endpoint after a model approval step. The workflow must receive the endpoint values that the compute stack creates without manual edits or hard-coded values.

Which TWO actions should the ML engineer take to meet these requirements?

</details>

### 選項
- **A.** 使用 CloudFormation 佈建 SageMaker 模型、端點組態與端點，並在端點組態中設定正式變體（production variant）容量。 ✅ **[正確答案]**
- **B.** 透過管線筆記本腳本建立 SageMaker 端點，並在每次環境發布時將端點名稱寫入工作流程定義中。
- **C.** 設定 Step Functions 工作流程來呼叫 SageMaker AI 操作，並省略用於可重複端點資源佈建的基礎設施範本。
- **D.** 從運算堆疊匯出（Export）端點數值，並使用 CloudFormation 跨堆疊參考（cross-stack references）將其匯入 Step Functions 堆疊。 ✅ **[正確答案]**
- **E.** 透過 Amazon SQS 佇列傳送端點名稱，並設定 CloudFormation 範本在建立工作流程堆疊資源時消費該佇列。

### 正確答案與中文解析
**正確答案**：`A, D`

為了實現可重複的 ML 部署，應將佈建的推論資源保留在基礎設施範本中，而非以手動方式、透過筆記本或臨時管線腳本建立。在 SageMaker AI 中，模型、端點組態與端點是彼此獨立的部署資源；其中端點組態是定義正式變體容量的位置。SageMaker 部署概覽討論了包含基礎設施即程式碼在內的自動化資源管理部署方式，請見 SageMaker AI deployment overview [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html]。

當兩個 CloudFormation 堆疊必須互相傳遞資訊時，應在產出堆疊中使用匯出輸出（exported outputs），並在消費堆疊中使用 `Fn::ImportValue`。這種模式讓 Step Functions 工作流程堆疊能夠接收來自運算堆疊的端點名稱、ARN 或相關數值，而無需硬編碼識別碼。AWS 在 CloudFormation cross-stack references [https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/walkthrough-crossstackref.html] 中詳細說明了此跨堆疊參考模式。

Step Functions 適合用來編排部署工作流程周邊的任務，例如協調模型核准、端點更新步驟以及 SageMaker 操作前後的檢查。工作流程本身也可作為基礎設施即程式碼進行管理，且 Step Functions 為 SageMaker AI 操作提供最佳化整合，詳見 Step Functions integration with SageMaker AI [https://docs.aws.amazon.com/step-functions/latest/dg/connect-sagemaker.html] 與 Step Functions workflow development [https://docs.aws.amazon.com/step-functions/latest/dg/developing-workflows.html]。其他選項中的反模式不是以手動腳本取代可重複範本，就是誤將訊息佇列當作堆疊輸出與匯入的替代方案。

**各選項官方回饋（中文）**：
- **A.** 此行動將 SageMaker 託管資源視為基礎設施即程式碼（IaC），支援跨環境一致且可重複的部署。端點組態（endpoint configuration）正是正式變體定義託管模型容量（如執行個體類型與初始容量）的位置。
- **B.** 筆記本腳本雖可呼叫 AWS API，但它會將佈建轉移至指令式且需手動維護的程式碼，而非可重複的基礎設施範本。在每次發布時重寫工作流程定義以填入產生的端點名稱，會增加組態漂移（drift）風險，且無法提供乾淨的堆疊間通訊。
- **C.** Step Functions 可以編排 SageMaker 操作，但此行動無法滿足跨環境可重複佈建端點運算資源的需求。它也沒有提供受控方式讓運算堆疊與工作流程堆疊共享端點數值。
- **D.** 此行動讓工作流程堆疊能使用由運算堆疊建立的數值，而無需複製名稱或硬編碼識別碼。CloudFormation 的輸出（Outputs）與匯入（Imports）正是專為獨立管理之堆疊間的受控通訊而設計。
- **E.** Amazon SQS 適用於解耦的應用程式訊息傳遞，並非用於 CloudFormation 堆疊間的原生參數交換。CloudFormation 範本無法在建立堆疊期間直接消費佇列訊息以取得另一個堆疊的資源識別碼。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查使用 IaC（AWS CloudFormation）跨環境可重複佈建 SageMaker 端點，以及多堆疊間安全傳遞資源參數的架構模式。關鍵需求為：以範本統一管理端點運算資源，並在不手動編輯或硬編碼的情況下將端點資訊傳給 Step Functions 堆疊。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 使用 CloudFormation 宣告式佈建 SageMaker Model、Endpoint Config（含變體容量）與 Endpoint，可確保跨環境一致且可重複的 IaC 部署，符合需求。
  - **B.** 透過筆記本腳本建立端點並動態改寫工作流程定義屬於指令式作法，容易產生環境漂移且維護困難，不適用。
  - **C.** 僅用 Step Functions 呼叫 API 而省略 IaC 範本，無法達成可重複的基礎設施佈建與堆疊間參數共享，不適用。
  - **D.（✅ 正解）** CloudFormation Cross-stack References（Export 搭配 Fn::ImportValue）專用於安全地在獨立堆疊間共享資源名稱與 ARN，完全免除硬編碼，符合需求。
  - **E.** Amazon SQS 是應用程式非同步訊息佇列，CloudFormation 範本無法在部署時原生消費 SQS 訊息來取得參數，屬於錯誤用法。

---

## 第 49 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
某生醫影像實驗室的 ML 工程團隊託管了一個用於分析高解析度顯微影像封包的模型。由於酬載（payloads）龐大，每次推論請求可能需要數分鐘才能完成。研究人員全天都會提交作業且可以等待結果，但團隊希望在流量尖峰期間仍能正常接收請求並加以處理，同時不需要自行維護客製化的佇列層（queueing layer）。

哪種推論策略能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A biomedical imaging lab's ML engineering team hosts a model that analyzes high-resolution microscopy image bundles. Each inference request can take several minutes because the payloads are large. Researchers submit jobs throughout the day and can wait for the result, but the team wants requests to be accepted during traffic spikes and processed without maintaining a custom queueing layer.

Which inference strategy will meet these requirements?

</details>

### 選項
- **A.** 針對提交的作業執行排程的 Amazon SageMaker AI 批次轉換（batch transform）作業。
- **B.** 將模型部署至 Amazon SageMaker AI 無伺服器推論（Serverless Inference）。
- **C.** 將模型部署至 Amazon SageMaker AI 即時推論（real-time inference）端點。
- **D.** 將模型部署至 Amazon SageMaker AI 非同步推論（asynchronous inference）端點。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

當應用程式需要託管的請求接收與後續結果擷取，而非立即獲得模型回應時，SageMaker AI 非同步推論（asynchronous inference）是理想選擇。這種服務模式與低延遲端點不同：用戶端提交輸入後，SageMaker AI 會非同步處理請求，應用程式則在處理完成後消費輸出結果。

對此實驗室而言，關鍵取捨在於研究人員可等待數分鐘，因此最佳化互動式延遲的重要性，遠不如在不自行建置 SQS 或應用程式層級佇列的情況下妥善處理大型酬載與不穩定的請求抵達率。即時推論（real-time inference）針對同步、低延遲呼叫最佳化；無伺服器推論（serverless inference）主要適用於流量間歇且可接受冷啟動的情境；批次轉換（batch transform）則適合離線評分大型資料集，但當個別提交的請求應在抵達後盡快開始處理時，其運作方式並不自然。

欲了解更多關於 SageMaker AI 各推論選項的比較，請參閱 Deploy models for inference [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html] 與 SageMaker AI model deployment feature matrix [https://docs.aws.amazon.com/sagemaker/latest/dg/model-deploy-feature-matrix.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項不正確，因為批次轉換適用於對大量資料進行離線推論，而非在單筆請求抵達後盡快處理。相較於託管的非同步端點，排程批次作業會增加等待延遲與額外的編排工作。
- **B.** 此選項不正確，因為無伺服器推論最適合具有閒置期、流量不均且能容忍冷啟動（cold starts）的工作負載。它並不提供針對長時間運行、大酬載作業的託管非同步請求處理模式。
- **C.** 此選項不正確，因為即時推論最適合需要低延遲回應的互動式應用程式。當研究人員不需要立即回應時，耗時數分鐘且酬載龐大的處理任務並不適合使用即時端點。
- **D.** 此選項正確，因為 SageMaker AI 非同步推論專為大酬載、較長處理時間且無需立即回應的工作負載而設計。該託管端點會自動將請求排入佇列並以非同步方式處理，減少自行建置獨立佇列層的需求。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查 Amazon SageMaker AI 四種推論選項的選型比較。核心特徵為「大酬載（high-resolution microscopy bundles）」、「處理時間長達數分鐘」、「可接受等待結果」、「需因應流量尖峰且不自建佇列」，這完全對應 Asynchronous Inference 的設計定位。
- **🔍 各選項用途**：
  - **A.** SageMaker Batch Transform 適合離線批次處理既有大型資料集，不適合全天零散提交且需即時接收並排程處理的單筆請求。
  - **B.** SageMaker Serverless Inference 適合間歇性流量且可容忍冷啟動的輕量推論（有較短的逾時與較小酬載限制），不適合數分鐘大酬載運算。
  - **C.** SageMaker Real-Time Inference 針對低延遲、小酬載、同步互動式請求（逾時限制較短），無法處理耗時數分鐘的大酬載請求。
  - **D.（✅ 正解）** SageMaker Asynchronous Inference 原生內建託管佇列，支援高達 1 GB 的大酬載與長處理時間（最高 1 小時），可平滑吸收流量尖峰且免自建佇列，最符合需求。

---

## 第 50 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某藥品福利管理公司（pharmacy benefits manager）的 ML 團隊正在為一個模型準備訓練資料集，該模型用於將收到的支援電子郵件分類至理賠（claim）、給付範圍（coverage）、事前授權（prior-authorization）與合作藥局網路（pharmacy-network）四個類別。在試辦標註作業中，不同審查人員經常為同一封電子郵件選擇不同類別，且部分審查人員在指南不清楚時會自行推斷標籤。該團隊需要在訓練前提升已標註資料集的語意可信度（semantic trustworthiness），並願意承擔一些額外的標註成本。

哪項行動最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A pharmacy benefits manager's ML team is preparing a training dataset for a model that routes incoming support emails into claim, coverage, prior-authorization, and pharmacy-network categories. In a pilot annotation run, different reviewers often chose different categories for the same email, and some reviewers inferred labels when the guidance was unclear. The team needs to improve the semantic trustworthiness of the labeled dataset before training, while accepting some additional labeling cost.

Which action will best meet these requirements?

</details>

### 選項
- **A.** 增加更多未標註的電子郵件，每封郵件僅指派一名審查人員、立即進行訓練，並捨棄引發審查人員衝突的類別。
- **B.** 提供審查人員附有範例的明確指南、指派重疊審查（overlapping reviews）、裁決衝突，並抽查不確定的標籤。 ✅ **[正確答案]**
- **C.** 使用現有模型預先標註每封電子郵件、不經審查即直接採用標籤，並仰賴正式環境回饋來找出標籤錯誤。
- **D.** 將發生衝突的電子郵件轉交給一名資深審查人員、維持現有指南不變，並在後續項目上略過重疊審查。

### 正確答案與中文解析
**正確答案**：`B`

在監督式學習中，標籤不只是中繼資料，更是模型所學習的目標行為。如果語意相近的支援電子郵件被賦予不同類別，模型就會看到相互矛盾的範例，進而學到不穩定的決策邊界（decision boundaries）。

務實的解決方案是改善標註流程：撰寫無歧義且附有範例的任務說明、在分歧重要的地方安排多名審查人員、整合或裁決相互衝突的標註，並審查不確定或低信心度的案例。這能在可接受的額外時間與標註成本下提升語意可信度，完全契合本情境願意承擔額外成本的條件。

託管標註工作流程可支援這些概念，但核心工程判斷不限於特定服務。SageMaker 文件在 Overview of SageMaker Ground Truth human-in-the-loop labeling [https://docs.aws.amazon.com/sagemaker/latest/dg/sms.html] 中討論了人機協作（human-in-the-loop）標註流程，並在 Annotation consolidation concepts [https://docs.aws.amazon.com/sagemaker/latest/dg/sms-annotation-consolidation.html] 中說明如何整合多筆標註。增加更多原始資料、刪除困難類別、輕信未經審查的模型生成標籤，或在未釐清指南的情況下仰賴單一審查人員，都是無法修正模糊說明與不一致人工判斷的反模式。

**各選項官方回饋（中文）**：
- **A.** 增加資料量無法解決標籤定義不清或審查人員行為不一致的問題。每筆資料僅由單一審查人員標註會掩蓋意見分歧，而捨棄衝突類別會使資料集無法代表真實的正式環境工作負載。
- **B.** 清晰的說明與範例能減少模糊空間，這正是標註不一致的常見主因。多名審查人員可讓意見分歧浮上檯面，而裁決與抽查則有助於防止錯誤或不確定的標籤成為訓練目標。
- **C.** 模型輔助標註唯有在產生的標籤經過驗證時才能加速作業。不經審查就接受標籤會將現有模型的錯誤傳播至訓練集中，在模型重新訓練前尤其危險。
- **D.** 由資深審查人員處理衝突雖可解決部分分歧，但並未解決導致標籤不一致的指南不清問題。對後續項目略過重疊審查，也會移除在標籤進入訓練集前揭露分歧的機制。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查監督式學習的資料標註品質與標註者間一致性（inter-annotator agreement）治理。面對指南模糊與審查者標註衝突，且允許增加適度標註成本，應從「明確指南與範例」、「多人重疊標註」、「衝突裁決」與「低信心樣本抽查」四方面著手。
- **🔍 各選項用途**：
  - **A.** 單純增加資料量與單人標註只會掩蓋並放大標籤雜訊，刪除衝突類別更會破壞業務場景完整性，不適用。
  - **B.（✅ 正解）** 提供含範例的清晰標註指南、多人重疊審查、衝突裁決與抽查（類似 SageMaker Ground Truth 標註整合機制），能從根本提升標籤語意可信度，最符合需求。
  - **C.** 未經人工驗證即直接採用模型預標註結果，會造成錯誤放大與偏差自我強化（feedback loop），屬於資料準備反模式。
  - **D.** 維持模糊指南且取消後續重疊審查，無法解決根因也失去發現標註分歧的機制，無法長期確保品質。

---

## 第 51 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
某市政水務局的 ML 團隊每天會在 Amazon S3 儲存貯體中收到來自幫浦感測器的 CSV 匯出檔。該團隊正在為故障預測模型準備資料。在檔案用於訓練之前，團隊必須檢查必要欄位、缺失值以及可接受的數值範圍。該團隊需要一個可重複、低程式碼（low-code）的驗證流程，並能產生供檢閱的驗證結果。

哪種解決方案能以最少的維運負擔（LEAST operational overhead）滿足這些需求？

<details>
<summary>查看英文原題</summary>

A municipal water utility's ML team receives daily CSV exports from pump sensors in an Amazon S3 bucket. The team is preparing the data for a failure prediction model. Before the files are used for training, the team must check required columns, missing values, and acceptable value ranges. The team wants a repeatable, low-code validation process that produces validation results for review.

Which solution will meet these requirements with the LEAST operational overhead?

</details>

### 選項
- **A.** 在該 S3 字首（prefix）上建立 Amazon Athena 資料表。排程執行 SQL 查詢以計算無效資料列，並根據查詢輸出路由檔案。
- **B.** 建立一個包含自訂驗證程式碼的 SageMaker AI Processing 作業。將摘要指標寫入 S3，並根據這些指標路由檔案。
- **C.** 為該 S3 字首建立 AWS Glue 爬蟲程式（crawler）。當欄位類型變更時，使用 Data Catalog 結構描述版本（schema versions）來拒絕檔案。
- **D.** 建立一個 AWS Glue DataBrew 資料集與規則集（ruleset）。針對每次 S3 匯出執行分析作業（profile job），並根據驗證報告路由檔案。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

當團隊需要針對 Amazon S3 等來源中的資料集進行視覺化、可重複的資料準備與驗證時，AWS Glue DataBrew 是非常合適的選擇。DataBrew 分析作業（profile jobs）可以驗證資料品質規則並產生報告，協助工程師判斷資料是否已準備好進入下游 ML 準備流程，或是記錄需要修正。

核心觀念在於資料品質驗證應在訓練資料進入模型管線之前執行。檢查必要欄位、缺失值與數值範圍，有助於防止結構無效或語意不可靠的記錄教導模型錯誤的行為。

Athena 適合對 S3 進行臨時或排程 SQL 分析（特別是搭配 AWS Glue Data Catalog 時），但它會將驗證設計與報告的負擔轉嫁到自訂 SQL 上。Glue 爬蟲程式有助於結構描述探索與目錄更新，但結構描述探索並不等同於驗證資料列層級的品質規則。自訂 SageMaker AI Processing 作業雖具彈性，但會增加程式碼撰寫、封裝、測試與維護工作，而低程式碼的 DataBrew 工作流程正可避免這些負擔。

欲了解更多資訊，請參閱 Validating data quality rules with AWS Glue DataBrew profile jobs [https://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules.html] 與 AWS Glue Data Quality overview [https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html]。

**各選項官方回饋（中文）**：
- **A.** Athena 可以查詢 S3 中的資料並用於對結構化檔案撰寫自訂檢查。然而，這種方式需要團隊自行維護 SQL 驗證邏輯，且無法提供與 DataBrew 相同的低程式碼分析（profiling）與驗證工作流程。
- **B.** SageMaker AI Processing 作業可以大規模執行自訂資料驗證程式碼。然而，此選項需要團隊建置並維護驗證邏輯，因此不符合低程式碼與最少維運負擔的需求。
- **C.** Glue 爬蟲程式可以探索結構描述並更新 AWS Glue Data Catalog 中的資料表定義。但爬蟲程式並非完整的資料品質驗證流程，無法檢查訓練資料中的必要數值、缺失值與可接受範圍。
- **D.** 此選項正確，因為 AWS Glue DataBrew 提供視覺化的資料準備工作流程，並透過分析作業（profile jobs）支援資料品質規則。團隊無需撰寫自訂驗證程式碼，即可重複驗證 S3 資料集並檢閱驗證結果。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查訓練前資料品質驗證的無伺服器與低程式碼選型。核心需求是針對每日 S3 CSV 檢查必要欄位、缺失值與數值範圍，產出驗證報告，且強調「可重複、低程式碼（low-code）、最少維運負擔」。
- **🔍 各選項用途**：
  - **A.** Amazon Athena 適合無伺服器 SQL 查詢，但需要自行撰寫與維護複雜的 SQL 驗證規則與報告邏輯，維運負擔較高。
  - **B.** SageMaker AI Processing 適合高度客製化的程式化資料處理與驗證，但需要自行開發、封裝與維護程式碼，不符合低程式碼要求。
  - **C.** AWS Glue Crawler 僅用於自動探索資料結構描述（schema）並更新 Data Catalog，無法執行缺失值或數值範圍等資料列層級的品質驗證。
  - **D.（✅ 正解）** AWS Glue DataBrew 提供視覺化低程式碼介面，可透過 Ruleset 與 Profile Job 重複驗證欄位、缺失值與範圍並產出驗證報告，最符合需求。

---

## 第 52 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
某家電製造商的 AI 工程團隊正在 Amazon Bedrock 上打造一個客戶支援助理。該助理必須根據儲存在 Amazon S3 中且每週更新的產品手冊與保固文件來回答問題。該團隊希望回答內容能使用最新的文件資訊而無需重新訓練基礎模型，同時希望將客製化檢索程式碼（custom retrieval code）降至最低。

哪種解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A home appliance manufacturer's AI engineering team is building a customer support assistant on Amazon Bedrock. The assistant must answer questions from product manuals and warranty documents that are stored in Amazon S3 and updated every week. The team wants the answers to use current document content without retraining the foundation model, and the team wants to minimize custom retrieval code.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 將所有產品手冊與保固條款附加到每個使用者提示詞中，並以完整文件上下文叫用 FM。
- **B.** 建置一個客製化的向量資料庫工作流程，負責將文件轉換為嵌入向量、執行相似度搜尋，並在提示詞中夾帶檢索到的區塊（chunks）來呼叫 FM。
- **C.** 在每次文件更新後於文件上微調一個 Amazon Bedrock 自訂模型，並在不使用檢索上下文的情況下直接叫用微調後的模型。
- **D.** 使用 Amazon Bedrock Knowledge Bases 來擷取（ingest）文件、儲存嵌入向量、檢索相關區塊，並在執行階段增強 FM 提示詞。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

檢索增強生成（Retrieval Augmented Generation，RAG）專為 FM 需要存取外部且持續變動的知識、而又不想將所有知識硬塞進模型權重中的情境而設計。典型流程為：對文件進行前處理、建立嵌入向量、將其儲存於可搜尋的索引中、針對使用者查詢檢索相關區塊，並在生成回應前將這些區塊加入提示詞中。

Amazon Bedrock Knowledge Bases 為 Bedrock 應用程式提供了實作此模式的託管方式。該服務會自動處理大部分的資料擷取（ingestion）與檢索工作流程，因此完全符合在減少客製化檢索程式碼的同時，讓文件更新獨立於模型重新訓練之外的需求。Bedrock 文件在 How Amazon Bedrock Knowledge Bases works [https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html] 中說明了知識庫如何支援 RAG 流程，並在 Knowledge bases for Amazon Bedrock [https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html] 中提供了完整概覽。

當團隊需要對索引建立、排序、基礎設施或檢索邏輯擁有高度客製化控制權時，自建向量資料庫可能合適，但這種控制權伴隨著維運責任。微調適合用來調整模型行為或特定任務表現，但並非讓每週更新的產品文件保持最新狀態的最務實方式。將所有文件全數塞入每個請求的提示詞中（prompt-stuffing），也與控制 token 使用量及僅索引檢索所需內容的成本最佳化指引相牴觸。

**各選項官方回饋（中文）**：
- **A.** 將所有可用文件塞入每個提示詞是 RAG 工作負載的反模式。這種作法會增加 token 使用量、可能超出實務上的上下文視窗限制，且無法只挑選與使用者問題相關的內容。
- **B.** 此選項描述了一種有效的 RAG 架構模式，但需要團隊自行建置與維運更多檢索元件。由於題目要求將客製化檢索程式碼降至最低，託管知識庫（managed knowledge base）模式會是更合適的選擇。
- **C.** 微調（Fine-tuning）並非頻繁變動之參考內容的主要適用模式。每當出現新手冊或保固條款時模型就必須重複更新，且直接叫用也無法在執行階段檢索最新的外部上下文。
- **D.** 此選項採用託管的 RAG 模式，將外部知識保存在基礎模型之外，並在推論時檢索相關內容。這避免了在手冊或保固文件變更時重新訓練模型，同時大幅減少團隊必須維護的客製化檢索編排程式碼。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題考查檢索增強生成（RAG）與微調的架構取捨及全託管服務選型。核心需求是讓支援助理存取「每週更新的 S3 文件」、避免重新訓練模型，並「將客製化檢索程式碼降至最低」。
- **🔍 各選項用途**：
  - **A.** 將全部文件塞入提示詞（Prompt Stuffing）會導致高昂的 token 成本、容易超出上下文長度上限且引入大量無關雜訊，不適用。
  - **B.** 自建向量資料庫與檢索管線雖能實現 RAG，但需要撰寫與維運大量切塊、嵌入與查詢程式碼，不符合最小化客製化檢索程式碼的要求。
  - **C.** 模型微調（Fine-tuning）適合調整語氣、格式或特定領域任務能力，不適合頻繁更新的知識庫內容，且違反不重新訓練模型的要求。
  - **D.（✅ 正解）** Amazon Bedrock Knowledge Bases 提供端對端全託管 RAG 工作流程，自動從 S3 同步文件、切塊向量化並於推論時檢索增強，大幅減少客製化程式碼，最符合需求。

---

## 第 53 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家專業保險公司的理賠分析團隊每週收到數千通理賠申請人的錄音通話。團隊需要將語音內容轉換為可搜尋的文字，以便下游分析作業能夠分類理賠主題並識別後續行動。團隊希望使用託管的 AWS AI 服務，並將自訂 ML 開發降至最低。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A specialty insurance carrier's claims analytics team receives thousands of recorded claimant calls each week. The team needs to create searchable text from the spoken content so that downstream analytics jobs can classify claim topics and identify follow-up actions. The team wants to use a managed AWS AI service with the least custom ML development.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 使用 Amazon Comprehend 從錄音通話中擷取情緒，然後將偵測到的洞察建立索引以供搜尋和分析。
- **B.** 使用 Amazon Textract 從錄音通話中擷取書面文字，然後將擷取的文字建立索引以供搜尋和分析。
- **C.** 使用 Amazon Rekognition 偵測錄音通話中的物件，然後將偵測到的標籤建立索引以供搜尋和分析。
- **D.** 使用 Amazon Transcribe 將錄音通話轉換為文字，然後將產生的文字建立索引以供搜尋和分析。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

針對此工作負載，首要任務是將語音音訊轉換為文字。Amazon Transcribe 專為自動語音辨識而設計，支援批次與串流使用案例，因此它是為後續分析準備通話音訊的託管服務。取得文字後，其他工具即可分類主題、搜尋內容或執行進一步的自然語言分析。

Amazon Comprehend 在文字產生後非常有用，因為它可以分析文字中的實體、關鍵片語、情緒和 PII 等洞察，如 Amazon Comprehend 洞察文件所述 [https://docs.aws.amazon.com/comprehend/latest/dg/concepts-insights.html]。Amazon Textract 用於從文件而非音訊中擷取文字與結構化資訊，而 Amazon Rekognition 用於影像與影片分析，而非語音轉文字處理。思考框架是先將輸入模態（modality）對應到 AI 服務：音訊對應 Transcribe，文件對應 Textract，影像或影片對應 Rekognition，既有的文字則對應 Comprehend。如需了解此音訊轉文字服務的更多資訊，請參閱 Amazon Transcribe 開發人員指南概觀 [https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html]。

**各選項官方回饋（中文）**：
- **A.** Amazon Comprehend 提供針對文字的自然語言處理（NLP），例如情緒、實體和關鍵片語。它無法直接將音訊錄音轉換為文字，因此仍需先使用其他服務。
- **B.** Amazon Textract 從文件（例如表單和表格）中擷取文字和結構化資料。錄音通話屬於音訊輸入，而非文件影像或 PDF，因此 Textract 不符合主要需求。
- **C.** Amazon Rekognition 分析影像和影片的視覺內容，例如物件、場景、文字和臉部。它不是從通話錄音的語音音訊產生文字的正確服務。
- **D.** Amazon Transcribe 是用於自動語音辨識（ASR）的託管 AWS AI 服務。它能將音訊轉換為文字，進而供下游的搜尋、分類或 NLP 工作流程使用。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於依據資料輸入模態（Modality）選擇對應的託管 AWS AI 服務。情境要求將數千通「錄音通話（語音）」轉為可搜尋文字以供下游分類分析，且必須以最少自訂 ML 開發達成，因此應優先選擇自動語音辨識（ASR）服務。
- **🔍 各選項用途**：
  - **A.** Amazon Comprehend 用於針對既有的文字進行自然語言處理（情緒、實體、關鍵片語分析）。因為它無法直接處理音訊檔，無法滿足第一步語音轉文字的需求，故不適用。
  - **B.** Amazon Textract 用於從掃描文件、PDF、表單與表格中擷取文字與結構化資料。由於本題輸入為語音通話而非文件影像，故不適用。
  - **C.** Amazon Rekognition 用於影像與影片的電腦視覺分析（物件偵測、臉部辨識、場景標籤）。它不具備語音轉文字能力，故不適用。
  - **D.（✅ 正解）** Amazon Transcribe 是全託管的自動語音辨識（ASR）服務，能直接將批次或串流音訊轉換為文字。它完全符合將錄音轉為可搜尋文字且無需自訂 ML 開發的需求，為最佳解。

---

## 第 54 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家精準農業合作社的 ML 團隊在 Amazon SageMaker AI 中訓練了一個作物病害影像分類器。現場技術人員將在不定期的實地訪視期間使用 Web 應用程式請求預測。流量難以預測且包含長時間的閒置期。團隊希望在沒有請求時避免為佈建的推論執行個體付費。使用者可以容忍偶爾的啟動延遲，但需要來自 Web 應用程式的線上預測。

哪個部署目標最能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A precision agriculture cooperative's ML team trained a crop disease image classifier in Amazon SageMaker AI. Field technicians will use a web app to request predictions during occasional site visits. Traffic is unpredictable and includes long idle periods. The team wants to avoid paying for provisioned inference instances when there are no requests. Users can tolerate an occasional startup delay, but they need online predictions from the web app.

Which deployment target best meets these requirements?

</details>

### 選項
- **A.** 將模型部署到具備自動擴展（autoscaling）的 SageMaker 即時端點（real-time endpoint）。
- **B.** 為每個技術人員的請求設定 SageMaker Asynchronous Inference。
- **C.** 將模型部署在 Amazon SageMaker Serverless Inference 上。 ✅ **[正確答案]**
- **D.** 在每次實地訪視後，以 SageMaker batch transform 作業執行模型。

### 正確答案與中文解析
**正確答案**：`C`

選擇 SageMaker AI 部署目標的關鍵在於讓推論行為符合工作負載型態。當應用程式需要持續低延遲且能合理支撐隨時待命的託管容量時，即時端點（Real-time endpoints）非常合適。當請求量呈間歇性、流量不均勻，且應用程式能容忍偶爾的冷啟動（cold-start）延遲時，Serverless Inference 則是更好的選擇。

在此情境中，關鍵的權衡在於「閒置期間的成本」與「最低延遲」之間。由於技術人員僅在不定期訪視時使用該應用程式，維持隨時佈建的端點容量會造成浪費。SageMaker Serverless Inference 讓團隊能夠提供線上預測，同時避免持續佈建執行個體。

Batch transform 與 Asynchronous Inference 解決的是不同的問題。Batch transform 用於對已儲存資料集進行離線預測，而非請求當下的 Web 應用程式推論。Asynchronous Inference 適用於佇列工作、大型 payload 或耗時較長的推論，對於能直接使用無伺服器線上推論的互動式應用程式來說，並不是最簡潔的選擇。如需更多資訊，請參閱 SageMaker AI 推論部署選項 [https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html]。

**各選項官方回饋（中文）**：
- **A.** 即時端點適用於需要持續低延遲的互動式工作負載。然而，這項選擇較不符合在長時間閒置期間避免支付佈建推論執行個體費用的需求，特別是在可接受偶爾啟動延遲的情況下。
- **B.** Asynchronous Inference 會將請求排入佇列，適用於處理時間較長或承載資料（payload）較大的情況。本情境描述的是來自 Web 應用程式的不定期線上預測，與無伺服器線上端點相比，排隊的非同步模式增加了不必要的複雜性。
- **C.** 此選項正確，因為 SageMaker Serverless Inference 專為具有閒置期與不均勻流量模式的工作負載而設計。它支援線上推論，無需團隊管理或為持續佈建的端點執行個體付費，且非常適合可接受偶爾啟動延遲的情境。
- **D.** Batch transform 適用於對已儲存資料進行批次處理的離線預測作業。它無法在請求當下直接為技術人員的 Web 應用程式提供線上預測。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為根據流量型態與延遲/成本權衡，選擇合適的 Amazon SageMaker AI 推論部署選項。情境關鍵條件包括：Web 應用程式需要「線上預測」、流量不可預測且有「長時間閒置期」、不想在閒置時付費，且「可容忍偶爾的啟動延遲（冷啟動）」。
- **🔍 各選項用途**：
  - **A.** SageMaker Real-time endpoint 提供持續低延遲的同步線上推論。但即使搭配 autoscaling，至少仍需維持佈建的執行個體運行，無法在閒置期完全避免執行個體費用，故不適用。
  - **B.** SageMaker Asynchronous Inference 透過佇列處理大型 payload（最大 1 GB）或長處理時間的推論請求，且閒置時可縮減至 0。但它偏向非同步輪詢/通知架構，對一般互動式 Web 線上預測反而增加複雜度，故非最佳選擇。
  - **C.（✅ 正解）** Amazon SageMaker Serverless Inference 按實際推論運算量與時間計費，閒置時不需為佈建執行個體付費，支援線上推論並帶有冷啟動特性。完全符合本題的間歇性流量與成本最佳化需求，為正解。
  - **D.** SageMaker Batch Transform 用於對儲存在 S3 中的整個資料集進行離線批次預測。它無法滿足 Web 應用程式即時請求線上預測的需求，故不適用。

---

## 第 55 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家線上教育市集的 ML 平台團隊為不同的租戶學校託管了 40 個推薦模型。這些模型是使用相同的 ML 框架建置，並使用相同的服務映像檔（serving image）。每個請求必須僅叫用對應請求租戶的模型，且每個租戶的流量都是間歇性的。團隊希望在保持即時推論可用的同時，減少閒置的端點容量。

哪個部署策略能以最具成本效益的方式滿足這些需求？

<details>
<summary>查看英文原題</summary>

An online education marketplace's ML platform team hosts 40 recommendation models for different tenant schools. The models were built with the same ML framework and use the same serving image. Each request must invoke only the model for the requesting tenant, and traffic for each tenant is intermittent. The team wants to reduce idle endpoint capacity while keeping real-time inference available.

Which deployment strategy will meet these requirements MOST cost-effectively?

</details>

### 選項
- **A.** 設定 SageMaker AI multi-container endpoint，為每個租戶模型配置獨立的服務容器。
- **B.** 設定 SageMaker AI inference pipeline，依序串聯叫用各租戶的推薦模型。
- **C.** 設定 SageMaker AI multi-model endpoint，讓所有租戶模型共用同一個服務容器。 ✅ **[正確答案]**
- **D.** 為各租戶設定獨立的 SageMaker AI 即時端點，並使用 SageMaker Pipelines 編排部署流程。

### 正確答案與中文解析
**正確答案**：`C`

當許多模型共用相同的推論容器，且每次請求僅選擇其中一個模型時，SageMaker AI multi-model endpoint 是最佳選擇。其核心概念是為相關模型提供共用託管：端點運算資源會在多個模型之間重複使用，而不必為每個租戶單獨佈建，這能大幅減少間歇性工作負載的閒置容量。

Multi-container endpoint 解決的是不同的問題。它適用於單一端點必須託管多個容器的情況，例如模型使用了不同的框架或服務邏輯。當所有模型都已經能使用同一個服務映像檔時，使用獨立容器通常只會帶來額外的維運負擔，而非最具成本效益的策略。

Inference pipeline 同樣不適用，因為它是一種循序組合模式，主要用於前處理、模型推論、後處理等各階段依序傳遞資料的工作流程。不同租戶的推薦模型是彼此獨立的選項，而非單一推論路徑中的連續階段。

SageMaker Pipelines 可以自動化 ML 建置、測試、註冊與部署工作流程，但它本身並不會改變執行階段的託管模式或整合端點容量。相關工作流程編排概念，請參閱 Amazon SageMaker AI 工作流程編排選項 [https://docs.aws.amazon.com/sagemaker/latest/dg/workflows.html] 與 Amazon SageMaker Pipelines [https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項不正確，因為 multi-container endpoints 適用於需要不同容器的情況，例如使用不同框架或服務堆疊的模型。本情境指出所有模型皆使用相同的框架與服務映像檔，因此獨立容器只會增加不必要的複雜度，無法最有效解決閒置容量問題。
- **B.** 此選項不正確，因為 inference pipeline 專為循序處理而設計，其中一個容器的輸出會成為下一個容器的輸入。本題需求是每個請求僅叫用一個特定租戶的模型，而非將各租戶模型串聯起來。
- **C.** 此選項正確，因為 multi-model endpoint 能在共用的端點基礎設施上託管多個使用相同服務容器的模型。它非常適合許多獨立叫用且流量呈間歇性的模型，因為相較於每個模型維護一個端點，這種方式能顯著提升資源利用率。
- **D.** 此選項不正確，因為獨立端點會為每個租戶模型保留專屬容量，這正是團隊想要避免的成本模式。SageMaker Pipelines 可以編排 ML 工作流程，但僅靠部署編排並無法整合推論容量。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於區分 SageMaker AI 多模型託管策略（Multi-model endpoint vs. Multi-container endpoint vs. Inference pipeline）。情境具備四個關鍵特徵：40 個租戶模型、「相同框架與相同服務映像檔」、每次請求「只叫用單一租戶模型」、流量間歇性，目標是最大化成本效益並減少閒置容量。
- **🔍 各選項用途**：
  - **A.** SageMaker Multi-container endpoint 用於在同一端點上託管多個「不同容器」（例如不同框架或不同預處理堆疊）並支援直接叫用單一容器。由於本題 40 個模型共用相同映像檔，建立多個容器反而沒必要且受限於容器數量上限，故不適用。
  - **B.** SageMaker Inference pipeline 用於將多個容器串聯執行（例如前處理 → 推論 → 後處理）。本題只需針對單一租戶獨立叫用對應模型，不需要串聯所有租戶模型，故不適用。
  - **C.（✅ 正解）** SageMaker Multi-model endpoint（MME）使用單一共用服務容器，在共用基礎設施上動態載入與託管大量同質模型。完全符合相同框架/映像檔、獨立叫用與減少間歇流量閒置容量的需求，為最具成本效益的方案。
  - **D.** 獨立即時端點會為 40 個模型各自維持專屬運算資源，造成嚴重閒置浪費；SageMaker Pipelines 則是用於 CI/CD 與工作流程自動化編排，無法解決推論端點資源整合問題，故不適用。

---

## 第 56 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家法律科技公司的 ML 平台團隊將生成式 AI 應用程式的原始碼、Amazon Bedrock 提示範本（prompt templates）以及固定的提示評估資料集儲存在 GitHub 中。團隊需要一個 AWS 託管的工作流程，能在變更合併時自動啟動、建置套件、執行品質門檻迴歸測試、佈建任何已變更的 AWS 資源，並僅在測試通過時才進行部署。團隊希望將自訂編排程式碼降至最低。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A legal technology firm's ML platform team stores a generative AI application's source code, Amazon Bedrock prompt templates, and a fixed prompt evaluation dataset in GitHub. The team wants an AWS managed workflow that starts when changes are merged, builds the package, runs quality-threshold regression tests, provisions any changed AWS resources, and deploys only if the tests pass. The team wants to minimize custom orchestration code.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 以 GitHub 儲存庫作為來源設定 CodeDeploy。使用 AppSpec 生命週期掛鉤（lifecycle hooks）進行提示評估，並在部署成功後啟動資源佈建。
- **B.** 使用 Amazon S3 來源動作設定 CodePipeline，以讀取上傳的儲存庫封存檔。在部署後新增 CodeBuild 評估，並在建置回報成功時升級上傳的檔案。
- **C.** 使用 GitHub webhook 與單一 buildspec 設定 CodeBuild。將建置、評估、佈建與正式環境部署指令全部放在同一個建置專案中，並在 Shell 指令碼中管理品質閘門。
- **D.** 透過 AWS CodeConnections 設定具備 GitHub 來源動作的 CodePipeline。新增 CodeBuild 動作來執行建置與評估，並在測試通過後執行佈建與部署動作。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

當交付工作流程必須依序經過來源、建置、測試、佈建與部署等階段時，AWS CodePipeline 是最適合的編排層。使用 AWS CodeConnections 的來源動作可讓管道直接與 GitHub 整合，而無需自行建置儲存庫輪詢或檔案上傳流程。

AWS CodeBuild 非常適合此工作流程中的建置與評估階段，因為建置專案可透過 buildspec.yml 執行指令，包括針對固定評估資料集執行提示迴歸測試。針對生成式 AI 工作負載，這些測試通常應依據品質準則與門檻來評估回應，而非要求完全一致的文字比對，因為基礎模型（FM）的輸出在每次執行間可能有所變動。

將所有 CI/CD 行為塞進單一 CodeBuild 專案對此需求而言是反模式（anti-pattern），因為這會讓 Shell 指令碼變成管道控制器，並降低階段層級的可見度。當發布必須在升級至正式環境前被阻擋時，在 CodeDeploy 部署期間或部署後才執行提示評估也為時已晚。如需更多資訊，請參閱 AWS CodePipeline 管道 [https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html]、CodePipeline 連線 [https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines-connections.html] 以及 CodeBuild buildspec 參考 [https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html]。

**各選項官方回饋（中文）**：
- **A.** CodeDeploy 管理應用程式部署，但並非負責完整來源、建置、測試、佈建與部署工作流程的編排層。AppSpec 生命週期掛鉤屬於部署流程的一部分，將其用於品質閘門會在過晚的階段才評估變更，不符合題目要求。
- **B.** 使用上傳的儲存庫封存檔會額外增加獨立的打包與上傳流程，而非直接連接到 GitHub 來源。此外，在部署之後才執行評估，也違反了必須先通過迴歸測試才能部署的需求。
- **C.** CodeBuild 可以執行建置與測試指令，且 webhook 能透過 GitHub 變更觸發建置。然而，將佈建、部署與品質閘門全數塞入單一建置專案中，會產生大量自訂編排邏輯，而非使用具備明確階段的託管管道。
- **D.** 此解決方案採用託管的 CI/CD 編排服務，依序執行來源、建置、測試、佈建與部署階段。AWS CodeConnections 提供與 GitHub 的託管連線，而 CodeBuild 可執行迴歸測試指令，以決定管道是否應繼續推進。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是為生成式 AI 應用程式（含原始碼、Bedrock 提示範本與評估資料集）設計標準的 AWS 託管 CI/CD 管道。關鍵需求為：直接從 GitHub 合併觸發、依序執行建置與品質門檻測試、測試通過才佈建資源與部署，且「最小化自訂編排程式碼」。
- **🔍 各選項用途**：
  - **A.** AWS CodeDeploy 專注於應用程式部署自動化，AppSpec hooks 用於部署生命週期控制。它不負責端對端 CI/CD 階段編排，且在部署階段才評估與佈建資源的順序錯誤，故不適用。
  - **B.** 以 S3 封存檔作為 CodePipeline 來源會增加多餘的上傳流程，無法直接整合 GitHub；且將 CodeBuild 評估放在部署之後，違反了「測試通過才部署」的品質閘門要求，故不適用。
  - **C.** AWS CodeBuild 是託管建置與測試服務，但不適合作為完整的端對端管道編排器。把佈建、部署與閘門寫在單一 buildspec 的 Shell 指令碼中，違反了最小化自訂編排程式碼的要求，故不適用。
  - **D.（✅ 正解）** AWS CodePipeline 負責多階段工作流程編排，AWS CodeConnections 提供託管的 GitHub 整合，CodeBuild 執行建置與提示迴歸測試，通過後再進入佈建與部署階段。完全符合託管、有序且低自訂編排的需求，為正解。

---

## 第 57 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家旅遊預訂聯盟的 AI 平台團隊在 Amazon Bedrock 上營運一個行程規劃代理程式（agent）。該代理程式在單一使用者工作階段中會呼叫基礎模型、檢索背景資訊，並叫用外部預訂工具。在一次新版本發布後，每月支出大幅增加，團隊需要找出是哪些執行階段模式導致成本上升，例如重複叫用、過長提示、高輸出 Token 使用量、錯誤以及工具重試。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A travel booking consortium's AI platform team operates a trip-planning agent on Amazon Bedrock. The agent calls foundation models, retrieves context, and invokes external booking tools during a single user session. Monthly spend increased after a new release, and the team needs to identify which runtime patterns are driving the increase, such as repeated invocations, long prompts, high output token usage, errors, and tool retries.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 為該代理程式設定 CloudWatch 生成式 AI 可觀測性（generative AI observability），並檢視 Token、叫用次數、延遲、錯誤與工具呼叫模式。 ✅ **[正確答案]**
- **B.** 在每次代理程式請求前呼叫 CountTokens，並將估算結果儲存到 DynamoDB 中，以供後續趨勢分析與提示預算強制執行。
- **C.** 為該帳戶設定 CloudTrail Insights，並檢視異常的管理寫入活動、API 變更、服務配額模式與維護空窗。
- **D.** 在每次發布後執行 Amazon Bedrock Model Evaluations，並比較品質、安全性、毒性、穩健性、偏差與 F1 分數。

### 正確答案與中文解析
**正確答案**：`A`

代理程式（Agent）工作負載需要執行階段的可觀測性，因為單一使用者請求可能會展開成多次基礎模型呼叫、檢索作業、工具叫用與重試。僅監控應用程式入口點可能會掩蓋真正的成本驅動因素，特別是當代理程式在工具之間陷入迴圈、檢索過多背景資訊或產生過長回應時。

CloudWatch 生成式 AI 可觀測性（generative AI observability）是最合適的方案，因為它為營運團隊提供代理程式行為的正式環境視圖，包含叫用次數、延遲、錯誤、節流（throttling）、Token 使用量與相關工作流程活動等訊號。目標不只是知道成本增加，而是找出導致增加的模式，讓團隊能夠調整提示、路由、工具重試行為、上下文大小或模型選擇。

CloudTrail 與 CloudTrail Insights 專為稽核與異常管理 API 活動而設計，不適合用來衡量代理程式執行階段的消耗。Bedrock Model Evaluations 對於負責任的 AI 與發布驗證很重要，但它們是針對評估提示衡量模型行為，而非正式環境的使用模式。CountTokens 適用於推論前估算，但它只是 Token 效率的一小部分，無法取代端對端的代理程式可觀測性。

如需更多資訊，請參閱 CloudWatch 生成式 AI 可觀測性 [https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/GenAI-observability.html] 與 AgentCore Runtime 可觀測性指標 [https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-runtime-metrics.html]。

**各選項官方回饋（中文）**：
- **A.** 此選項利用執行階段可觀測性來監控能解釋代理程式資源消耗的訊號。代理程式可能會放大成本，因為單一使用者請求可能觸發多次模型呼叫、檢索作業與工具互動，因此 Token 數量、叫用模式、延遲、錯誤與重試正是需要檢視的正確營運訊號。
- **B.** CountTokens 可協助在推論前估算輸入 Token 使用量並支援提示預算控制。但僅靠它本身無法擷取實際的輸出 Token 使用量、工具執行模式、執行階段錯誤、重試、延遲，或請求開始後的完整代理程式工作流程。
- **C.** CloudTrail Insights 適用於偵測異常的管理活動，例如佈建行為變更或寫入 API 呼叫激增。它無法提供解釋代理程式消耗所需的模型 Token 使用量、代理程式工作階段、工具重試與叫用模式等執行階段視圖。
- **D.** Amazon Bedrock Model Evaluations 有助於依據評估資料集與品質或安全性指標來比較模型行為。它們不會監控正式環境中跨代理程式工作階段的資源消耗模式，例如重複的工具呼叫或異常高的輸出 Token 使用量。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點為生成式 AI 代理程式（Agent）的執行階段監控與成本異常診斷。由於單一使用者請求在 Agent 架構中會展開成多步模型推論、檢索與外部工具呼叫，必須透過專屬的執行階段可觀測性工具，追蹤 Token、叫用、錯誤、延遲與工具重試等細部指標。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon CloudWatch generative AI observability 提供針對生成式 AI 與 Agent 執行階段的端對端監控，能直接追蹤輸入/輸出 Token、叫用次數、延遲、錯誤與工具呼叫模式，完全符合定位成本暴增原因的需求，為正解。
  - **B.** CountTokens API 用於在發送推論請求前預估輸入 Token 數量，適合做預算檢查或截斷判斷。但它無法觀測實際生成的輸出 Token、錯誤、工具重試與多步驟代理流程，故不足以解決本題需求。
  - **C.** AWS CloudTrail Insights 用於偵測 AWS 帳戶中異常的控制平面管理 API 活動（如資源佈建異動）。它不追蹤模型推論內容、Token 消耗或 Agent 內部工具重試，故不適用。
  - **D.** Amazon Bedrock Model Evaluations 用於以基準資料集評估模型的品質、安全性、偏差等離線/發布驗證指標。它無法監控正式環境中即時的資源消耗與呼叫迴圈問題，故不適用。

---

## 第 58 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家批發食品經銷商的 AI 工程團隊使用 Amazon Bedrock 將供應商電子郵件分類到少數幾個路由類別中，並回傳 JSON 物件。初步測試顯示基礎模型能夠理解郵件內容，但回應有時會使用類別同義詞和不一致的欄位名稱。團隊擁有不到 200 筆經過審核的範例，希望在考慮模型訓練之前採取最低額外負擔（lowest-overhead）的變更。

團隊應該採取哪項行動？

<details>
<summary>查看英文原題</summary>

A wholesale food distributor's AI engineering team uses Amazon Bedrock to classify supplier emails into a small set of routing categories and return a JSON object. Initial tests show that the foundation model understands the email content, but responses sometimes use category synonyms and inconsistent field names. The team has fewer than 200 reviewed examples and wants the lowest-overhead change before considering model training.

Which action should the team take?

</details>

### 選項
- **A.** 設定具備拒絕主題、內容篩選器與敏感資訊規則的 Bedrock Guardrails 來進行分類。
- **B.** 建立包含類別定義、JSON 輸出規則以及少樣本（few-shot）工單分類範例的提示範本（prompt template）。 ✅ **[正確答案]**
- **C.** 對所選模型套用量化（quantization）與剪枝（pruning），然後將所有供應商電子郵件路由至該較小的模型。
- **D.** 使用已標記的電子郵件範例啟動監督式微調（supervised fine-tuning）作業，然後部署自訂模型以進行分類。

### 正確答案與中文解析
**正確答案**：`B`

當基礎模型已經理解內容，但產生的標籤或格式不一致時，任務專屬的提示工程（prompt engineering）通常是優先嘗試的自訂技術。提示範本可以明確宣告角色、列出唯一有效的類別清單、定義所需的 JSON 欄位，並納入幾個示範應用程式預期輸入與輸出模式的範例。

微調（Fine-tuning）是更強力的自訂方式，但會帶來更多營運工作，因為團隊必須準備訓練資料、執行自訂作業、評估自訂模型並管理其部署。相較之下，提示迭代快速、成本低廉，且容易納入迴歸測試中，在升級前針對正確性、相關性、安全性與特定任務準則進行評分。Bedrock Guardrails 透過強制執行階段安全政策來輔助此工作流程，但無法取代用來定義任務的提示。量化與剪枝等壓縮技術針對的是成本與資源使用量，而非指令遵循或輸出一致性。

如需結構化模型指令與範例的實務指引，請參閱 Amazon Bedrock 提示工程概念 [https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html] 與設計提示 [https://docs.aws.amazon.com/bedrock/latest/userguide/design-a-prompt.html]。若提示工程在評估後仍未達品質目標，團隊才應考慮如使用微調自訂模型 [https://docs.aws.amazon.com/bedrock/latest/userguide/custom-model-fine-tuning.html] 所述的監督式微調。

**各選項官方回饋（中文）**：
- **A.** Guardrails 是用於執行負責任 AI 政策的執行階段防護機制，例如篩選不安全內容或保護敏感資訊。它們的主要用途並非教導模型允許的業務類別，或為分類工作流程強制執行自訂 JSON 結構描述（schema）。
- **B.** 這項行動採用任務專屬的提示工程（prompt engineering）來約束模型行為，無需啟動模型自訂作業。當模型已經理解任務但需要更一致的回應時，清楚的類別定義、必要輸出結構以及具代表性的少樣本範例非常適用。
- **C.** 量化與剪枝是模型壓縮技術，可降低部署所需的資源。它們無法解決類別標籤或欄位名稱不一致的問題，而且在尚未衡量效能或成本問題前就套用這些技術屬於過早最佳化。
- **D.** 微調確實能針對重複的特定任務行為改善支援的基礎模型，但會增加資料準備、訓練、評估與部署的維運負擔。本情境要求在模型訓練前採取最低額外負擔的變更，且所觀察到的問題通常可先透過提示設計解決。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於基礎模型自訂化（FM customization）的優先順序：在投入高成本的微調（Fine-tuning）前，應優先透過提示工程（Prompt Engineering）解決格式與指令遵循問題。情境指出模型已能理解內容、僅是類別名稱與 JSON 欄位不一致、範例數少於 200 筆，且明確要求「在模型訓練前採取最低負擔的變更」。
- **🔍 各選項用途**：
  - **A.** Amazon Bedrock Guardrails 用於執行安全性防護（如過濾有害內容、PII 遮罩、阻擋拒絕主題）。它不是用來教導業務分類定義或強制 JSON 欄位格式的手段，故不適用。
  - **B.（✅ 正解）** 提示範本結合明確的類別清單、JSON 輸出規範與少樣本（few-shot）範例，是成本最低、迭代最快的提示工程手法。非常適合模型已理解語意但輸出格式不穩定的情境，為正解。
  - **C.** 量化（Quantization）與剪枝（Pruning）是用於縮小模型體積、降低延遲與推論成本的模型壓縮技術。它們無法改善 JSON 格式一致性或類別同義詞問題，故不適用。
  - **D.** 監督式微調（Supervised Fine-Tuning）透過更新模型權重來強化特定領域任務表現，但需要較多資料準備、訓練成本與託管管理。本題範例少且明確要求在模型訓練前找最低負擔方案，故非首選。

---

## 第 59 題｜單選題
**領域**：`Domain 4: Operating, Monitoring, and Securing ML and AI Solutions`

### 題目（中文翻譯）
一家區域性運動分析供應商在 Amazon Bedrock 上執行一個生成式 AI 應用程式，該應用程式會摘要比賽統計數據並透過向量存放區使用 RAG。財務部門回報每月成本難以預測。ML 工程師必須判斷成本增加是由於較長的提示與回應、重複的嵌入（embedding）計算，還是已建立索引的內容增長所造成。工程師還必須在最佳化成本的同時維持回答品質。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A regional sports analytics provider runs a generative AI application on Amazon Bedrock that summarizes game statistics and uses RAG over a vector store. Finance reports unpredictable monthly costs. The ML engineer must determine whether cost increases are caused by longer prompts and responses, repeated embedding computation, or growth in indexed content. The engineer also must preserve answer quality while optimizing costs.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 為所有模型佈建吞吐量（Provisioned Throughput），將每個查詢路由至最大的模型，並僅使用基準準確度來核准成本變更。
- **B.** 在每次文件同步時重建嵌入、預設增加向量維度，並將端點延遲作為主要的成本訊號來觀察。
- **C.** 將所有提示切換至價格最低的模型，僅監控每月的 Cost Explorer 總額，並保持提示與檢索到的背景資訊不變。
- **D.** 在推論前使用 CountTokens，在 CloudWatch 中追蹤輸入與輸出 Token 指標，並回報嵌入計算量與向量索引大小。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`D`

生成式 AI 的成本監控應從主要的使用驅動因素著手：輸入 Token、輸出 Token、嵌入（embedding）呼叫以及向量存放區佔用空間。Bedrock 工作負載通常依據推論的 Token 使用量計費，而 RAG 應用程式還會額外增加來自嵌入計算與向量資料庫儲存或查詢容量的成本。

CountTokens 在推論前非常有用，因為它可以在不產生回應的情況下估算請求的 Token 使用量，協助工程師在影響正式環境支出前測試提示變更、上下文修剪與回應長度限制。接著透過 CloudWatch 或叫用日誌（invocation logs）進行執行階段監控，即可看出真實流量是否產生了更長的提示、更長的輸出或異常使用模式。

嵌入與向量存放區成本需要獨立的思考模式。對未變更的內容重新計算嵌入、使用過大的向量維度，或索引檢索時並不需要的內容，即使推論流量維持不變，也會導致成本攀升。務實的最佳化方式是盡可能只嵌入一次、批次處理嵌入作業、選擇合適大小的向量維度，以及只索引有助於檢索品質的內容。

成本最佳化不代表預設選擇最便宜或最大的模型。良好營運的 AI 應用程式會同時衡量品質、延遲與成本，接著在量測數據支持的情況下，套用提示精簡、上下文修剪、回應長度限制、快取與分層模型路由等技術。如需了解 Bedrock 成本歸因與 Token 層級可見度，請參閱 Amazon Bedrock 成本歸因選項概觀 [https://docs.aws.amazon.com/bedrock/latest/userguide/cost-management.html] 與 Amazon Bedrock 模型叫用日誌記錄 [https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html]。

**各選項官方回饋（中文）**：
- **A.** Provisioned Throughput 可能適合穩定且高流量的工作負載，但在缺乏使用證據的情況下套用於所有模型反而會增加成本。將每個查詢都路由至最大模型忽略了分層模型選擇，也無法區隔 Token、嵌入或向量儲存的成本模式。
- **B.** 重複重新嵌入以及不必要地加大向量維度只會增加成本而非控制成本。延遲雖然是重要的營運遙測指標，但無法直接識別 Token 使用量、嵌入計算量或向量資料庫儲存空間的增長。
- **C.** Cost Explorer 適用於帳單金額分析，但僅靠每月總額無法看出成本增加是由提示、回應、嵌入還是向量儲存所導致。將所有請求盲目轉移至最低價模型是一種反模式，因為若模型無法滿足工作負載品質，低成本便毫無意義。
- **D.** 此選項監控了常見影響生成式 AI 應用程式的 AI 專屬成本驅動因素：輸入 Token、輸出 Token、嵌入呼叫與向量存放區增長。CountTokens 有助於在叫用前估算 Token 使用量，而 CloudWatch Token 指標有助於在不盲目更改模型選擇的情況下識別使用趨勢。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於 RAG 生成式 AI 應用程式的成本歸因（Cost Attribution）與精細化監控。情境需要將不可預測的費用拆解為三個具體維度——「提示與回應 Token」、「嵌入計算量」與「向量索引儲存增長」——同時在不犧牲回答品質的前提下進行最佳化。
- **🔍 各選項用途**：
  - **A.** Provisioned Throughput 適用於高流量且穩定的推論工作負載，盲目全面佈建並全部路由至最大模型只會拉高成本，且完全無法診斷 Token、嵌入或索引成長的來源，故不適用。
  - **B.** 每次同步重建嵌入與加大向量維度會直接惡化運算與儲存成本；端點延遲（latency）屬於效能指標，無法用來歸因各項成本驅動因素，故不適用。
  - **C.** AWS Cost Explorer 僅提供帳單層級的總額與服務費用趨勢，無法細分至提示長度、嵌入量與索引大小；全面改用最低價模型則會破壞回答品質，違反題目限制，故不適用。
  - **D.（✅ 正解）** 結合推論前的 CountTokens 估算、CloudWatch 的輸入/輸出 Token 指標，以及嵌入量與向量索引大小的回報，精準對應題目要求的三大成本維度，能在維持品質下做出數據驅動的最佳化，為正解。

---

## 第 60 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家醫療器材製造商的 ML 平台團隊在 Amazon SageMaker AI 端點上託管了一個即時預測模型。執行在私有子網路中的應用程式必須叫用該端點，且不得透過公網際網路傳送推論請求。模型容器也必須從僅在同一個 VPC 內部可存取的資源讀取特徵資料。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A medical device manufacturer's ML platform team hosts a real-time prediction model on an Amazon SageMaker AI endpoint. An application that runs in private subnets must invoke the endpoint without sending inference requests over the public internet. The model container also must read feature data from resources that are reachable only inside the same VPC.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 為 SageMaker 模型容器啟用網路隔離（network isolation）。建立閘道 VPC 端點（gateway VPC endpoint）供應用程式叫用 SageMaker Runtime。
- **B.** 為 SageMaker 模型設定包含私有子網路與安全群組的 VpcConfig。將應用程式呼叫透過 VPC 中的 NAT 閘道路由。
- **C.** 為 SageMaker 模型設定包含私有子網路與安全群組的 VpcConfig。為 SageMaker Runtime 建立介面 VPC 端點（interface VPC endpoint）。 ✅ **[正確答案]**
- **D.** 將應用程式置於內部負載平衡器（internal load balancer）後方。設定負載平衡器目標群組將請求轉送至 SageMaker 端點。

### 正確答案與中文解析
**正確答案**：`C`

SageMaker 端點網路架構包含兩個獨立面向：一是模型容器在推論期間如何存取資源，二是用戶端應用程式如何連線到 SageMaker Runtime API 來叫用端點。在 SageMaker 模型上設定 VpcConfig，會將託管容器的網路介面（ENI）置於選定的子網路並關聯安全群組，這是容器需要存取私有 VPC 資源時的正確模式。

來自 VPC 內應用程式的私有叫用，則另外由基於 AWS PrivateLink 的 SageMaker Runtime 介面 VPC 端點（interface VPC endpoint）處理。NAT 閘道雖能為私有子網路提供對外存取，但它不是私有服務端點，無法滿足讓推論 API 呼叫不經過公網際網路路徑的需求。同樣地，網路隔離無法取代 VPC 存取，內部負載平衡器也不能作為 SageMaker Runtime API 的前端入口。

如需更多資訊，請參閱讓 SageMaker 託管端點存取 Amazon VPC 中的資源 [https://docs.aws.amazon.com/sagemaker/latest/dg/host-vpc.html] 以及在 VPC 內連線至 SageMaker AI [https://docs.aws.amazon.com/sagemaker/latest/dg/interface-vpc-endpoint.html]。

**各選項官方回饋（中文）**：
- **A.** 網路隔離會限制容器的網路存取，並非讓容器讀取私有 VPC 資源的正確機制。閘道 VPC 端點用於支援的服務（例如 Amazon S3），而非用於叫用 SageMaker Runtime。
- **B.** VpcConfig 可以協助模型容器存取 VPC 中的資源。然而，透過 NAT 閘道路由應用程式呼叫並無法提供通往 SageMaker Runtime API 的私有連線，也不符合避免推論請求經過公網際網路路徑的需求。
- **C.** 此解決方案同時滿足了情境中的兩條網路路徑。VpcConfig 讓託管的模型容器能存取指定 VPC 中的資源，而介面 VPC 端點則提供從應用程式 VPC 到 SageMaker Runtime API 的私有連線。
- **D.** 內部負載平衡器可以在 VPC 內部私密地分配流量至目標。它並不會讓 SageMaker Runtime API 變成可私密存取，也不是應用程式透過 PrivateLink 叫用 SageMaker 託管端點的方式。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是 Amazon SageMaker AI 端點的雙向私有網路設定。必須同時解決兩條獨立的網路路徑：(1) 私有子網路中的應用程式不經公網呼叫 SageMaker Runtime API；(2) SageMaker 模型容器本身需要存取同一 VPC 內的私有特徵資料資源。
- **🔍 各選項用途**：
  - **A.** Network isolation 會完全封鎖容器的對外網路呼叫，反而導致無法讀取 VPC 資源；Gateway VPC endpoint 僅支援 S3 與 DynamoDB，不支援 SageMaker Runtime，故不適用。
  - **B.** VpcConfig 正確解決了容器存取 VPC 資源的問題，但 NAT Gateway 是將流量經由公網際網路送出，違反了「推論請求不得經過公網」的安全性限制，故不適用。
  - **C.（✅ 正解）** VpcConfig 讓模型容器在私有子網路中建立 ENI 以存取 VPC 內部資源，而 AWS PrivateLink 的 Interface VPC endpoint（SageMaker Runtime）則讓應用程式在私有網路內呼叫推論 API，兩者完整滿足需求，為正解。
  - **D.** Internal Load Balancer 用於分發 VPC 內部服務流量，無法直接作為 SageMaker Runtime API 的私有存取代理或取代 PrivateLink，故不適用。

---

## 第 61 題｜單選題
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家工業機器人整合商的 AI 工程團隊是現有的 Amazon Bedrock Agents Classic 客戶，目前正在為現場技術人員設定 Agents Classic 代理程式。該代理程式必須從已建立索引的維修手冊回答疑難排解問題。當技術人員要求排程維修訪視時，代理程式必須叫用既有的 AWS Lambda 函式來建立工單。該 Lambda 函式需要 robotId、siteId、symptom 與 priority 參數。如果缺少任何必要值，代理程式應在叫用函式前先向技術人員詢問。團隊希望避免在應用程式中撰寫自訂路由邏輯。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

An industrial robotics integrator's AI engineering team is an existing Amazon Bedrock Agents Classic customer and is configuring an Agents Classic agent for field technicians. The agent must answer troubleshooting questions from indexed repair manuals. When a technician asks to schedule a service visit, the agent must invoke an existing AWS Lambda function that creates a ticket. The Lambda function requires robotId, siteId, symptom, and priority. If any required value is missing, the agent should request it from the technician before invoking the function. The team wants to avoid writing custom routing logic in the application.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 僅將維修手冊知識庫（knowledge base）註冊為唯一的代理程式資源。將 Lambda 參數名稱與優先順序規則儲存在文件中繼資料中，並指示代理程式在建立工單前先檢索中繼資料。
- **B.** 在呼叫代理程式之前，先從用戶端應用程式叫用 Lambda 函式，將工單結果插入提示中，並將維修手冊知識庫關聯至代理程式。
- **C.** 將維修手冊知識庫關聯至代理程式。建立由 Lambda 支援的動作群組（action group），將 robotId、siteId、symptom 與 priority 定義為必要參數，並啟用使用者輸入（user input）。 ✅ **[正確答案]**
- **D.** 使用 A2A 通訊部署第二個包裝該 Lambda 函式的代理程式，將每個技術人員請求同時傳送給兩個代理程式，並將維修手冊與必要欄位儲存在提示變數（prompt variables）中。

### 正確答案與中文解析
**正確答案**：`C`

針對這個現有的 Agents Classic 實作，代理程式需要兩項獨立的能力：用於疑難排解手冊的檢索能力，以及用於建立維修工單的動作執行能力。Amazon Bedrock Knowledge Bases 適合負責檢索端，因為它們支援 RAG 模式，讓代理程式在生成答案前先從已建立索引的文件中檢索相關背景資訊。

針對工單建立任務，較佳的選擇是由既有 Lambda 函式支援的動作群組（action group）。動作群組可使用函式結構描述（function schema）或 OpenAPI 結構描述來描述必要輸入，例如 robotId、siteId、symptom 與 priority。啟用使用者輸入（user input）可讓代理程式在叫用 Lambda 函式之前，主動向技術人員追問缺少的參數值。

將參數名稱放入知識庫中繼資料並不會讓 Lambda 函式變成可呼叫的動作；從用戶端應用程式呼叫 Lambda 則會重新引入代理程式框架原本要避免的自訂編排邏輯。同樣地，A2A 是代理程式之間互動的通訊模式，而非將單一 Lambda 函式公開為結構化動作的主要機制。

如需更多資訊，請參閱建立並設定 Amazon Bedrock 代理程式 [https://docs.aws.amazon.com/bedrock/latest/userguide/agents-create.html]。

**各選項官方回饋（中文）**：
- **A.** 知識庫用於從已建立索引的內容進行檢索增強生成（RAG），而非用來叫用 Lambda 函式。文件中繼資料能改善檢索與篩選，但不會建立可呼叫的動作群組（action group）或定義必要的 Lambda 輸入。
- **B.** 此選項將路由與工具叫用邏輯移至用戶端應用程式中，與避免自訂路由邏輯的需求衝突。此外，這也會在代理程式有機會向技術人員收集缺少的參數值之前就呼叫工單函式。
- **C.** 此選項採用 Amazon Bedrock Agents Classic 的標準模式，結合了檢索與工具叫用。動作群組結構描述為代理程式提供了必要的 Lambda 輸入定義，而啟用使用者輸入則讓代理程式在叫用函式前能向技術人員詢問缺少的參數值。
- **D.** 代理程式對代理程式（A2A）通訊適用於多個獨立代理程式需要協作的情況，但並非為此代理程式公開單一 Lambda 函式的最簡方法。提示變數適合結構化提示輸入，而非用來取代維修手冊的檢索索引或定義必要參數的動作群組結構描述。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是 Amazon Bedrock Agents Classic 的標準架構設計，結合 Knowledge Bases（RAG 檢索）與 Action Groups（Lambda 工具執行）。關鍵需求為：從維修手冊回答問題、在需要時自動叫用 Lambda 建立工單、缺漏必要參數時能主動向使用者追問，且「不在應用程式撰寫自訂路由邏輯」。
- **🔍 各選項用途**：
  - **A.** Knowledge Bases 與文件中繼資料僅用於文件檢索與過濾，不具備呼叫外部工具或定義 Lambda API 參數契約的能力，故無法建立工單。
  - **B.** 在用戶端先行呼叫 Lambda 會把意圖判斷與路由邏輯寫死在應用程式中，違反避免自訂路由的要求，且無法由代理程式多輪補齊缺少的參數，故不適用。
  - **C.（✅ 正解）** 關聯 Knowledge Base 負責手冊檢索，搭配 Lambda-backed Action Group 定義必要參數結構，並開啟 User Input 讓代理程式於缺值時主動提問。完全符合 Bedrock Agents 的原生能力，為正解。
  - **D.** A2A（Agent-to-Agent）用於多代理協作，對單一 Lambda 過度設計；Prompt variables 用於動態注入少量變數，無法取代大量維修手冊的檢索索引或動作參數結構描述，故不適用。

---

## 第 62 題｜複選題（選 2 項）
**領域**：`Domain 3: Deployment and Orchestration of ML and AI Workflows`

### 題目（中文翻譯）
一家市政自來水公司的 ML 工程團隊正在將 PyTorch 異常偵測模型容器化，以部署到 Amazon SageMaker AI 即時端點。現有模型是在標準 PyTorch 環境中開發的。推論現在需要額外的原生程式庫（native library）與自訂前處理邏輯。團隊希望實現可重複的 CI/CD 打包流程，並希望避免從頭撰寫服務堆疊（serving stack）。

團隊應採取哪兩項行動？（選擇兩項）

<details>
<summary>查看英文原題</summary>

A municipal water utility's ML engineering team is containerizing a PyTorch anomaly detection model for deployment to an Amazon SageMaker AI real-time endpoint. The existing model was developed in a standard PyTorch environment. Inference now requires an additional native library and custom preprocessing logic. The team wants repeatable CI/CD packaging and wants to avoid writing a serving stack from scratch.

Which TWO actions should the team take?

</details>

### 選項
- **A.** 將前處理移至 AWS Lambda 函式，並針對所有端點請求叫用未經修改的預建容器。
- **B.** 在衡量端點行為或檢查預建映像檔缺口之前，先從頭建置完全自訂的 HTTP 服務映像檔。
- **C.** 使用 DJL Serving 或 TorchServe 打包映像檔，並將加上版本標記的容器映像檔推送至 Amazon ECR。 ✅ **[正確答案]**
- **D.** 在 SageMaker Model Registry 中註冊模型套件，並設定登錄中繼資料在部署時安裝程式庫。
- **E.** 擴充 SageMaker AI 預建的 PyTorch 推論映像檔，加入所需的原生程式庫與前處理程式碼。 ✅ **[正確答案]**

### 正確答案與中文解析
**正確答案**：`C, E`

在 SageMaker AI 推論中，容器映像檔是承載端點所需框架、程式庫、前處理程式碼與服務程序的執行階段邊界。當模型已經適用於常見框架（如 PyTorch）時，務實的首選是擴充 SageMaker AI 預建映像檔，而非手動建置服務環境的每個部分。

DJL Serving 與 TorchServe 等常見模型伺服器專為在容器內託管深度學習模型而設計，可協助團隊避免在沒有明確需求的情況下自行實作 HTTP 服務層。將產生的映像檔發佈到 Amazon ECR，則能為 CI/CD 管道提供版本化的成品（artifact），以便在不同環境間一致地升級與部署。

SageMaker Model Registry 解決的是不同的問題：它負責編目模型版本、中繼資料、核准狀態與部署就緒性，但不會在部署時修改推論容器來安裝缺少的原生套件。同樣地，將前處理移至獨立的 Lambda 函式雖在某些系統中有用，但無法滿足將所有推論相依套件（包含原生程式庫）打包進 SageMaker AI 執行環境的需求。

更廣泛的工程權衡原則是：在量測數據或功能缺口證明必要之前，應避免不必要的自訂開發。AWS 文件在 SageMaker AI 容器概觀與決策指引 [https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers.html] 中說明了使用預建映像檔、擴充映像檔或建置自訂容器的決策流程，並在擴充預建 SageMaker AI 容器 [https://docs.aws.amazon.com/sagemaker/latest/dg/prebuilt-containers-extend.html] 中提供了擴充現有映像檔的指引。

**各選項官方回饋（中文）**：
- **A.** Lambda 函式在某些架構中可以執行前處理，但此選擇會讓模型容器缺少推論所需的原生程式庫。它還會將執行階段行為分散到多個服務，而非將服務相依套件與前處理邏輯打包進 SageMaker AI 部署成品中。
- **B.** 當預建映像檔與常見模型伺服器無法滿足工作負載需求時，完全自訂的服務映像檔才合理。在此情境下，從頭建置服務堆疊與避免不必要自訂服務程式碼的目標衝突，也是過早最佳化的例子。
- **C.** DJL Serving 與 TorchServe 是 SageMaker AI 工作負載的有效模型服務選項，可減少從頭建立服務層的需求。將版本化的容器映像檔發佈至 Amazon ECR 則能透過 CI/CD 流程支援可重複的部署。
- **D.** SageMaker Model Registry 有助於編目模型版本、追蹤中繼資料、管理核准狀態並支援部署工作流程。Model Registry 中繼資料不會在部署時將原生執行階段程式庫安裝進負責提供推論請求的容器中。
- **E.** 這種做法讓團隊維持在接近託管且與框架相容的執行環境，同時僅加入工作負載所需的相依套件與邏輯。當基礎框架環境適合模型，但應用程式需要額外套件或自訂程式碼時，擴充預建映像檔是最恰當的選擇。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是 Amazon SageMaker AI 推論容器的建置與打包最佳實務（複選兩項）。當模型基於標準 PyTorch，但額外需要「原生程式庫」與「自訂前處理」，且要求「避免從頭寫服務堆疊」與「可重複 CI/CD 打包」時，應擴充預建框架映像檔並結合標準模型伺服器與 ECR 版本控管。
- **🔍 各選項用途**：
  - **A.** 將前處理拆到 AWS Lambda 並沿用未修改的預建容器，會導致模型推論容器仍缺少所需的原生程式庫，且破壞單一部署成品的一致性，故不適用。
  - **B.** 從頭建立完全自訂的 HTTP 服務映像檔需要自行實作與維護服務層，直接違反題目「避免從頭撰寫服務堆疊」的要求，故不適用。
  - **C.（✅ 正解）** 使用 DJL Serving 或 TorchServe 等現成模型伺服器可免除自寫 HTTP 服務層，搭配將版本化映像檔推送至 Amazon ECR，正好滿足可重複 CI/CD 打包部署需求，為正解之一。
  - **D.** SageMaker Model Registry 用於管理模型版本、中繼資料與審核流程，不具備在部署當下動態安裝原生作業系統程式庫至容器的功能，故不適用。
  - **E.（✅ 正解）** 擴充 SageMaker AI 預建 PyTorch 推論映像檔（Extend pre-built container）可保留託管框架環境，僅疊加必要的原生程式庫與前處理邏輯，維護成本最低，為正解之一。

---

## 第 63 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家再生能源供應商的預測團隊有一個 PyTorch 訓練指令碼，可根據天氣與用電量資料預測每小時需求。團隊希望在 Amazon SageMaker AI 上執行該指令碼、使用託管訓練基礎設施，並將模型部署為即時推論。由於指令碼使用標準 PyTorch 程式庫與常見的 Python 相依套件，團隊希望避免維護自訂 Docker 映像檔。

哪個解決方案能以最少的營運負擔（LEAST operational overhead）滿足這些需求？

<details>
<summary>查看英文原題</summary>

A renewable energy provider's forecasting team has a PyTorch training script that predicts hourly demand from weather and usage data. The team wants to run the script on Amazon SageMaker AI, use managed training infrastructure, and deploy the model for real-time inference. The team wants to avoid maintaining custom Docker images because the script uses standard PyTorch libraries and common Python dependencies.

Which solution will meet these requirements with the LEAST operational overhead?

</details>

### 選項
- **A.** 將指令碼打包為內建 SageMaker 演算法作業，微調該演算法，並將成品部署至端點。
- **B.** 在 SageMaker Processing 作業中執行指令碼，將成品儲存至 Amazon S3，並從 AWS Lambda 叫用該指令碼。
- **C.** 使用具備進入點（entry point）的 SageMaker PyTorch estimator，並使用 PyTorch 服務容器部署模型。 ✅ **[正確答案]**
- **D.** 使用該指令碼建置自訂訓練映像檔，將映像檔推送至 Amazon ECR，並使用該映像檔部署模型。

### 正確答案與中文解析
**正確答案**：`C`

SageMaker AI 指令碼模式（script mode）專為已經擁有特定框架訓練程式碼、且希望由 SageMaker AI 處理底層託管基礎設施的團隊所設計。針對 PyTorch 等受支援的框架，工程師只需提供進入點（entry point）指令碼與組態設定，而 SageMaker 框架容器便會提供訓練與部署所需的執行環境。

這種方式比建置自訂 Docker 映像檔更簡單，因為團隊不需要針對標準 PyTorch 工作負載負責映像檔修補、框架安裝或容器發佈。自訂容器在工作負載需要特殊系統相依套件、非標準框架或高度客製化的推論行為時依然很有用，但在託管框架容器已經適用時過早採用自訂容器，會成為營運上的反模式。

SageMaker Processing 作業適用於資料準備與批次型處理，但不能取代託管訓練作業與託管端點。內建演算法也與指令碼模式不同：前者封裝了特定演算法，而指令碼模式則讓團隊攜帶自己的框架程式碼。AWS 在 SageMaker AI 預建深度學習 Docker 映像檔 [https://docs.aws.amazon.com/sagemaker/latest/dg/pre-built-containers-frameworks-deep-learning.html] 頁面中列出了 PyTorch 等框架的受支援預建容器選項。

**各選項官方回饋（中文）**：
- **A.** 內建 SageMaker 演算法是預先封裝好的演算法，具有各自預期的輸入格式與訓練行為。它們並非以最少修改執行任意 PyTorch 訓練指令碼的正確機制。
- **B.** SageMaker Processing 專為資料處理工作負載設計，並非用於託管模型訓練與託管推論。從 AWS Lambda 叫用指令碼也無法提供團隊所需的 SageMaker AI 即時推論託管能力。
- **C.** 此選項使用搭配受支援框架容器的 SageMaker AI 指令碼模式（script mode）。團隊只需提供訓練指令碼作為進入點，並由 SageMaker AI 管理容器化的訓練與服務環境。
- **D.** 當工作負載需要不受支援的程式庫、作業系統套件或自訂服務邏輯時，自訂映像檔很合適。在此情境中，指令碼使用受支援的框架與常見相依套件，因此建置並維護自訂映像檔會增加不必要的營運負擔。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是 Amazon SageMaker AI 的 Script Mode（指令碼模式）與預建深度學習框架容器的應用時機。情境指出團隊已有標準 PyTorch 訓練指令碼與常見 Python 套件，需要託管訓練與即時推論，且要求「避免維護自訂 Docker 映像檔」並達到最少營運負擔。
- **🔍 各選項用途**：
  - **A.** SageMaker Built-in algorithms 是 AWS 預先實作好的特定演算法（如 XGBoost、DeepAR），不適用於直接執行團隊既有的自訂 PyTorch 訓練指令碼，故不適用。
  - **B.** SageMaker Processing 用於資料前處理、後處理與模型評估，而非託管模型訓練；以 Lambda 執行推論也不符合 SageMaker 即時端點託管需求，故不適用。
  - **C.（✅ 正解）** SageMaker PyTorch Estimator（Script Mode）搭配預建 PyTorch 服務容器，只需指定 entry_point 指令碼（及 requirements.txt），即可全託管完成訓練與即時端點部署，無需維護 Docker 映像檔，為正解。
  - **D.** Bring Your Own Container（BYOC）推送至 ECR 適用於特殊系統相依套件或非標準框架。本題僅使用標準 PyTorch，自建映像檔直接違反避免維護自訂 Docker 映像檔的要求，故不適用。

---

## 第 64 題｜單選題
**領域**：`Domain 1: Data Preparation for ML and AI`

### 題目（中文翻譯）
一家訂閱制影音平台的 ML 工程團隊正在從播放點擊串流（clickstream）事件中建立特徵。該管道必須即時擷取事件、允許兩個獨立開發的應用程式消費相同的事件串流，並暫時保留事件，以便工程師在變更特徵邏輯後能重新播放（replay）事件。團隊沒有既有的 Kafka 用戶端，且希望避免管理串流代理程式叢集（streaming broker clusters）。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A subscription video platform's ML engineering team is creating features from playback clickstream events. The pipeline must ingest events in real time, allow two independently developed applications to consume the same event stream, and retain events temporarily so engineers can replay them after changing feature logic. The team has no existing Kafka clients and wants to avoid managing streaming broker clusters.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 將事件發佈至 Amazon Kinesis Data Streams，並執行自訂消費者來計算與保存特徵值。 ✅ **[正確答案]**
- **B.** 將事件發佈至 Amazon MSK，並為特徵應用程式管理 Kafka 主題（topics）與消費者群組。
- **C.** 將事件直接寫入 Amazon S3，並使用 Athena 查詢來計算與保存特徵值。
- **D.** 將事件發佈至 Amazon Data Firehose，並使用 Lambda 轉換來計算與保存特徵值。

### 正確答案與中文解析
**正確答案**：`A`

針對此工作負載，Amazon Kinesis Data Streams 非常合適，因為它將資料擷取與處理分離。生產者將點擊串流記錄寫入串流，而多個自訂消費者可以獨立讀取相同的記錄；當一個應用程式計算線上特徵、同時另一個應用程式驗證或回填特徵邏輯時，這非常有用。

重要的權衡在於：Kinesis Data Streams 是具備記錄保留期與重播行為的即時串流服務，而 Amazon Data Firehose 則是緩衝資料並寫入 Amazon S3 或 Amazon OpenSearch Service 等目的地的託管交付服務。Firehose 能降低交付管道的營運工作，但當應用程式需要直接消費並重播同一條串流時，它並不是正確的選擇。

對於已標準化採用 Apache Kafka 的團隊，Amazon MSK 會是不錯的選擇，但本情境明確避免 Kafka 用戶端與代理程式叢集維運。直接寫入 S3 搭配 Athena 的設計適用於資料湖探索與批次特徵產生，但不符合即時擷取與重播模式。請參閱 AWS 文件：Amazon Kinesis Data Streams [https://docs.aws.amazon.com/streams/latest/dev/introduction.html]、Amazon Data Firehose [https://docs.aws.amazon.com/firehose/latest/dev/] 以及 Amazon MSK [https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html]。

**各選項官方回饋（中文）**：
- **A.** Amazon Kinesis Data Streams 專為即時收集與儲存串流資料以供自訂生產者與消費者使用而設計。其串流保留期與消費者模型支援多個應用程式讀取相同的記錄，並在特徵邏輯變更時重新播放保留的事件。
- **B.** Amazon MSK 是託管的 Apache Kafka 服務，雖可支援生產者與消費者，但會引入 Kafka 主題、代理程式與叢集維運。本情境指出沒有 Kafka 相依性且要求避免管理串流代理程式叢集，因此 MSK 並非最佳選擇。
- **C.** 直接寫入 Amazon S3 並使用 Athena 查詢屬於針對已儲存物件的批次分析模式。這種方法不提供即時串流擷取，也沒有可供獨立消費者重播的保留事件串流。
- **D.** Amazon Data Firehose 針對託管交付至 Amazon S3、Amazon Redshift、Amazon OpenSearch Service 與 HTTP 端點等目的地進行了最佳化。Firehose 並不提供獨立開發應用程式所需的多個自訂消費者讀取與保留串流重播模式。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點在於區分 AWS 串流資料服務（Kinesis Data Streams vs. Data Firehose vs. MSK）。情境要求「即時擷取」、「多個獨立應用程式消費同一串流」、「事件保留與重播（Replay）」，且「無 Kafka 既有依賴、不想管理 broker 叢集」。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** Amazon Kinesis Data Streams 提供無須管理 broker 的即時串流擷取，原生支援資料保留（預設 24 小時，最長 365 天）、重播以及多個獨立消費者同時讀取，完全符合本題所有需求，為正解。
  - **B.** Amazon MSK 是託管 Apache Kafka 服務，適合已有 Kafka 生態系與用戶端的團隊。由於本題無 Kafka 依賴且明確要求避免管理 broker 叢集，故非最佳解。
  - **C.** Amazon S3 搭配 Amazon Athena 屬於離線/批次資料湖分析模式，無法滿足即時事件串流擷取與串流重播消費的需求，故不適用。
  - **D.** Amazon Data Firehose 是全託管的串流資料交付服務（將資料緩衝後送至 S3、Redshift、OpenSearch 等），本身不提供資料保留、重播或多個自訂消費者直接拉取的功能，故不適用。

---

## 第 65 題｜單選題
**領域**：`Domain 2: ML Model and Foundation Model (FM) Development`

### 題目（中文翻譯）
一家產物保險公司的 AI 工程團隊正在調整一個預訓練基礎模型，以草擬理賠專員摘要。團隊擁有數千筆經過核准的提示與完成範例（prompt and completion examples），這些範例反映了該公司要求的寫作風格與嚴重度標籤分類法（taxonomy）。團隊目前已經在 Amazon SageMaker AI 中執行模型訓練作業，且所使用的基礎模型架構與成品格式均受 Amazon Bedrock Custom Model Import 支援，但正式環境應用程式必須透過 Amazon Bedrock API 叫用調整後的模型，且不得管理 SageMaker 端點。

哪個解決方案能滿足這些需求？

<details>
<summary>查看英文原題</summary>

A property insurance carrier's AI engineering team is adapting a pre-trained foundation model to draft claim-adjuster summaries. The team has thousands of approved prompt and completion examples that reflect the carrier's required writing style and severity-label taxonomy. The team already runs model training jobs in Amazon SageMaker AI. The team is using a foundation model architecture and artifact format supported by Amazon Bedrock Custom Model Import, but the production application must invoke the adapted model through Amazon Bedrock APIs and must not manage a SageMaker endpoint.

Which solution will meet these requirements?

</details>

### 選項
- **A.** 在 SageMaker AI 中微調（fine-tune）該 FM，將產生的模型匯入 Amazon Bedrock，並使用已標記的提示集進行評估。 ✅ **[正確答案]**
- **B.** 將微調後的成品部署至 SageMaker AI multi-model endpoint，從應用程式叫用該端點，並停用 Bedrock 模型呼叫。
- **C.** 建立針對拒絕主題與敏感欄位的 Amazon Bedrock Guardrails，將該防護機制附加至應用程式，並重複使用基礎模型。
- **D.** 將理賠手冊建立索引至 Amazon Bedrock Knowledge Bases，在推論時檢索段落，並略過訓練獨立的模型版本。

### 正確答案與中文解析
**正確答案**：`A`

當組織擁有大量已核准的輸入與輸出範例來定義期望的行為時，微調（fine-tuning）是合適的策略，因為訓練過程會更新模型行為，而不僅僅是在執行階段提供背景資訊。在此情境中，關鍵的業務需求不只是檢索理賠文件，而是讓模型適應特定的摘要風格與嚴重度標籤分類法。

Amazon SageMaker AI 可以執行訓練或微調工作流程，而在模型成品產生後，Amazon Bedrock Custom Model Import 即可將受支援的自訂模型透過 Bedrock 執行階段體驗提供叫用。接著，Amazon Bedrock 模型評估（model evaluation）可在升級前針對評估提示集比較候選輸出；這點特別重要，因為生成式 AI 品質閘門應評估正確性、相關性、安全性與任務專屬準則等維度，而非僅做完全一致的字串比對。請參閱 Amazon Bedrock 自訂模型匯入 [https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html] 與在 Amazon Bedrock 中評估模型效能 [https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html]。

知識庫、Guardrails 與 SageMaker 託管解決的是不同問題。Knowledge Bases for Amazon Bedrock 支援檢索增強生成（RAG），Guardrails 強制執行階段政策，而 SageMaker 端點則在 Bedrock 叫用路徑之外託管模型。這些都是有用的模式，但無法滿足「從已標記範例調整模型行為」並「透過 Bedrock API 叫用調整後模型」的雙重需求。

**各選項官方回饋（中文）**：
- **A.** 此方法利用既有的 SageMaker AI 訓練工作流程，透過核准的範例調整模型權重。Amazon Bedrock Custom Model Import 可將產生的受支援自訂模型透過 Bedrock API 提供服務，而模型評估則有助於驗證調整後的模型是否符合業務需求。
- **B.** SageMaker AI multi-model endpoint 可在共用基礎設施上託管多個模型，但需要叫用 SageMaker 端點。本情境要求正式環境應用程式使用 Amazon Bedrock API，並避免管理 SageMaker 端點。
- **C.** Guardrails 強制執行執行階段的安全性與政策控制，例如篩選內容或保護敏感資訊。它們不會訓練模型，也無法從已標記範例中教導模型公司專屬的輸出風格。
- **D.** 知識庫適用於模型需要在推論時以外部文件為依據（grounding）的情況。它不會依據核准的提示與完成範例，針對內部寫作風格或特定標籤分類法對模型進行微調。

### ✨ AI 簡述（題目重點與各選項用途）
- **🎯 題目重點**：本題核心考點是跨 SageMaker AI 與 Amazon Bedrock 的混合微調與推論模式（Amazon Bedrock Custom Model Import）。情境具備數千筆核准的輸入/輸出範例來學習特定寫作風格與標籤分類法，且明確指出已在 SageMaker 訓練、模型格式受 Custom Model Import 支援，並要求正式環境必須「透過 Bedrock API 叫用且不管理 SageMaker 端點」。
- **🔍 各選項用途**：
  - **A.（✅ 正解）** 沿用既有 SageMaker AI 進行微調以學習風格與分類法，再透過 Amazon Bedrock Custom Model Import 匯入並以 Bedrock API 無伺服器方式提供推論，最後進行模型評估，完美契合所有條件，為正解。
  - **B.** SageMaker Multi-model endpoint 雖可託管微調後的模型，但需要直接管理與叫用 SageMaker 端點，直接違反題目要求透過 Bedrock API 叫用且不管理 SageMaker 端點的限制，故不適用。
  - **C.** Amazon Bedrock Guardrails 用於執行階段內容過濾與敏感資訊保護，無法訓練或改變模型權重來學習特定風格與分類法，故不適用。
  - **D.** Amazon Bedrock Knowledge Bases（RAG）適合在推論時檢索外部事實知識，但不擅長從數千筆範例中內化特定的寫作風格與複雜標籤分類法，故不適用。

---
