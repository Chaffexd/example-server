import { useQuery } from '@tanstack/react-query';
import request from 'graphql-request';
import { useSDK } from '@contentful/react-apps-toolkit';
import { ConfigAppSDK } from '@contentful/app-sdk';

import type { Products } from '../typings';
import * as queries from './queries';

type HookResult = {
  products?: Products;
  isLoading: boolean;
};

export function useProducts(): HookResult {
  const sdk = useSDK<ConfigAppSDK>();

  const apiEndpoint =
    sdk.parameters.installation?.apiEndpoint || 'http://localhost:4000/graphql';

  const { isLoading, data: products } = useQuery<Products>({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await request(apiEndpoint, queries.productsQuery);
      return res.products; 
    },
    retry: false,
  });

  return { products, isLoading };
}
