import { type MessageDescriptor } from '@lingui/core';
import { msg } from '@lingui/core/macro';
import { COMPOSITE_FIELD_SUB_FIELD_LABEL_MESSAGES } from '@/settings/data-model/constants/CompositeFieldSubFieldLabelMessages';
import {
  type FieldActorValue,
  type FieldAddressValue,
  type FieldCurrencyValue,
  type FieldEmailsValue,
  type FieldFullNameValue,
  type FieldLinksValue,
  type FieldPhonesValue,
  type FieldRichTextValue,
} from '@/object-record/record-field/ui/types/FieldMetadata';
import { type SettingsFieldTypeConfig } from '@/settings/data-model/constants/SettingsNonCompositeFieldTypeConfigs';
import { type CompositeFieldType } from '@/settings/data-model/types/CompositeFieldType';
import {
  COMPOSITE_FIELD_TYPE_SUB_FIELDS_NAMES,
  CurrencyCode,
} from 'twenty-shared/constants';
import { ConnectedAccountProvider } from 'twenty-shared/types';
import {
  IllustrationIconCurrency,
  IllustrationIconLink,
  IllustrationIconMail,
  IllustrationIconMap,
  IllustrationIconPhone,
  IllustrationIconSetting,
  IllustrationIconText,
  IllustrationIconUser,
} from 'twenty-ui/icon';
import { FieldMetadataType } from '~/generated-metadata/graphql';
import { doNotTranslate } from 'twenty-shared/i18n';

//TODO : isIncludedInUniqueConstraint refactor - https://github.com/twentyhq/core-team-issues/issues/1097

export type CompositeSubFieldConfig<T> = {
  subFieldName: keyof T;
  subFieldLabel: MessageDescriptor;
  isImportable: boolean;
  isFilterable: boolean;
  isIncludedInUniqueConstraint: boolean;
};

export type SettingsCompositeFieldTypeConfig<T> = SettingsFieldTypeConfig<T> & {
  subFields: CompositeSubFieldConfig<T>[];
  exampleValues: [T, T, T];
};

type CompositeSubFieldFlags = Pick<
  CompositeSubFieldConfig<unknown>,
  'isImportable' | 'isFilterable' | 'isIncludedInUniqueConstraint'
>;

// One sub-field of a composite type: its name and label come from the shared constants
const compositeSubField = (
  fieldType: CompositeFieldType,
  subFieldName: string,
  flags: CompositeSubFieldFlags,
): CompositeSubFieldConfig<Record<string, unknown>> => ({
  subFieldName: (
    COMPOSITE_FIELD_TYPE_SUB_FIELDS_NAMES[fieldType] as Record<string, string>
  )[subFieldName],
  subFieldLabel: (
    COMPOSITE_FIELD_SUB_FIELD_LABEL_MESSAGES[fieldType] as Record<
      string,
      MessageDescriptor
    >
  )[subFieldName],
  ...flags,
});

type SettingsCompositeFieldTypeConfigArray = Record<
  CompositeFieldType,
  SettingsCompositeFieldTypeConfig<any>
>;

