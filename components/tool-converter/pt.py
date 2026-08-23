import boto3

client = boto3.client("bedrock-runtime", region_name="us-east-1")

# Replaces: openai.ChatCompletion.create(model="...", messages=[...])
response = client.converse(
    modelId="anthropic.claude-3-5-sonnet-20241022-v2:0",
    system=[{"text": "You are a helpful assistant."}],
    messages=[
        {"role": "user", "content": [{"text": "What is AWS Lambda?"}]}
    ]
)

print(response["output"]["message"]["content"][0]["text"])
