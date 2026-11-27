# @emqx/shared-ui-i18n

## 0.0.87

### Patch Changes

- Add English, Simplified Chinese, and Traditional Chinese labels and descriptions for the EMQX Tables `field_types` action setting. Explain the supported JSON2 values and how invalid values affect writes to the target table.
- Add English, Simplified Chinese, and Traditional Chinese labels and descriptions for the optional Kafka producer connector client ID (`kafka_client_id`).
- Add NATS connector and action translations.
- Add translations for HTTP connector active health checks.

## 0.0.86

### Patch Changes

- Add English, Simplified Chinese, Traditional Chinese, and Japanese translations for OpenAI Decisions question editing and validation.

## 0.0.85

### Patch Changes

- Add optional Traditional Chinese dictionaries for integration schemas, rule SQL, rule functions, and Flow. Support injected locale messages in Flow components and utilities, with English fallback when Traditional Chinese resources are absent. Include S3 signing region labels and descriptions in the i18n release.

## 0.0.84

### Patch Changes

- Add Dameng, Zerobus, and GCP PubSub gRPC consumer types and translations, and clarify DynamoDB authentication and Request TTL descriptions.

## 0.0.83

### Patch Changes

- Add English and Chinese labels and descriptions for Kafka `ip_family`, including Auto, IPv4, and IPv6 option labels.

## 0.0.82

### Patch Changes

- Add English and Chinese labels and descriptions for `rocketmq_namespace`, clarify its distinction from the EMQX namespace, and retain the legacy `namespace` translations.

## 0.0.81

### Patch Changes

- Add rule-function parameter labels for `maptab_lookup`.

## 0.0.80

### Patch Changes

- Reuse common TCP connector labels, add the TCP keepalive label for Azure Event Grid, and promote the Retain As Published label to common integration fields.

## 0.0.79

### Patch Changes

- Add the label and description for the Tablestore probe table name.

## 0.0.78

### Patch Changes

- Add the Project ID label and description for BigQuery actions.

## 0.0.77

### Patch Changes

- Add labels and descriptions for Disk Log time-based rotation settings.

## 0.0.76

### Patch Changes

- Add `hash_to_range` and `map_to_range` to the built-in rule SQL function metadata.

## 0.0.75

### Patch Changes

- Add Kafka producer batch age and reconnect delay translations, and clarify batch linger descriptions.

## 0.0.74

### Patch Changes

- Add labels and descriptions for the GCP Pub/Sub consumer acknowledgment deadline.

## 0.0.73

### Patch Changes

- Add OAuth2 client credentials labels and descriptions for HTTP connectors.

## 0.0.72

### Patch Changes

- Correct ciphers position

## 0.0.71

### Patch Changes

- Ciphers in greptimedb

## 0.0.70

### Patch Changes

- New integration type and some new fields

## 0.0.69

### Patch Changes

- Correct label in redis and new field in mqtt

## 0.0.68

### Patch Changes

- New fields in MQTT connector

## 0.0.67

### Patch Changes

- New fields in Redis connector and actions

## 0.0.66

### Patch Changes

- New configurations in GCP, QuasarDB and InfluxDB

## 0.0.65

### Patch Changes

- Update auth config labels for GCP and BigQuery

## 0.0.64

### Patch Changes

- New data integration types: QuasarDB and Azure Event Grid

## 0.0.63

### Patch Changes

- New fields in IoTDB
  Do not merge same nodes in flow

## 0.0.62

### Patch Changes

- New data integration type EMQX Tables

## 0.0.61

### Patch Changes

- Label for version 3 on influxdb and aws timestream

## 0.0.60

### Patch Changes

- Dep of components and label for AWS Timestamp

## 0.0.59

### Patch Changes

- New data integration, new configs in kafka producer and confluent

## 0.0.58

### Patch Changes

- Updated desc and fixed a issue in flow

## 0.0.57

### Patch Changes

- New configurations in greptime and kafka connector

## 0.0.56

### Patch Changes

- New configurations in rabbitmq action

## 0.0.55

