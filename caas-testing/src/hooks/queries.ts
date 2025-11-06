import { gql } from "graphql-request";

export const productsQuery = gql`
  query {
    products {
      id
      title
      image
      range
      price
    }
  }
`;

export const productQuery = gql`
  query ($id: ID!) {
    product(id: $id) {
      id
      title
      image
      range
      price
    }
  }
`;
