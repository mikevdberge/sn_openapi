import "../../libs/shim/expect.js";
import "../../libs/shim/jsonSchema.js";
import "../../libs/shim/urijs.js";
import URI from "../../libs/urijs.js";

postman[Symbol.for("define")]({
  name: "Retrieves actionable LCM Calendar items",
  id: "22fa8ecc-f0f0-40ac-82d6-204ea6fcbac3",
  method: "GET",
  address:
    "{{baseUrl}}/api/x_ingg2_lcm_snapi/lcm/lcm_calendar/actionable_items/df1659ad1ba3a110f14c42a0f54bcbf8",
  headers: {
    Accept: "application/json"
  },
  post(response) {
    // Validate status 2xx
    pm.test(
      "[GET]==/api/x_ingg2_lcm_snapi/lcm/lcm_calendar/actionable_items/:id - Status code is 2xx",
      function() {
        pm.response.to.be.success;
      }
    );

    // Validate response time
    pm.test(
      "[GET]==/api/x_ingg2_lcm_snapi/lcm/lcm_calendar/actionable_items/:id - Response time is less than 2000ms",
      function() {
        pm.expect(pm.response.responseTime).to.be.below(2000);
      }
    );

    // Validate if response has JSON Body
    pm.test(
      "[GET]==/api/x_ingg2_lcm_snapi/lcm/lcm_calendar/actionable_items/:id - Response has JSON Body",
      function() {
        pm.response.to.have.jsonBody();
      }
    );

    // Response Validation
    const schema = {
      type: "object",
      properties: {
        result: {
          type: "object",
          properties: {
            httpStatus: {
              description: "the returned HTTP Status",
              type: "integer"
            },
            "next cursor": {
              description:
                "used in cursorbased pagination. position of the next actionable lcm item to be returned. typically the value to pass as cursor in next call. empty when there are no more records to return.",
              type: "string"
            },
            "records returned in this call": {
              description:
                "the number of actionable LCM items returned in this call",
              type: "integer"
            },
            "timestamp total determination": {
              description:
                "timestamp on which total actionable LCM items was determined",
              type: "string",
              format: "date-time"
            },
            "total actionable LCM items": {
              description:
                "the total number of actionable LCM items for the given Business Application",
              type: "integer"
            },
            data: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  Active: {
                    description:
                      "indicates whether this LCM item is active. active indicates if data is (still) delivered on the LCM item.",
                    type: "boolean"
                  },
                  "False Positive": {
                    description:
                      "indicates whether this LCM item is a false positive. false positive says something about the accuracy of the delivered data.",
                    type: "boolean"
                  },
                  "False Positive Justification": {
                    description:
                      "justification for why false positive field has been set to true",
                    type: "string"
                  },
                  "LCM Status": {
                    description: "status of the LCM item",
                    type: "string",
                    enum: ["Supported", "To be migrated", "Unsupported"]
                  },
                  Publisher: {
                    description: "the publisher of the software",
                    type: "string"
                  },
                  Product: {
                    description: "the software product",
                    type: "string"
                  },
                  Version: {
                    description:
                      "the normalized version of the software product",
                    type: "string"
                  },
                  Edition: {
                    description: "the edition of the software product",
                    type: "string"
                  },
                  "Discovery model": {
                    description: "primary display name of the discovery model",
                    type: "string"
                  },
                  "Business Application": {
                    type: "object",
                    properties: {
                      "ING Identifier": {
                        description: "the ING Identifier of the CI",
                        type: "string"
                      },
                      Name: {
                        description: "the name of the CI",
                        type: "string"
                      }
                    }
                  },
                  Host: {
                    allOf: [
                      {
                        description:
                          "The first node encountered going down the stack from the Business Application towards the Software Installation"
                      },
                      {
                        type: "object",
                        properties: {
                          "ING Identifier": {
                            description: "the ING Identifier of the CI",
                            type: "string"
                          },
                          Name: {
                            description: "the name of the CI",
                            type: "string"
                          }
                        }
                      }
                    ]
                  },
                  "Installed on": {
                    allOf: [
                      {
                        description:
                          "The first node encountered going up the stack from the Software Installation towards the Business Application"
                      },
                      {
                        type: "object",
                        properties: {
                          "ING Identifier": {
                            description: "the ING Identifier of the CI",
                            type: "string"
                          },
                          Name: {
                            description: "the name of the CI",
                            type: "string"
                          }
                        }
                      }
                    ]
                  },
                  "Software Installation": {
                    type: "object",
                    properties: {
                      Publisher: { type: "string" },
                      "Display name": { type: "string" },
                      Version: {
                        description:
                          "the discovered/scanned version of the software product",
                        type: "string"
                      },
                      "Install location": {
                        description:
                          "the location of the Software Installation on the Installed on",
                        type: "string"
                      },
                      "Installed on": {
                        type: "object",
                        properties: {
                          "ING Identifier": {
                            description: "the ING Identifier of the CI",
                            type: "string"
                          },
                          Name: {
                            description: "the name of the CI",
                            type: "string"
                          }
                        }
                      },
                      "Discovery source": {
                        description:
                          "the source that delivered the software installation to ServiceNow DevOps (SNDO)",
                        type: "string"
                      },
                      Tenant: {
                        description:
                          "the tenant. not delivered by most sources.",
                        type: "string"
                      },
                      "Last scanned": {
                        description:
                          "most recent scan date as delivered by the Discovery source",
                        type: "string",
                        format: "date"
                      },
                      Created: {
                        description:
                          "timestamp on which the Software Installation was created in ServiceNow DevOps (SNDO)",
                        type: "string",
                        format: "date-time"
                      },
                      "Created by": {
                        description:
                          "corporate key of the user who created the Software Installation in ServiceNow DevOps (SNDO)",
                        type: "string"
                      },
                      Updated: {
                        description:
                          "timestamp of the most recent update to the Software Installation in ServiceNow DevOps (SNDO)",
                        type: "string",
                        format: "date-time"
                      },
                      "Updated by": {
                        description:
                          "corporate key of the user who performed the most recent update to the Software Installation in ServiceNow DevOps (SNDO)",
                        type: "string"
                      }
                    }
                  },
                  "Applicable Lifecycle": {
                    type: "object",
                    properties: {
                      Active: { type: "boolean" },
                      Class: {
                        description:
                          "indicates whether this is a Custom Lifecycle specific for ING or delivered by ServiceNow Data Service",
                        type: "string"
                      },
                      Publisher: {
                        description:
                          "indicates for which Publisher this Software Product Lifecycle is applicable",
                        type: "string"
                      },
                      Product: {
                        description:
                          "indicates for which Product this Software Product Lifecycle is applicable",
                        type: "string"
                      },
                      Version: {
                        description:
                          "indicates for which Version this Software Product Lifecycle is applicable",
                        type: "string"
                      },
                      Edition: {
                        description:
                          "indicates for which Edition this Software Product Lifecycle is applicable",
                        type: "string"
                      },
                      Platform: {
                        allOf: [
                          {
                            description:
                              "used for Custom Lifecycles specific for ING. indicates a specific Platform - i.e. Support Offering - to which this Software Product Lifecycle applies."
                          },
                          {
                            type: "object",
                            properties: {
                              "ING Identifier": {
                                description: "the ING Identifier of the CI",
                                type: "string"
                              },
                              Name: {
                                description: "the name of the CI",
                                type: "string"
                              }
                            }
                          }
                        ]
                      },
                      "IT Risk Entity": {
                        description:
                          "used for Custom Lifecycles specific for ING. indicates a specific IT Risk Entity to which this Software Product Lifecycle applies.",
                        type: "string"
                      },
                      Application: {
                        allOf: [
                          {
                            description:
                              "used for Custom Lifecycles specific for ING. indicates a specific Business Application to which this Software Product Lifecycle applies."
                          },
                          {
                            type: "object",
                            properties: {
                              "ING Identifier": {
                                description: "the ING Identifier of the CI",
                                type: "string"
                              },
                              Name: {
                                description: "the name of the CI",
                                type: "string"
                              }
                            }
                          }
                        ]
                      },
                      Description: {
                        description:
                          "more detailed info concerning the Software Product Lifecycle",
                        type: "string"
                      },
                      "Lifecycle phase": { type: "string" },
                      Risk: {
                        description:
                          "the Risk involved with the Lifecycle phase",
                        type: "string"
                      },
                      "Phase start date": {
                        description: "date on which the Lifecycle phase starts",
                        type: "string",
                        format: "date"
                      }
                    }
                  },
                  Created: {
                    description:
                      "timestamp on which the LCM item was created in ServiceNow DevOps (SNDO)",
                    type: "string",
                    format: "date-time"
                  },
                  "Created by": {
                    description:
                      "corporate key of the user who created the LCM item in ServiceNow DevOps (SNDO)",
                    type: "string"
                  },
                  Updated: {
                    description:
                      "timestamp of the most recent update to the LCM item in ServiceNow DevOps (SNDO)",
                    type: "string",
                    format: "date-time"
                  },
                  "Updated by": {
                    description:
                      "corporate key of the user who performed the most recent update to the LCM item in ServiceNow DevOps (SNDO)",
                    type: "string"
                  },
                  "Audited On": {
                    description:
                      "timestamp of the most recent check in ServiceNow DevOps (SNDO) whether the determined and derived values are still applicable for the LCM item",
                    type: "string",
                    format: "date-time"
                  }
                }
              }
            }
          }
        }
      }
    };

    // Validate if response matches JSON schema
    pm.test(
      "[GET]==/api/x_ingg2_lcm_snapi/lcm/lcm_calendar/actionable_items/:id - Schema is valid",
      function() {
        pm.response.to.have.jsonSchema(schema, {
          unknownFormats: ["int32", "int64", "float", "double"]
        });
      }
    );
  },
  auth(config, Var) {
    const address = new URI(config.address);
    address.username(`${pm[Var]("basicAuthUsername")}`);
    address.password(`${pm[Var]("basicAuthPassword")}`);
    config.address = address.toString();
    config.options.auth = "basic";
  }
});
