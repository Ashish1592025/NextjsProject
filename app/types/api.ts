export interface paths {
  '/api/drugs/{id}': {
    get: {
      parameters: {
        path: {
          id: string;
        };
      };
      responses: {
        200: {
          content: {
            'application/json': components['schemas']['Drug'];
          };
        };
        404: {
          content: {
            'application/json': components['schemas']['Error'];
          };
        };
        500: {
          content: {
            'application/json': components['schemas']['Error'];
          };
        };
      };
    };
  };
}

export interface components {
  schemas: {
    Drug: {
      id: string;
      name: string;
      score: number;
      description?: string;
      dosage?: string;
      sideEffects?: string[];
      contraindications?: string[];
      manufacturer?: string;
      approvedDate?: string;
    };
    Error: {
      error: string;
    };
  };
}