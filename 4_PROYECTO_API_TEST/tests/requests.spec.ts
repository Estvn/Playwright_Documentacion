import { test, expect } from '@playwright/test';

test('GET Request Example', async ({ request }) => {

  const response = await request.get("/todos/1");
  console.log(response.headers())
  console.log(response.status())
  console.log(response.url())
  console.log(response.statusText())
  await expect(response.status()).toEqual(200);
  await expect(response.status()).toBe(200);
  await expect(response.status()).toStrictEqual(200);
  await expect(response.ok()).toBeDefined();
});

test('POST Request Example', async ({ request }) => {

  const response = await request.post(
    "/posts", 
    {data:{
      "userId":1,
      "id":1,
      "title": "Haciendo POST xd",
      "body": "no se xd"
    }} 
  );
  console.log(response.headers())
  console.log(response.status())
  console.log(response.url())
  console.log(response.statusText())
  await expect(response.status()).toEqual(201);
  await expect(response.status()).toBe(201);
  await expect(response.status()).toStrictEqual(201);
  await expect(response.ok()).toBeDefined();
});

test('PUT Request Example', async ({ request }) => {

  const response = await request.put(
    "/posts/1", 
    {data:{
      "userId":1,
      "id":1,
      "title": "Actualizando con PUT xd",
      "body": "no se xd"
    }} 
  );
  console.log(response.headers())
  console.log(response.status())
  console.log(response.url())
  console.log(response.statusText())
  await expect(response.status()).toEqual(200);
  await expect(response.status()).toBe(200);
  await expect(response.status()).toStrictEqual(200);
  await expect(response.ok()).toBeDefined();
});

test('DELETE Request Example', async ({ request }) => {

  const response = await request.delete("/posts/1");
  console.log(response.headers())
  console.log(response.status())
  console.log(response.url())
  console.log(response.statusText())
  await expect(response.status()).toEqual(200);
  await expect(response.status()).toBe(200);
  await expect(response.status()).toStrictEqual(200);
  await expect(response.ok()).toBeDefined();
});




