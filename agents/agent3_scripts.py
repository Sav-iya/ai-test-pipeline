import json
import ollama

def generate_playwright_script(test_case):

    print(f"\n🤖 Agent 3 writing script for: {test_case['title']}")

    response = ollama.chat(
        model="llama3.2",
        messages=[
            {
                "role": "system",
                "content": """You are a Playwright automation expert.
                Write a complete Playwright test script in JavaScript using Page Object Model.
                Give TWO code blocks:
                1. PageObject class with locators and actions
                2. Test spec file using the page object
                Use async/await, descriptive names, comments, test.describe blocks, expect assertions."""
            },
            {
                "role": "user",
                "content": f"""Write Playwright script for:
ID: {test_case['id']}
Title: {test_case['title']}
Preconditions: {test_case['preconditions']}
Steps: {json.dumps(test_case['steps'], indent=2)}
Expected Result: {test_case['expected_result']}"""
            }
        ]
    )

    script_content = response["message"]["content"]

    filename = f"outputs/scripts/{test_case['id']}.spec.js"
    with open(filename, "w") as f:
        f.write(script_content)

    print(f"   ✅ Script saved → {filename}")
    return script_content, filename


def human_review_gate_2(script_files):

    print("\n" + "="*60)
    print("👤 HUMAN REVIEW GATE 2 — Engineer Script Review")
    print("="*60)
    print("\n📁 Scripts saved to outputs/scripts/:")
    for f in script_files:
        print(f"   → {f}")
    print("\nReview the scripts in VS Code.")
    print("="*60)

    decision = input("\n✅ Approve all scripts for PR? (yes / no): ").strip().lower()

    if decision == "no":
        feedback = input("📝 Enter feedback: ").strip()
        return False, feedback

    return True, None