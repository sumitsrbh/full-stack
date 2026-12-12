import {
  SQSClient,
  SendMessageCommand
} from "@aws-sdk/client-sqs";

const sqs = new SQSClient({
  region: "ap-south-1"
});

export const handler = async (event) => {
  const order = await createOrder(event);

  await sqs.send(new SendMessageCommand({
    QueueUrl: process.env.QUEUE_URL,
    MessageBody: JSON.stringify({
      orderId: order.id,
      eventType: "ORDER_CREATED"
    })
  }));

  return {
    statusCode: 201,
    body: JSON.stringify(order)
  };
};