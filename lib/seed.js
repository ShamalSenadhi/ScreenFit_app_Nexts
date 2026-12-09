// 23 curated, approved items (one per software area). Same content as the Python prototype.
export const SEED = [
 {
  "paragraph": "A hash table stores key-value pairs by turning each key into an array index with a hash function. Lookups, inserts and deletes take constant time on average. When two keys hash to the same index, a collision occurs and is resolved by chaining or probing. A poor hash function or a very full table increases collisions and slows operations.",
  "questions": [
   {
    "type": "mcq",
    "text": "What is the average time for a hash table lookup?",
    "options": [
     "Constant",
     "Logarithmic",
     "Linear",
     "Quadratic"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "What is a collision?",
    "options": [
     "Two keys mapping to the same index",
     "A key missing from the table",
     "A full disk",
     "A failed hash call"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "A hash table needs sorted keys to work.",
    "answer": false
   },
   {
    "type": "short",
    "text": "Name one way to resolve collisions.",
    "key": "Chaining with a list per bucket, or open addressing and probing.",
    "keywords": [
     "chain",
     "prob",
     "open address",
     "bucket",
     "list"
    ],
    "rubric": "Key idea: Chaining with a list per bucket, or open addressing and probing."
   },
   {
    "type": "short",
    "text": "Why does a very full table get slower?",
    "key": "More collisions mean longer chains or probe sequences.",
    "keywords": [
     "collision",
     "chain",
     "prob",
     "longer",
     "more"
    ],
    "rubric": "Key idea: More collisions mean longer chains or probe sequences."
   }
  ],
  "cluster": "Programming",
  "area": "Data structures and algorithms",
  "words": 59,
  "approved": true,
  "id": "seed-01"
 },
 {
  "paragraph": "Encapsulation hides an object's internal state behind a public interface, so other code cannot depend on its details. Inheritance lets a class reuse another class's behaviour, while polymorphism lets different classes be used through the same interface. The strategy pattern puts interchangeable algorithms behind one interface, so behaviour can change at runtime without editing the calling code.",
  "questions": [
   {
    "type": "mcq",
    "text": "What does encapsulation do?",
    "options": [
     "Hides internal state behind an interface",
     "Copies a class",
     "Speeds up loops",
     "Deletes unused objects"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "Which pattern makes algorithms interchangeable?",
    "options": [
     "Strategy",
     "Singleton",
     "Adapter",
     "Builder"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "Polymorphism lets different classes be used through one interface.",
    "answer": true
   },
   {
    "type": "short",
    "text": "Why is encapsulation useful?",
    "key": "It limits dependencies on internal details so code is easier to change.",
    "keywords": [
     "depend",
     "change",
     "detail",
     "internal",
     "maintain"
    ],
    "rubric": "Key idea: It limits dependencies on internal details so code is easier to change."
   },
   {
    "type": "short",
    "text": "How does the strategy pattern help?",
    "key": "Algorithms can be swapped at runtime without changing the caller.",
    "keywords": [
     "swap",
     "interchang",
     "runtime",
     "without chang",
     "interface"
    ],
    "rubric": "Key idea: Algorithms can be swapped at runtime without changing the caller."
   }
  ],
  "cluster": "Programming",
  "area": "OOP and design patterns",
  "words": 57,
  "approved": true,
  "id": "seed-02"
 },
 {
  "paragraph": "Refactoring changes the structure of code without changing its behaviour, usually to make it easier to read and extend. Small functions with clear names reduce the need for comments. Automated tests make refactoring safer because they reveal accidental behaviour changes. When debugging, reproduce the failure first, then narrow down the cause by isolating the smallest input or code path that still fails.",
  "questions": [
   {
    "type": "mcq",
    "text": "What should refactoring preserve?",
    "options": [
     "External behaviour",
     "File size",
     "Variable count",
     "Commit history"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "What is the first step in debugging?",
    "options": [
     "Reproduce the failure",
     "Rewrite the module",
     "Add more features",
     "Delete the tests"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "Refactoring is meant to add new features.",
    "answer": false
   },
   {
    "type": "short",
    "text": "Why do tests make refactoring safer?",
    "key": "They reveal accidental changes in behaviour.",
    "keywords": [
     "behavio",
     "reveal",
     "detect",
     "regress",
     "break",
     "catch"
    ],
    "rubric": "Key idea: They reveal accidental changes in behaviour."
   },
   {
    "type": "short",
    "text": "How can you narrow down a bug?",
    "key": "Isolate the smallest input or code path that still fails.",
    "keywords": [
     "isolat",
     "smallest",
     "minimal",
     "reproduc",
     "narrow",
     "bisect"
    ],
    "rubric": "Key idea: Isolate the smallest input or code path that still fails."
   }
  ],
  "cluster": "Programming",
  "area": "Clean code, refactoring and debugging",
  "words": 62,
  "approved": true,
  "id": "seed-03"
 },
 {
  "paragraph": "A relational database stores data in tables linked by keys. A primary key uniquely identifies each row, and a foreign key refers to a row in another table. Indexes speed up searches but add cost to inserts and updates. Transactions group several changes so they succeed together or not at all, which keeps data consistent when something fails.",
  "questions": [
   {
    "type": "mcq",
    "text": "What does a foreign key do?",
    "options": [
     "Refers to a row in another table",
     "Encrypts a column",
     "Sorts a table",
     "Deletes duplicates"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "What is a drawback of an index?",
    "options": [
     "Slower inserts and updates",
     "Slower reads",
     "Less accurate data",
     "No primary key"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "A transaction applies all of its changes or none.",
    "answer": true
   },
   {
    "type": "short",
    "text": "Why add an index?",
    "key": "To speed up searches on a column.",
    "keywords": [
     "speed",
     "search",
     "fast",
     "lookup",
     "query"
    ],
    "rubric": "Key idea: To speed up searches on a column."
   },
   {
    "type": "short",
    "text": "What does a transaction protect against?",
    "key": "Partial updates that leave data inconsistent after a failure.",
    "keywords": [
     "partial",
     "consisten",
     "fail",
     "all or nothing",
     "atomic",
     "rollback"
    ],
    "rubric": "Key idea: Partial updates that leave data inconsistent after a failure."
   }
  ],
  "cluster": "Data and APIs",
  "area": "Relational databases and SQL",
  "words": 58,
  "approved": true,
  "id": "seed-04"
 },
 {
  "paragraph": "NoSQL databases trade some relational features for flexibility and scale. A document database stores nested JSON-like records, so related data can be embedded in one document and read in a single query. Key-value stores offer very fast lookups by key. Many NoSQL systems favour availability and horizontal scaling, which can mean eventual consistency instead of immediate agreement between replicas.",
  "questions": [
   {
    "type": "mcq",
    "text": "What does a document database store?",
    "options": [
     "Nested JSON-like records",
     "Only numbers",
     "Fixed rows only",
     "Images only"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "Eventual consistency means replicas...",
    "options": [
     "May briefly disagree before converging",
     "Never agree",
     "Always agree instantly",
     "Are deleted"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "Key-value stores are designed for fast lookups by key.",
    "answer": true
   },
   {
    "type": "short",
    "text": "Why embed related data in a document?",
    "key": "One read returns everything needed, avoiding joins.",
    "keywords": [
     "one",
     "single",
     "read",
     "join",
     "query",
     "together"
    ],
    "rubric": "Key idea: One read returns everything needed, avoiding joins."
   },
   {
    "type": "short",
    "text": "What is a cost of eventual consistency?",
    "key": "Readers may briefly see stale data.",
    "keywords": [
     "stale",
     "old",
     "outdated",
     "disagree",
     "inconsisten",
     "temporar"
    ],
    "rubric": "Key idea: Readers may briefly see stale data."
   }
  ],
  "cluster": "Data and APIs",
  "area": "NoSQL and data modelling",
  "words": 59,
  "approved": true,
  "id": "seed-05"
 },
 {
  "paragraph": "A REST API exposes resources through URLs and uses HTTP methods to act on them. GET reads a resource and should not change data, while POST creates one. PUT and DELETE are idempotent, meaning repeating the same request has the same effect as sending it once. Status codes report the result: 200 for success, 404 when a resource is missing and 500 for a server error.",
  "questions": [
   {
    "type": "mcq",
    "text": "Which method should not change data?",
    "options": [
     "GET",
     "POST",
     "PUT",
     "DELETE"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "Which status code means not found?",
    "options": [
     "404",
     "200",
     "500",
     "301"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "Idempotent means a repeated request has the same effect as one request.",
    "answer": true
   },
   {
    "type": "short",
    "text": "Why is DELETE idempotent?",
    "key": "Deleting twice leaves the same final state: the resource is gone.",
    "keywords": [
     "same",
     "state",
     "gone",
     "repeat",
     "twice",
     "once"
    ],
    "rubric": "Key idea: Deleting twice leaves the same final state: the resource is gone."
   },
   {
    "type": "short",
    "text": "When should an API return 500?",
    "key": "When the server fails unexpectedly, not because of a client mistake.",
    "keywords": [
     "server",
     "error",
     "fail",
     "unexpected",
     "not client"
    ],
    "rubric": "Key idea: When the server fails unexpectedly, not because of a client mistake."
   }
  ],
  "cluster": "Data and APIs",
  "area": "REST API design",
  "words": 66,
  "approved": true,
  "id": "seed-06"
 },
 {
  "paragraph": "A data pipeline moves data from sources to a store where it can be analysed. In ETL, data is extracted, transformed and then loaded; in ELT it is loaded first and transformed inside the warehouse. Batch pipelines process large chunks on a schedule, while streaming pipelines handle events continuously with low delay. Good pipelines are idempotent and monitored so reruns do not duplicate data.",
  "questions": [
   {
    "type": "mcq",
    "text": "What does ELT do differently from ETL?",
    "options": [
     "Transforms after loading",
     "Skips extraction",
     "Deletes sources",
     "Avoids storage"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "Which suits low-delay event processing?",
    "options": [
     "Streaming",
     "Batch",
     "Manual export",
     "Printing"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "Batch pipelines process data continuously with very low delay.",
    "answer": false
   },
   {
    "type": "short",
    "text": "Why should a pipeline be idempotent?",
    "key": "Reruns should not create duplicate or inconsistent data.",
    "keywords": [
     "rerun",
     "duplicate",
     "repeat",
     "retry",
     "same"
    ],
    "rubric": "Key idea: Reruns should not create duplicate or inconsistent data."
   },
   {
    "type": "short",
    "text": "Give one reason to use batch processing.",
    "key": "It is simple and efficient for large volumes that do not need instant results.",
    "keywords": [
     "large",
     "schedule",
     "volume",
     "efficien",
     "simple",
     "not urgent",
     "cost"
    ],
    "rubric": "Key idea: It is simple and efficient for large volumes that do not need instant results."
   }
  ],
  "cluster": "Data and APIs",
  "area": "Data engineering and pipelines",
  "words": 64,
  "approved": true,
  "id": "seed-07"
 },
 {
  "paragraph": "Supervised learning trains a model on labelled examples to predict labels for new data, while unsupervised learning finds structure in unlabelled data, such as clusters. A model that fits training data too closely and performs poorly on new data is overfitting. More data, simpler models or regularisation can reduce overfitting. Performance should be checked on data the model has not seen during training.",
  "questions": [
   {
    "type": "mcq",
    "text": "What is overfitting?",
    "options": [
     "Fitting training data too closely",
     "Training too fast",
     "Using too little memory",
     "Ignoring labels"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "Which task is unsupervised?",
    "options": [
     "Clustering",
     "Predicting prices from labelled sales",
     "Digit recognition with labels",
     "Spam detection with labels"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "Regularisation can reduce overfitting.",
    "answer": true
   },
   {
    "type": "short",
    "text": "How can you detect overfitting?",
    "key": "Training performance is high but performance on unseen data is poor.",
    "keywords": [
     "unseen",
     "validation",
     "test",
     "training",
     "gap",
     "poor"
    ],
    "rubric": "Key idea: Training performance is high but performance on unseen data is poor."
   },
   {
    "type": "short",
    "text": "Name one way to reduce overfitting.",
    "key": "Use more data, a simpler model, or regularisation.",
    "keywords": [
     "more data",
     "simpler",
     "regulari",
     "dropout",
     "early stop"
    ],
    "rubric": "Key idea: Use more data, a simpler model, or regularisation."
   }
  ],
  "cluster": "Data science, AI and ML",
  "area": "Machine learning fundamentals",
  "words": 63,
  "approved": true,
  "id": "seed-08"
 },
 {
  "paragraph": "Before training, data is cleaned, missing values are handled and features are scaled or encoded. Data leakage happens when information from the test set influences training, which makes results look better than they are. Accuracy can mislead on imbalanced data, so precision, recall and the F1 score are often reported. Cross-validation repeats training on different splits to give a more reliable estimate.",
  "questions": [
   {
    "type": "mcq",
    "text": "What is data leakage?",
    "options": [
     "Test information influencing training",
     "Losing a file",
     "Slow loading",
     "Encrypting data"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "Which metric helps on imbalanced data?",
    "options": [
     "Recall",
     "File size",
     "Epoch count",
     "Batch size"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "Cross-validation gives a more reliable estimate by using several splits.",
    "answer": true
   },
   {
    "type": "short",
    "text": "Why can accuracy mislead on imbalanced data?",
    "key": "A model can score high by always predicting the majority class.",
    "keywords": [
     "majority",
     "always",
     "imbalanc",
     "rare",
     "minority"
    ],
    "rubric": "Key idea: A model can score high by always predicting the majority class."
   },
   {
    "type": "short",
    "text": "Why avoid leakage?",
    "key": "It makes performance look better than it really will be.",
    "keywords": [
     "optimistic",
     "better",
     "inflat",
     "unrealistic",
     "real",
     "overestimat"
    ],
    "rubric": "Key idea: It makes performance look better than it really will be."
   }
  ],
  "cluster": "Data science, AI and ML",
  "area": "Data preparation and model evaluation",
  "words": 62,
  "approved": true,
  "id": "seed-09"
 },
 {
  "paragraph": "Neural networks are layers of connected units that learn weights by gradient descent. Backpropagation computes how each weight affects the error so it can be adjusted. Convolutional networks suit images because they reuse small filters across positions, while transformers use attention to relate all positions in a sequence. Large networks need a lot of data and compute, and a validation set helps decide when to stop training.",
  "questions": [
   {
    "type": "mcq",
    "text": "What does backpropagation compute?",
    "options": [
     "How weights affect the error",
     "The dataset size",
     "The GPU speed",
     "The file format"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "Which architecture reuses small filters on images?",
    "options": [
     "Convolutional network",
     "Decision tree",
     "Linear regression",
     "K-means"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "Transformers use attention to relate positions in a sequence.",
    "answer": true
   },
   {
    "type": "short",
    "text": "What does gradient descent do?",
    "key": "It adjusts weights step by step to reduce the error.",
    "keywords": [
     "weight",
     "reduce",
     "error",
     "loss",
     "step",
     "minimi"
    ],
    "rubric": "Key idea: It adjusts weights step by step to reduce the error."
   },
   {
    "type": "short",
    "text": "Why use a validation set?",
    "key": "To decide when to stop training and avoid overfitting.",
    "keywords": [
     "stop",
     "overfit",
     "tune",
     "unseen",
     "early"
    ],
    "rubric": "Key idea: To decide when to stop training and avoid overfitting."
   }
  ],
  "cluster": "Data science, AI and ML",
  "area": "Deep learning and neural networks",
  "words": 67,
  "approved": true,
  "id": "seed-10"
 },
 {
  "paragraph": "Large language models predict the next token and can generate fluent text, but they may produce confident errors known as hallucinations. Retrieval-augmented generation adds relevant documents to the prompt so answers are grounded in trusted sources. Prompts should be clear and may include examples. Applications should validate outputs, limit sensitive data sent to the model and measure quality with test sets.",
  "questions": [
   {
    "type": "mcq",
    "text": "What is a hallucination?",
    "options": [
     "A confident but wrong output",
     "A slow response",
     "A long prompt",
     "A saved file"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "What does retrieval-augmented generation add?",
    "options": [
     "Relevant documents in the prompt",
     "More GPUs",
     "A new language",
     "Encryption"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "LLM output should always be trusted without checking.",
    "answer": false
   },
   {
    "type": "short",
    "text": "How does RAG reduce hallucinations?",
    "key": "It grounds answers in retrieved trusted documents.",
    "keywords": [
     "ground",
     "document",
     "retriev",
     "source",
     "trusted",
     "context"
    ],
    "rubric": "Key idea: It grounds answers in retrieved trusted documents."
   },
   {
    "type": "short",
    "text": "Name one way to make an LLM application safer.",
    "key": "Validate outputs, protect sensitive data, or test quality.",
    "keywords": [
     "validat",
     "sensitive",
     "privacy",
     "test",
     "evaluat",
     "filter",
     "guardrail"
    ],
    "rubric": "Key idea: Validate outputs, protect sensitive data, or test quality."
   }
  ],
  "cluster": "Data science, AI and ML",
  "area": "Generative AI and LLM applications",
  "words": 61,
  "approved": true,
  "id": "seed-11"
 },
 {
  "paragraph": "MLOps applies engineering practice to machine learning: versioning data and models, automating training and deployment, and monitoring models in production. Data drift occurs when live data differs from training data and can quietly reduce accuracy. Responsible AI also checks fairness across groups, explains important predictions and protects personal data. People should review decisions that affect individuals.",
  "questions": [
   {
    "type": "mcq",
    "text": "What is data drift?",
    "options": [
     "Live data differs from training data",
     "A lost dataset",
     "A faster GPU",
     "A bug in the UI"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "What does production monitoring detect?",
    "options": [
     "Falling model quality",
     "Spelling errors",
     "Disk colour",
     "Typing speed"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "Fairness should be checked across different groups.",
    "answer": true
   },
   {
    "type": "short",
    "text": "Why version data and models?",
    "key": "To reproduce results and roll back to a known version.",
    "keywords": [
     "reproduc",
     "roll",
     "track",
     "version",
     "audit",
     "same result"
    ],
    "rubric": "Key idea: To reproduce results and roll back to a known version."
   },
   {
    "type": "short",
    "text": "Why keep humans in the loop for decisions about people?",
    "key": "To catch errors and bias and keep accountability.",
    "keywords": [
     "bias",
     "error",
     "account",
     "review",
     "oversight",
     "fair"
    ],
    "rubric": "Key idea: To catch errors and bias and keep accountability."
   }
  ],
  "cluster": "Data science, AI and ML",
  "area": "MLOps and responsible AI",
  "words": 56,
  "approved": true,
  "id": "seed-12"
 },
 {
  "paragraph": "A browser requests a page over HTTP, receives HTML and then loads the CSS and JavaScript it references. JavaScript runs on a single main thread, so long tasks can freeze the page. Asynchronous code, such as promises and fetch, lets the page keep responding while it waits for the network. Caching headers tell the browser how long it may reuse a response without asking the server again.",
  "questions": [
   {
    "type": "mcq",
    "text": "What can a long JavaScript task do?",
    "options": [
     "Freeze the page",
     "Speed up the network",
     "Delete the cache",
     "Close the tab"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "What do caching headers control?",
    "options": [
     "How long a response may be reused",
     "Page colour",
     "Font size",
     "Tab order"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "Asynchronous code lets a page stay responsive while waiting for the network.",
    "answer": true
   },
   {
    "type": "short",
    "text": "Why does a long task freeze the page?",
    "key": "JavaScript runs on one main thread, so nothing else runs meanwhile.",
    "keywords": [
     "single",
     "one",
     "main thread",
     "block",
     "nothing else"
    ],
    "rubric": "Key idea: JavaScript runs on one main thread, so nothing else runs meanwhile."
   },
   {
    "type": "short",
    "text": "What is the benefit of caching?",
    "key": "Fewer requests, so pages load faster and use less bandwidth.",
    "keywords": [
     "fewer",
     "faster",
     "bandwidth",
     "reuse",
     "load"
    ],
    "rubric": "Key idea: Fewer requests, so pages load faster and use less bandwidth."
   }
  ],
  "cluster": "Web and security",
  "area": "Web and browser fundamentals",
  "words": 67,
  "approved": true,
  "id": "seed-13"
 },
 {
  "paragraph": "Passwords must be stored as salted hashes, never as plain text, so a database leak does not reveal them. HTTPS encrypts traffic between browser and server. SQL injection happens when user input is placed into a query unchecked; parameterised queries prevent it. Cross-site scripting injects malicious script into a page, so output must be escaped. Multi-factor authentication adds a second proof of identity.",
  "questions": [
   {
    "type": "mcq",
    "text": "How should passwords be stored?",
    "options": [
     "As salted hashes",
     "As plain text",
     "As images",
     "In cookies"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "What prevents SQL injection?",
    "options": [
     "Parameterised queries",
     "Larger fonts",
     "Faster servers",
     "More cookies"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "HTTPS encrypts traffic between browser and server.",
    "answer": true
   },
   {
    "type": "short",
    "text": "Why salt password hashes?",
    "key": "So identical passwords have different hashes and precomputed attacks fail.",
    "keywords": [
     "identical",
     "different",
     "rainbow",
     "precomput",
     "unique"
    ],
    "rubric": "Key idea: So identical passwords have different hashes and precomputed attacks fail."
   },
   {
    "type": "short",
    "text": "What does multi-factor authentication add?",
    "key": "A second proof of identity beyond the password.",
    "keywords": [
     "second",
     "another",
     "extra",
     "factor",
     "code",
     "device"
    ],
    "rubric": "Key idea: A second proof of identity beyond the password."
   }
  ],
  "cluster": "Web and security",
  "area": "Web security and authentication",
  "words": 63,
  "approved": true,
  "id": "seed-14"
 },
 {
  "paragraph": "Data travels across networks as packets. TCP provides reliable, ordered delivery by acknowledging packets and resending lost ones, while UDP is faster but does not guarantee delivery. DNS translates domain names into IP addresses. A load balancer spreads requests across servers, and latency is the time a packet takes to reach its destination.",
  "questions": [
   {
    "type": "mcq",
    "text": "Which protocol guarantees ordered delivery?",
    "options": [
     "TCP",
     "UDP",
     "DNS",
     "ARP"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "What does DNS do?",
    "options": [
     "Translates names to IP addresses",
     "Encrypts email",
     "Stores files",
     "Draws pages"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "UDP guarantees delivery of every packet.",
    "answer": false
   },
   {
    "type": "short",
    "text": "Why is UDP used for live video?",
    "key": "It is faster, and a few lost packets matter less than delay.",
    "keywords": [
     "faster",
     "delay",
     "latency",
     "lost",
     "real-time",
     "overhead"
    ],
    "rubric": "Key idea: It is faster, and a few lost packets matter less than delay."
   },
   {
    "type": "short",
    "text": "What does a load balancer do?",
    "key": "Spreads requests across several servers.",
    "keywords": [
     "spread",
     "distribut",
     "several",
     "multiple",
     "servers"
    ],
    "rubric": "Key idea: Spreads requests across several servers."
   }
  ],
  "cluster": "Web and security",
  "area": "Computer networking",
  "words": 53,
  "approved": true,
  "id": "seed-15"
 },
 {
  "paragraph": "A race condition occurs when threads access shared data at the same time and the result depends on timing. Locks and atomic operations prevent this by letting one thread update the data at a time. Careless locking can cause a deadlock, where each thread waits for a resource held by the other. Using immutable data or message passing reduces the need for locks.",
  "questions": [
   {
    "type": "mcq",
    "text": "What causes a race condition?",
    "options": [
     "Unsynchronised access to shared data",
     "Too much memory",
     "A slow disk",
     "A long variable name"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "What is a deadlock?",
    "options": [
     "Threads waiting on each other forever",
     "A fast thread",
     "A crashed disk",
     "A cached value"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "Immutable data reduces the need for locks.",
    "answer": true
   },
   {
    "type": "short",
    "text": "How does a lock prevent a race condition?",
    "key": "Only one thread can update the shared data at a time.",
    "keywords": [
     "one thread",
     "one at a time",
     "exclusive",
     "mutual",
     "shared"
    ],
    "rubric": "Key idea: Only one thread can update the shared data at a time."
   },
   {
    "type": "short",
    "text": "Why can adding more locks hurt?",
    "key": "It raises the risk of deadlock and slows the program.",
    "keywords": [
     "deadlock",
     "slow",
     "contention",
     "wait"
    ],
    "rubric": "Key idea: It raises the risk of deadlock and slows the program."
   }
  ],
  "cluster": "Systems",
  "area": "Concurrency and multithreading",
  "words": 63,
  "approved": true,
  "id": "seed-16"
 },
 {
  "paragraph": "The operating system schedules processes on the CPU, manages memory and controls access to devices. Each process has its own virtual address space, which isolates it from others. The stack stores function calls and local variables, while the heap holds data allocated at run time. A memory leak occurs when allocated memory is never released, and a stack overflow happens when calls nest too deeply.",
  "questions": [
   {
    "type": "mcq",
    "text": "What does virtual memory give each process?",
    "options": [
     "Its own address space",
     "A faster CPU",
     "More disk space",
     "A new kernel"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "Where are local variables stored?",
    "options": [
     "Stack",
     "Heap",
     "Network",
     "Log file"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "A memory leak means allocated memory is never released.",
    "answer": true
   },
   {
    "type": "short",
    "text": "Why is process isolation useful?",
    "key": "One process cannot corrupt another process's memory.",
    "keywords": [
     "corrupt",
     "crash",
     "protect",
     "isolat",
     "another",
     "secur"
    ],
    "rubric": "Key idea: One process cannot corrupt another process's memory."
   },
   {
    "type": "short",
    "text": "What causes a stack overflow?",
    "key": "Calls nested too deeply, such as unbounded recursion.",
    "keywords": [
     "recurs",
     "deep",
     "nest",
     "too many",
     "unbounded"
    ],
    "rubric": "Key idea: Calls nested too deeply, such as unbounded recursion."
   }
  ],
  "cluster": "Systems",
  "area": "Operating systems and memory",
  "words": 65,
  "approved": true,
  "id": "seed-17"
 },
 {
  "paragraph": "A container packages an application with its dependencies so it runs the same on any machine. Unlike a virtual machine, containers share the host operating system kernel, so they start quickly and use fewer resources. Orchestrators such as Kubernetes restart failed containers and scale replicas up or down. Cloud services are billed by use, so unused resources should be shut down.",
  "questions": [
   {
    "type": "mcq",
    "text": "What do containers share with the host?",
    "options": [
     "The operating system kernel",
     "A full guest OS",
     "The BIOS",
     "A hypervisor disk"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "What does an orchestrator do?",
    "options": [
     "Restarts and scales containers",
     "Writes code",
     "Draws interfaces",
     "Prints logs"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "Containers include a full separate operating system kernel.",
    "answer": false
   },
   {
    "type": "short",
    "text": "Why do containers start faster than VMs?",
    "key": "They share the host kernel instead of booting a full OS.",
    "keywords": [
     "share",
     "kernel",
     "boot",
     "lightweight",
     "host"
    ],
    "rubric": "Key idea: They share the host kernel instead of booting a full OS."
   },
   {
    "type": "short",
    "text": "Why shut down unused cloud resources?",
    "key": "They are billed by use, so idle resources waste money.",
    "keywords": [
     "cost",
     "bill",
     "money",
     "pay",
     "idle"
    ],
    "rubric": "Key idea: They are billed by use, so idle resources waste money."
   }
  ],
  "cluster": "Systems",
  "area": "Cloud and containers",
  "words": 61,
  "approved": true,
  "id": "seed-18"
 },
 {
  "paragraph": "Continuous integration merges code changes often and runs automated builds and tests on every change, so problems are found early. Continuous delivery keeps the software always ready to release, and continuous deployment releases each passing change automatically. Infrastructure as code describes servers in versioned files, making environments repeatable. Monitoring shows whether a release is healthy, and rollbacks restore the previous version quickly.",
  "questions": [
   {
    "type": "mcq",
    "text": "What does CI run on every change?",
    "options": [
     "Automated builds and tests",
     "Manual reviews only",
     "Design meetings",
     "Backups"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "What does infrastructure as code give?",
    "options": [
     "Repeatable environments",
     "Faster typing",
     "Bigger screens",
     "Free hosting"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "Rollbacks restore a previous version.",
    "answer": true
   },
   {
    "type": "short",
    "text": "Why merge changes often in CI?",
    "key": "Integration problems are found early while changes are small.",
    "keywords": [
     "early",
     "small",
     "conflict",
     "quickly",
     "feedback"
    ],
    "rubric": "Key idea: Integration problems are found early while changes are small."
   },
   {
    "type": "short",
    "text": "How does monitoring help after a release?",
    "key": "It shows whether the release is healthy and triggers alerts or rollback.",
    "keywords": [
     "health",
     "alert",
     "error",
     "rollback",
     "issue",
     "detect"
    ],
    "rubric": "Key idea: It shows whether the release is healthy and triggers alerts or rollback."
   }
  ],
  "cluster": "Systems",
  "area": "CI/CD and DevOps",
  "words": 62,
  "approved": true,
  "id": "seed-19"
 },
 {
  "paragraph": "Unit tests check small pieces of code in isolation, while integration tests check that components work together. A test suite should be fast, repeatable and independent of the order of tests. Test doubles such as mocks replace slow or unreliable dependencies. High code coverage shows which lines ran, but it does not prove the tests check the right behaviour.",
  "questions": [
   {
    "type": "mcq",
    "text": "What do unit tests check?",
    "options": [
     "Small pieces in isolation",
     "The whole system only",
     "Server hardware",
     "User moods"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "What is a mock used for?",
    "options": [
     "Replacing a dependency",
     "Compiling code",
     "Drawing charts",
     "Emailing users"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "High coverage proves the tests check the right behaviour.",
    "answer": false
   },
   {
    "type": "short",
    "text": "Why should tests be independent?",
    "key": "Order or earlier tests should not change results, so failures are reliable.",
    "keywords": [
     "order",
     "independen",
     "reliab",
     "isolat",
     "repeat",
     "flaky"
    ],
    "rubric": "Key idea: Order or earlier tests should not change results, so failures are reliable."
   },
   {
    "type": "short",
    "text": "Why use mocks?",
    "key": "To replace slow or unreliable dependencies in tests.",
    "keywords": [
     "slow",
     "unreliable",
     "dependenc",
     "isolat",
     "external",
     "replace"
    ],
    "rubric": "Key idea: To replace slow or unreliable dependencies in tests."
   }
  ],
  "cluster": "Engineering practice",
  "area": "Software testing and quality",
  "words": 59,
  "approved": true,
  "id": "seed-20"
 },
 {
  "paragraph": "Version control records the history of a project so changes can be reviewed and undone. In Git, a branch lets you work on a feature without affecting the main line, and a merge combines the work again. A merge conflict occurs when two changes edit the same lines and Git cannot decide which to keep. Small, focused commits with clear messages make reviews and rollbacks easier.",
  "questions": [
   {
    "type": "mcq",
    "text": "What does a branch allow?",
    "options": [
     "Work without affecting the main line",
     "Deleting history",
     "Faster internet",
     "Automatic testing only"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "When does a merge conflict occur?",
    "options": [
     "Two changes edit the same lines",
     "A file is too small",
     "A branch is named badly",
     "The network is slow"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "Small focused commits make rollbacks easier.",
    "answer": true
   },
   {
    "type": "short",
    "text": "How do you resolve a merge conflict?",
    "key": "Edit the conflicting lines to the intended result, then commit the merge.",
    "keywords": [
     "edit",
     "choose",
     "decide",
     "resolve",
     "commit",
     "manual"
    ],
    "rubric": "Key idea: Edit the conflicting lines to the intended result, then commit the merge."
   },
   {
    "type": "short",
    "text": "Why write clear commit messages?",
    "key": "They explain why a change was made and ease review.",
    "keywords": [
     "explain",
     "why",
     "review",
     "history",
     "understand"
    ],
    "rubric": "Key idea: They explain why a change was made and ease review."
   }
  ],
  "cluster": "Engineering practice",
  "area": "Version control and collaboration",
  "words": 66,
  "approved": true,
  "id": "seed-21"
 },
 {
  "paragraph": "Architecture describes how a system is divided into components and how they communicate. A monolith deploys everything together and is simple to start, while microservices split the system into independently deployable services that can scale separately but add network complexity. Caching, queues and read replicas help a system handle more load. Scaling out adds more machines, whereas scaling up gives one machine more power.",
  "questions": [
   {
    "type": "mcq",
    "text": "What does scaling out mean?",
    "options": [
     "Adding more machines",
     "A faster CPU for one machine",
     "Deleting servers",
     "Compressing files"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "What is an advantage of microservices?",
    "options": [
     "Services scale independently",
     "No network calls",
     "One shared database always",
     "Simpler debugging"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "A monolith deploys all parts together.",
    "answer": true
   },
   {
    "type": "short",
    "text": "What is a cost of microservices?",
    "key": "More network communication and operational complexity.",
    "keywords": [
     "network",
     "complex",
     "latency",
     "operat",
     "distribut",
     "overhead"
    ],
    "rubric": "Key idea: More network communication and operational complexity."
   },
   {
    "type": "short",
    "text": "How does a cache help handle load?",
    "key": "It serves repeated requests quickly without recomputing or hitting the database.",
    "keywords": [
     "repeat",
     "fast",
     "database",
     "reuse",
     "avoid",
     "recomput"
    ],
    "rubric": "Key idea: It serves repeated requests quickly without recomputing or hitting the database."
   }
  ],
  "cluster": "Engineering practice",
  "area": "Software architecture and scalability",
  "words": 64,
  "approved": true,
  "id": "seed-22"
 },
 {
  "paragraph": "Requirements describe what a system must do and the qualities it needs, such as speed and security. Good requirements are clear, testable and agreed with stakeholders. The software development life cycle covers planning, design, building, testing, release and maintenance. Agile teams work in short iterations, deliver working software often and adapt to feedback instead of fixing every detail in advance.",
  "questions": [
   {
    "type": "mcq",
    "text": "What makes a requirement good?",
    "options": [
     "Clear and testable",
     "Long and vague",
     "Secret",
     "Unchangeable"
    ],
    "answer": 0
   },
   {
    "type": "mcq",
    "text": "What do Agile teams deliver often?",
    "options": [
     "Working software",
     "Only documents",
     "Only designs",
     "Only budgets"
    ],
    "answer": 0
   },
   {
    "type": "tf",
    "text": "Agile teams adapt to feedback.",
    "answer": true
   },
   {
    "type": "short",
    "text": "Why must requirements be testable?",
    "key": "So you can check objectively whether they are met.",
    "keywords": [
     "check",
     "verify",
     "objectiv",
     "measur",
     "met",
     "accept"
    ],
    "rubric": "Key idea: So you can check objectively whether they are met."
   },
   {
    "type": "short",
    "text": "Name one benefit of short iterations.",
    "key": "Early feedback and the ability to change direction.",
    "keywords": [
     "feedback",
     "adapt",
     "change",
     "early",
     "risk"
    ],
    "rubric": "Key idea: Early feedback and the ability to change direction."
   }
  ],
  "cluster": "Engineering practice",
  "area": "Requirements, Agile and SDLC",
  "words": 60,
  "approved": true,
  "id": "seed-23"
 }
];
export const PLAN = [["Programming", "Data and APIs"], ["Data science, AI and ML"], ["Web and security"], ["Systems"], ["Engineering practice"]];
