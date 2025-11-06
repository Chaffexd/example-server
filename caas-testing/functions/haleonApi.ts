import type {
  FunctionEventHandler,
  FunctionEventType,
  FunctionTypeEnum,
} from '@contentful/node-apps-toolkit';

type InstallationParameters = {
  apiEndpoint: string; // This will now be your local GraphQL endpoint (http://localhost:4000/graphql)
  url: string;
};

type EventHandler = FunctionEventHandler<FunctionEventType, InstallationParameters>;
type QueryHandler = FunctionEventHandler<FunctionTypeEnum.GraphqlQuery, InstallationParameters>;
type FieldMappingHandler = FunctionEventHandler<FunctionTypeEnum.GraphqlFieldMapping>;

//
// ✅ FIELD MAPPING
// Tells Contentful that your external item is a "Product"
//
const fieldMappingHandler: FieldMappingHandler = (event) => {
  const fields = event.fields.map(({ contentTypeId, field }) => ({
    contentTypeId,
    fieldId: field.id,
    graphQLOutputType: 'Product',         
    graphQLQueryField: 'product',         
    graphQLQueryArguments: { id: '' },  
  }));

  return {
    namespace: 'HaleonAPI',  // ✅ avoids naming collisions
    fields,
  };
};

const queryHandler: QueryHandler = async (event, context) => {
  let apiUrl = context.appInstallationParameters.apiEndpoint;

  if (!apiUrl) {
    apiUrl = 'http://localhost:4000/graphql'; 
    console.warn(`No API url configured, falling back to '${apiUrl}'`);
  }

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      query: event.query,
      operationName: event.operationName,
      variables: event.variables,
    }),
  });

  return response.json();
};

export const handler: EventHandler = (event, context) => {
  if (event.type === 'graphql.field.mapping') {
    return fieldMappingHandler(event, context);
  }

  if (event.type === 'graphql.query') {
    return queryHandler(event, context);
  }

  throw new Error('Unknown Event type');
};
