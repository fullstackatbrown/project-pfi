import {type SchemaTypeDefinition} from 'sanity'

import {personType} from './personType'
import {eventType} from './eventType'
import {
  homepageCurriculumTopicType,
  homepageStatType,
  homepageStoryParagraphType,
  homepageType,
} from './homepageType'
import {partnerType} from './partnerType'
import {locationType} from './locationType'
import {joinUsType} from './joinUsType'

export const schema: {types: SchemaTypeDefinition[]} = {
  types: [
    personType,
    eventType,
    homepageStoryParagraphType,
    homepageStatType,
    homepageCurriculumTopicType,
    homepageType,
    partnerType,
    locationType,
    joinUsType,
  ],
}
