from typing import List, Dict

def decompose_task(raw_task: str) -> List[Dict]:
    """
    Stub for decomposing a raw task string into subtasks.
    Values will be replaced by Gemini/GPT in future steps.
    """
    # Simple stub implementation
    return [
        {"id": 1, "description": f"Processed: {raw_task}", "assigned_to": "local_agent_1"}
    ]
