import json
import ollama

def generate_test_cases(approved_plan):

    print("\n🤖 Agent 2 is thinking... generating test cases")

    response = ollama.chat(
        model="llama3.2",
        messages=[
            {
                "role": "system",
                "content": """You are a QA engineer. Generate detailed test cases from a test plan.
                Return a JSON array where each item has:
                {
                    "id": "TC001",
                    "title": "test case title",
                    "preconditions": "what must be true before test",
                    "steps": ["step 1", "step 2", "step 3"],
                    "expected_result": "what should happen",
                    "tag": "automate"
                }
                tag must be one of: manual, automate, hybrid
                Generate at least 6 test cases.
                Return ONLY valid JSON array, no markdown, no extra text."""
            },
            {
                "role": "user",
                "content": f"Generate test cases from this plan:\n{json.dumps(approved_plan, indent=2)}"
            }
        ]
    )

    raw = response["message"]["content"].strip()

    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]
    raw = raw.strip()

    cases = json.loads(raw)

    with open("outputs/test_cases.json", "w") as f:
        json.dump(cases, f, indent=2)

    print(f"\n✅ {len(cases)} test cases generated and saved!")

    auto_cases   = [c for c in cases if c["tag"] == "automate"]
    manual_cases = [c for c in cases if c["tag"] == "manual"]
    hybrid_cases = [c for c in cases if c["tag"] == "hybrid"]

    print(f"   🤖 Automate: {len(auto_cases)} cases → going to Agent 3")
    print(f"   👤 Manual:   {len(manual_cases)} cases → done here")
    print(f"   🔀 Hybrid:   {len(hybrid_cases)} cases → done here")

    return cases, auto_cases