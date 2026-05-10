# main.py — MASTER PIPELINE CONTROLLER
# This file connects all 3 agents together in the correct sequence.
# Think of this as the "manager" that tells each agent when to start.

import json
from agents.agent1_test_plan import generate_test_plan, human_review_gate_1
from agents.agent2_test_cases import generate_test_cases
from agents.agent3_scripts import generate_playwright_script, human_review_gate_2

def run_pipeline():
    
    print("\n" + "🚀 "*15)
    print("   AI MOBILE AUTOMATION PIPELINE — STARTING")
    print("🚀 "*15)
    
    # ─────────────────────────────────────────
    # INPUT — Get the requirement from the user
    # ─────────────────────────────────────────
    print("\n📥 Enter your requirement below.")
    print("Example: 'Test the login screen of a mobile app with email, password, Google login, and forgot password flow'")
    print()
    requirement = input("Your requirement: ").strip()
    
    if not requirement:
        # Use a default for demo purposes
        requirement = """
        Mobile app login screen with:
        - Email and password login
        - Google OAuth login  
        - Forgot password flow
        - Input validation (empty fields, wrong format)
        - Session management after login
        """
        print("Using demo requirement...")
    
    # ─────────────────────────────────────────
    # AGENT 1 — Generate Test Plan
    # ─────────────────────────────────────────
    print("\n" + "─"*60)
    print("PHASE 1: TEST PLAN GENERATION")
    print("─"*60)
    
    test_plan = generate_test_plan(requirement)
    
    # Human Review Gate 1 — loop until approved
    approved = False
    feedback = None
    
    while not approved:
        if feedback:
            print("\n🔄 Regenerating test plan with your feedback...")
            test_plan = generate_test_plan(requirement, feedback)
        
        approved, feedback = human_review_gate_1(test_plan)
        
        if not approved:
            print("\n❌ Plan rejected. Sending feedback back to Agent 1...")
    
    print("\n✅ Test Plan APPROVED by QA Lead!")
    
    # Save approved plan
    with open("outputs/approved_test_plan.json", "w") as f:
        json.dump(test_plan, f, indent=2)
    
    # ─────────────────────────────────────────
    # AGENT 2 — Generate Test Cases
    # ─────────────────────────────────────────
    print("\n" + "─"*60)
    print("PHASE 2: TEST CASE GENERATION")
    print("─"*60)
    
    all_cases, auto_cases = generate_test_cases(test_plan)
    
    print(f"\n📊 Test Case Summary saved to outputs/test_cases.json")
    
    # ─────────────────────────────────────────
    # AGENT 3 — Generate Automation Scripts
    # ─────────────────────────────────────────
    print("\n" + "─"*60)
    print("PHASE 3: AUTOMATION SCRIPT GENERATION")
    print("─"*60)
    
    if not auto_cases:
        print("⚠️ No automate-tagged cases found. Skipping Agent 3.")
    else:
        script_files = []
        
        # Generate script for each automate case
        for case in auto_cases:
            script, filepath = generate_playwright_script(case)
            script_files.append(filepath)
        
        # Human Review Gate 2 — loop until approved
        approved = False
        feedback = None
        
        while not approved:
            if feedback:
                print(f"\n🔄 Note: Manually update scripts based on feedback: {feedback}")
                input("Press Enter when you've updated the scripts...")
            
            approved, feedback = human_review_gate_2(script_files)
            
            if not approved:
                print("\n❌ Scripts need revision...")
        
        print("\n✅ Scripts APPROVED by Engineer!")
    
    # ─────────────────────────────────────────
    # FINAL OUTPUT
    # ─────────────────────────────────────────
    print("\n" + "🎉 "*15)
    print("   PIPELINE COMPLETE!")
    print("🎉 "*15)
    print("\n📁 Your outputs are in:")
    print("   outputs/approved_test_plan.json  ← Approved test plan")
    print("   outputs/test_cases.json          ← All test cases with tags")
    print("   outputs/scripts/                 ← Playwright automation scripts")
    print("\n🚀 These scripts are ready to be committed to GitHub!")
    print("\nNext step: git add . && git commit -m 'AI generated test scripts'")


# Entry point
if __name__ == "__main__":
    run_pipeline()