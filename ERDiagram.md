# Entity-Relationship Diagram for Earth Lens Application

## Entities and Attributes

1. **BlogPost**
   - id: string (Primary Key)
   - title: string
   - excerpt: string
   - coverImage: string
   - screenSizeImage?: string
   - category: string (e.g., science, technology, history, etc.)
   - subCategory?: string
   - publishedAt: string (date-time)
   - updatedAt?: string (date-time)
   - mainContentData?: string

2. **Author**
   - name: string
   - avatar: string
   - credentials?: string

3. **EducationalContent**
   - difficulty: enum ("beginner", "intermediate", "advanced")
   - ageGroup?: string
   - learningObjectives?: string[]
   - keywords?: string[]

## Relationships

- Each **BlogPost** has exactly one **Author** (1:1)
- Each **BlogPost** belongs to one **Category** (represented as a string attribute)
- Each **BlogPost** may have one **EducationalContent** (0..1:1)

## Diagram (Textual Representation)

```
+----------------+       1        +---------+
|   BlogPost     |---------------|  Author  |
|----------------|               |---------|
| id (PK)        |               | name    |
| title          |               | avatar  |
| excerpt        |               | creds?  |
| coverImage     |               +---------+
| category       |
| subCategory?   |       0..1
| publishedAt    |---------------+
| updatedAt?     |               | EducationalContent
| mainContentData|               |-------------------
+----------------+               | difficulty
                                | ageGroup?
                                | learningObjectives[]
                                | keywords[]
                                +-------------------
```

## Notes

- Categories are currently represented as string literals in the BlogPost entity.
- Author is embedded within BlogPost but can be modeled as a separate entity for clarity.
- EducationalContent is optional and provides metadata about the educational level and objectives of the post.

---

This ER diagram captures the main data entities and their relationships in the Earth Lens project based on the blog data model.
