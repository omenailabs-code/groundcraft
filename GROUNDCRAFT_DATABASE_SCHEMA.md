# GroundCraft Database Schema
**Database:** PostgreSQL
**ORM:** Prisma

## Core Entities
- **User:** id, email, role (homeowner, landscaper, horticulturist, contractor, supplier, admin), profile_data, created_at.
- **Business:** id, user_id, business_name, logo_url, description, service_areas, portfolio_data.
- **Post:** id, user_id, category, content, media_urls, likes, comments.
- **ProjectShowcase:** id, owner_id, title, before_photos, after_photos, description, completion_date.
- **QuoteRequest:** id, homeowner_id, business_id, status, description, images, timeframe.
- **Article:** id, author_id, title, content, featured_image, tags, publication_date.
- **Subscription:** id, user_id, plan_type, status, renewal_date.
- **AdCampaign:** id, advertiser_id, type, content, start_date, end_date, impressions.
- **AffiliateProduct:** id, product_name, price, affiliate_link, disclosure.
- **DigitalProduct:** id, title, file_url, price, download_count.
