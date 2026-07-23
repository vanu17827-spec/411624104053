list=[1,2,3.14,"Hello",True]
list.append("Tomorrow")
list.pop(3)
print(list)

employee = {
    "name": "Vanisha",
    "age": 18,
    "salary": 35000
}

print(employee)
import json
res=json.dumps(employee)
print(res)
print(type(res))
with open("users.json","r") as file:
    data =json.load(file)
print(data)
print(type(data))