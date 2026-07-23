from fastapi import APIRouter

router=APIRouter()
@router.get("/users")
def get_data():
    return "Get Data"

def patch_data