export const SETTINGS_COMPOSITE_FIELD_TYPE_CONFIGS = {
  [FieldMetadataType.ACTOR]: {
    label: msg({ message: `Actor`, context: 'Field type' }),
    Icon: IllustrationIconSetting,
    category: 'Basic',
    subFields: [
      {
        subFieldName:
          COMPOSITE_FIELD_TYPE_SUB_FIELDS_NAMES[FieldMetadataType.ACTOR].source,
        subFieldLabel:
          COMPOSITE_FIELD_SUB_FIELD_LABEL_MESSAGES[FieldMetadataType.ACTOR]
            .source,
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: false,
      },
      {
        subFieldName:
          COMPOSITE_FIELD_TYPE_SUB_FIELDS_NAMES[FieldMetadataType.ACTOR].name,
        subFieldLabel:
          COMPOSITE_FIELD_SUB_FIELD_LABEL_MESSAGES[FieldMetadataType.ACTOR]
            .name,
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: false,
      },
      compositeSubField(FieldMetadataType.ACTOR, 'workspaceMemberId', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: false,
      }),
      compositeSubField(FieldMetadataType.ACTOR, 'context', {
        isImportable: true,
        isFilterable: false,
        isIncludedInUniqueConstraint: false,
      }),
    ],
    exampleValues: doNotTranslate([
      {
        source: 'IMPORT',
        name: 'name',
        workspaceMemberId: 'id',
        context: { provider: ConnectedAccountProvider.GOOGLE },
      },
      {
        source: 'MANUAL',
        name: 'name',
        workspaceMemberId: 'id',
        context: { provider: ConnectedAccountProvider.MICROSOFT },
      },
      {
        source: 'WEBHOOK',
        name: 'name',
        workspaceMemberId: 'id',
        context: {},
      },
    ]),
  } as const satisfies SettingsCompositeFieldTypeConfig<FieldActorValue>,
  [FieldMetadataType.ADDRESS]: {
    label: msg({ message: `Address`, context: 'Field type' }),
    Icon: IllustrationIconMap,
    subFields: [
      compositeSubField(FieldMetadataType.ADDRESS, 'addressStreet1', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: false,
      }),
      compositeSubField(FieldMetadataType.ADDRESS, 'addressStreet2', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: false,
      }),
      compositeSubField(FieldMetadataType.ADDRESS, 'addressCity', {
        isImportable: true,
        isFilterable: false,
        isIncludedInUniqueConstraint: false,
      }),
      compositeSubField(FieldMetadataType.ADDRESS, 'addressState', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: false,
      }),
      compositeSubField(FieldMetadataType.ADDRESS, 'addressCountry', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: false,
      }),
      compositeSubField(FieldMetadataType.ADDRESS, 'addressPostcode', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: false,
      }),
      compositeSubField(FieldMetadataType.ADDRESS, 'addressLat', {
        isImportable: false,
        isFilterable: false,
        isIncludedInUniqueConstraint: false,
      }),
      compositeSubField(FieldMetadataType.ADDRESS, 'addressLng', {
        isImportable: false,
        isFilterable: false,
        isIncludedInUniqueConstraint: false,
      }),
    ],
    exampleValues: doNotTranslate([
      {
        addressStreet1: '456 Oak Street',
        addressStreet2: '',
        addressCity: 'Springfield',
        addressState: 'California',
        addressCountry: 'United States',
        addressPostcode: '90210',
        addressLat: 34.0522,
        addressLng: -118.2437,
      },
      {
        addressStreet1: '123 Main Street',
        addressStreet2: '',
        addressCity: 'New York',
        addressState: 'New York',
        addressCountry: 'United States',
        addressPostcode: '10001',
        addressLat: 40.7128,
        addressLng: -74.006,
      },
      {
        addressStreet1: '8 rue Saint-Anne',
        addressStreet2: '',
        addressCity: 'Paris',
        addressState: 'Ile-de-France',
        addressCountry: 'France',
        addressPostcode: '75001',
        addressLat: 40.7128,
        addressLng: -74.006,
      },
    ]),
    category: 'Basic',
  } as const satisfies SettingsCompositeFieldTypeConfig<FieldAddressValue>,
  [FieldMetadataType.CURRENCY]: {
    label: msg({ message: `Currency`, context: 'Field type' }),
    Icon: IllustrationIconCurrency,
    subFields: [
      compositeSubField(FieldMetadataType.CURRENCY, 'amountMicros', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: false,
      }),
      compositeSubField(FieldMetadataType.CURRENCY, 'currencyCode', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: false,
      }),
    ],
    exampleValues: doNotTranslate([
      {
        amountMicros: 2000000000,
        currencyCode: CurrencyCode.USD,
      },
      {
        amountMicros: 3000000000,
        currencyCode: CurrencyCode.GBP,
      },
      {
        amountMicros: 100000000,
        currencyCode: CurrencyCode.AED,
      },
    ]),
    category: 'Basic',
  } as const satisfies SettingsCompositeFieldTypeConfig<FieldCurrencyValue>,
  [FieldMetadataType.EMAILS]: {
    label: msg({ message: `Emails`, context: 'Field type' }),
    Icon: IllustrationIconMail,
    subFields: [
      compositeSubField(FieldMetadataType.EMAILS, 'primaryEmail', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: true,
      }),
      compositeSubField(FieldMetadataType.EMAILS, 'additionalEmails', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: false,
      }),
    ],
    exampleValues: doNotTranslate([
      {
        primaryEmail: 'tim@twenty.com',
        additionalEmails: [
          'tim@twenty.com',
          'timapple@twenty.com',
          'johnappletim@twenty.com',
        ],
      },
      {
        primaryEmail: 'jane@twenty.com',
        additionalEmails: ['jane@twenty.com', 'jane.doe@twenty.com'],
      },
      {
        primaryEmail: 'john@twenty.com',
        additionalEmails: ['john.doe@twenty.com'],
      },
    ]),
    category: 'Basic',
  } as const satisfies SettingsCompositeFieldTypeConfig<FieldEmailsValue>,
  [FieldMetadataType.FULL_NAME]: {
    label: msg({ message: `Full Name`, context: 'Field type' }),
    Icon: IllustrationIconUser,
    subFields: [
      compositeSubField(FieldMetadataType.FULL_NAME, 'firstName', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: false,
      }),
      compositeSubField(FieldMetadataType.FULL_NAME, 'lastName', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: false,
      }),
    ],
    exampleValues: doNotTranslate([
      { firstName: 'John', lastName: 'Doe' },
      { firstName: 'Jane', lastName: 'Doe' },
      { firstName: 'John', lastName: 'Smith' },
    ]),
    category: 'Basic',
  } as const satisfies SettingsCompositeFieldTypeConfig<FieldFullNameValue>,
  [FieldMetadataType.LINKS]: {
    label: msg({ message: `Links`, context: 'Field type' }),
    Icon: IllustrationIconLink,
    subFields: [
      compositeSubField(FieldMetadataType.LINKS, 'primaryLinkUrl', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: true,
      }),
      compositeSubField(FieldMetadataType.LINKS, 'primaryLinkLabel', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: false,
      }),
      compositeSubField(FieldMetadataType.LINKS, 'secondaryLinks', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: false,
      }),
    ],
    exampleValues: doNotTranslate([
      {
        primaryLinkUrl: 'twenty.com',
        primaryLinkLabel: '',
        secondaryLinks: [{ url: 'twenty.com', label: 'Twenty' }],
      },
      {
        primaryLinkUrl: 'github.com/twentyhq/twenty',
        primaryLinkLabel: 'Twenty Repo',
        secondaryLinks: [{ url: 'twenty.com', label: '' }],
      },
      {
        primaryLinkUrl: 'react.dev',
        primaryLinkLabel: '',
        secondaryLinks: [],
      },
    ]),
    category: 'Basic',
  } as const satisfies SettingsCompositeFieldTypeConfig<FieldLinksValue>,
  [FieldMetadataType.PHONES]: {
    label: msg({ message: `Phones`, context: 'Field type' }),
    Icon: IllustrationIconPhone,
    subFields: [
      compositeSubField(FieldMetadataType.PHONES, 'primaryPhoneCallingCode', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: true,
      }),
      compositeSubField(FieldMetadataType.PHONES, 'primaryPhoneCountryCode', {
        isImportable: true,
        isFilterable: false,
        isIncludedInUniqueConstraint: true,
      }),
      compositeSubField(FieldMetadataType.PHONES, 'primaryPhoneNumber', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: true,
      }),
      compositeSubField(FieldMetadataType.PHONES, 'additionalPhones', {
        isImportable: true,
        isFilterable: true,
        isIncludedInUniqueConstraint: false,
      }),
    ],
    exampleValues: doNotTranslate([
      {
        primaryPhoneCallingCode: '+33',
        primaryPhoneCountryCode: 'FR',
        primaryPhoneNumber: '789012345',
        additionalPhones: [
          { number: '617272323', callingCode: '+33', countryCode: 'FR' },
        ],
      },
      {
        primaryPhoneCallingCode: '+1',
        primaryPhoneCountryCode: 'US',
        primaryPhoneNumber: '612345789',
        additionalPhones: [
          { number: '123456789', callingCode: '+1', countryCode: 'US' },
          { number: '617272323', callingCode: '+1', countryCode: 'US' },
        ],
      },
      {
        primaryPhoneCallingCode: '+33',
        primaryPhoneCountryCode: 'FR',
        primaryPhoneNumber: '123456789',
        additionalPhones: [],
      },
    ]),
    category: 'Basic',
  } as const satisfies SettingsCompositeFieldTypeConfig<FieldPhonesValue>,
  [FieldMetadataType.RICH_TEXT]: {
    label: msg({ message: `Rich Text`, context: 'Field type' }),
    Icon: IllustrationIconText,
    category: 'Basic',
    subFields: [
      compositeSubField(FieldMetadataType.RICH_TEXT, 'blocknote', {
        isImportable: false,
        isFilterable: false,
        isIncludedInUniqueConstraint: false,
      }),
      compositeSubField(FieldMetadataType.RICH_TEXT, 'tiptap', {
        isImportable: false,
        isFilterable: false,
        isIncludedInUniqueConstraint: false,
      }),
      compositeSubField(FieldMetadataType.RICH_TEXT, 'markdown', {
        isImportable: true,
        isFilterable: false,
        isIncludedInUniqueConstraint: false,
      }),
    ],
    exampleValues: doNotTranslate([
      {
        tiptap:
          '{"type":"doc","attrs":{"schemaVersion":1},"content":[{"type":"heading","attrs":{"level":1},"content":[{"type":"text","text":"Hello"}]}]}',
        markdown: '# Hello',
      },
      {
        tiptap:
          '{"type":"doc","attrs":{"schemaVersion":1},"content":[{"type":"heading","attrs":{"level":1},"content":[{"type":"text","text":"Hello World"}]}]}',
        markdown: '# Hello World',
      },
      {
        tiptap:
          '{"type":"doc","attrs":{"schemaVersion":1},"content":[{"type":"heading","attrs":{"level":1},"content":[{"type":"text","text":"Hello Again"}]}]}',
        markdown: '# Hello Again',
      },
    ]),
  } as const satisfies SettingsCompositeFieldTypeConfig<FieldRichTextValue>,
} as const satisfies SettingsCompositeFieldTypeConfigArray;
