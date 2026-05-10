import json
import ollama

def generate_test_plan(requirement_text, feedback=None):

    user_message = f"Requirement:\n{requirement_text}"
    if feedback:
        user_message += f"\n\nReviewer Feedback:\n{feedback}"

    print("\n🤖 Agent 1 is thinking... (running locally)")

    response = ollama.chat(
        model="llama3.2",
        messages=[
            {
                "role": "system",
                "content": """You are a senior QA lead. Given a software requirement,
                generate a structured test plan in JSON format with these fields:
                {
                    "scope": "what is being tested",
                    "risk_areas": ["list of high risk areas"],
                    "coverage_matrix": ["list of features to cover"],
                    "test_approach": "manual, automation, or mixed",
                    "entry_criteria": "when to start testing",
                    "exit_criteria": "when testing is done"
                }
                Return ONLY valid JSON, no extra text, no markdown."""
            },
            {
                "role": "user",
                "content": user_message
            }
        ]
    )

    raw = response["message"]["content"].strip()

    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]
    raw = raw.strip()

    plan = json.loads(raw)
    return plan


def human_review_gate_1(test_plan):

    print("\n" + "="*60)
    print("👤 HUMAN REVIEW GATE 1 — QA Lead Approval Required")
    print("="*60)
    print("\n📋 Generated Test Plan:")
    print(json.dumps(test_plan, indent=2))
    print("\n" + "="*60)

    decision = input("\n✅ Approve this test plan? (yes / no): ").strip().lower()

    if decision == "no":
        feedback = input("📝 Enter your feedback: ").strip()
        return False, feedback

    return True, None