### Patch Changes

- Adapt new conf in datalayers connector

## 0.0.54

### Patch Changes

- New type `snowflake_streaming`

## 0.0.53

### Patch Changes

- add shared AI node form

## 0.0.52

### Patch Changes

- Correct label in snowflake action and add label in s3 tables action

## 0.0.51

### Patch Changes

- New parameters in snowflake action

## 0.0.50

### Patch Changes

- New config in greptime connector

## 0.0.49

### Patch Changes

- New config `health_check_interval_jitter`

## 0.0.48

### Patch Changes

- fix SQLGenerator component and add ruleSQL ja translations

## 0.0.47

### Patch Changes

- add i18n & component & hook for rule

## 0.0.46

### Patch Changes

- New resource options in connector

## 0.0.45

### Patch Changes

- Correct some text in S3Tables

## 0.0.44

### Patch Changes

- New action type s3 tables

## 0.0.43

### Patch Changes

- Some new fields in Azure Blob Storage

## 0.0.42

### Patch Changes

- New field `fallback_actions`

## 0.0.41

### Patch Changes

- Update server connection format in TDEngine descriptions

## 0.0.40

### Patch Changes

- New config in TDEngine connector

## 0.0.39

### Patch Changes

- Some new fields in connector and action

## 0.0.38

### Patch Changes

- New field in oracle connector

## 0.0.37

### Patch Changes

- Correct desc for `memory_overload_protection' in kafka

## 0.0.36

### Patch Changes

- Update static client ids

## 0.0.35

### Patch Changes

- Update IoTDB Data Type desc

## 0.0.34

### Patch Changes

- Streaming texts and tablestore related texts

## 0.0.33

### Patch Changes

- Add labels to `proto_ver` opt for MQTT

## 0.0.32

### Patch Changes

- Update Form Component to Adapt API Changed and Fixed Some Issues

## 0.0.31

### Patch Changes

- Add Streaming

## 0.0.30

### Patch Changes

- New field in S3 connector

## 0.0.29

### Patch Changes

- Add new field in kafka consumer

## 0.0.28

### Patch Changes

- Correct desc of `connect_timeout` under each type connector

## 0.0.27

### Patch Changes

- New field in IoTDB connector

## 0.0.26

### Patch Changes

- New field `undefined_vars_as_null`

## 0.0.25

### Patch Changes

- Added missing symbol labels in snowflake connector

## 0.0.24

### Patch Changes

- New fields for Kafka and Snowflake

## 0.0.23

### Patch Changes

- New fields for IoTDB, Datalayers and Snowflake

## 0.0.22

### Patch Changes

- refactor(i18n): add desc for Datalayers

## 0.0.21

### Patch Changes

- new fields for Azure Blob Storage and Kafka

## 0.0.20

### Patch Changes

- new field `disable_prepared_statements` in pgsql

## 0.0.19

### Patch Changes

- New fields for s3 action

## 0.0.18

### Patch Changes

- fix(i18n): desc of `strategy` in RocketMQ

## 0.0.17

### Patch Changes

- Adapt new fields in RocketMQ & Dynamo

## 0.0.16

### Patch Changes

- add integration config description i18n

## 0.0.15

### Patch Changes

- Correct some label

## 0.0.14

### Patch Changes

- change azure connector label i18n

## 0.0.13

### Patch Changes

- Move some label from connector to action

## 0.0.12

### Patch Changes

- Add label for HStream

## 0.0.11

### Patch Changes

- Add label for type S3

## 0.0.10

### Patch Changes

- add mqtt/influxdb/iotdb/elasticsearch label i18n

## 0.0.9

### Patch Changes

- add redis & mongodb label i18n

## 0.0.8

### Patch Changes

- add label i18n for some action types

## 0.0.7

### Patch Changes

- add auth code help files & adapt more connectors i18n

## 0.0.6

### Patch Changes

- change start_after_created label

## 0.0.5

### Patch Changes

- add http connector & action i18n

## 0.0.4

### Patch Changes

- Update i18n labels
