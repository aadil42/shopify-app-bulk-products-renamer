import { json } from "@remix-run/node";
import { authenticate } from "../shopify.server";

export async function action({ request }) {
  const { admin } = await authenticate.admin(request);
  
  const { oldTitle, newTitle } = await request.json();

  // Step 1 - Find all products with oldTitle
  const searchResponse = await admin.graphql(`
    query {
      products(first: 50, query: "title:${oldTitle}") {
        edges {
          node {
            id
            title
          }
        }
      }
    }
  `);

  const searchData = await searchResponse.json();
  const products = searchData.data.products.edges;

  // Step 2 - If no products found
  if (products.length === 0) {
    return json({ success: false });
  }

  // Step 3 - Update all found products
  for (const { node } of products) {
    await admin.graphql(`
      mutation {
        productUpdate(input: {
          id: "${node.id}",
          title: "${newTitle}"
        }) {
          product {
            id
            title
          }
        }
      }
    `);
  }

  // Step 4 - Return success
  return json({ 
    success: true, 
    updatedCount: products.length 
  });
}