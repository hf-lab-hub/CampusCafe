
# Part B: Where Should the Cafe Keep Its Data?

## Q4: Know Your Databases

### 1. AsyncStorage
- Type: Local database storage
- Structure: Key-value pairs
- Data: Simple data
- Offline Support: Yes
- Use: Saving user preferences and login information.

### 2. SQLite
- Type: Local database
- Structure: Tables
- Data: Structured data
- Offline Support: Yes
- Use: Storing menu items and records locally.

### 3. Supabase
- Type: Cloud database
- Structure: Tables (SQL)
- Data: Structured data
- Offline Support: No direct offline mode
- Use: Sharing cafe information between users.

### 4. Firebase Firestore
- Type: Cloud database
- Structure: Collections and documents
- Data: Flexible data
- Offline Support: Yes, with caching
- Use: Storing and synchronizing customer orders.

## Q5: Decide for the Cafe

| Information | Selected Database | Reason |
|---|---|---|
| Menu and prices | Supabase | Owner can update prices centrally. |
| Student's favourite items | AsyncStorage | Saves favourites locally. |
| Cart before order | AsyncStorage | Stores temporary cart data. |
| Confirmed orders | Supabase | Staff can access shared orders. |
| Student's login session | AsyncStorage | Stores session information locally. |

### Internet Outage Scenario

If the internet stops working:

1. Menu and prices: Fresh cloud data will not be available.
2. Favourite items: Available because they are saved locally.
3. Cart: Available because it is saved locally.
4. Confirmed orders: New cloud orders cannot be submitted.
5. Login session: Existing saved session may remain available.

### Improvement

I would change Menu and Prices from Supabase to SQLite for offline access.

The cafe can save a copy of the menu in SQLite. Students can view the menu even when the internet is unavailable. When internet returns, the app can synchronize updated prices.
