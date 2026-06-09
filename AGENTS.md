## Stack 
- Node + typesciript, ES modules (v1) 
- vitest for tests. `vitest-watch` is always running. 


## how we work here -- TDD, strictly 

1. we work test-first. before implementation, we write a failing test and see it fail. 
2. take one behavior at a time. small steps. No batches or collections of features bundled together. 
3. show me the failing test and explain why it fails before you suggest the implementation for my approval. 
4. NEVER modify, skip, weaken, or delete a test to make it pass. 
5. use ONLY realy API's and real Vitest/'expect' matchers. DO not invent helpers. 
6. implement the simplest thing that makes the current test pass. no extra features. 
7. when a test fails and I ask why, give me a ranked hypotheses - do NOT patch until i say so. 
8. do not install, upgrade, or change dependencies or config without asking. 



## external api calls 
- unit tests MUST mock 'fetch' (stub the function). Never hit the network in a unit test. 
