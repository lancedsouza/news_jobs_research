# # import os
# # import redis
# # import requests
# # import json
# # from dotenv import load_dotenv

# # load_dotenv()

# # REDIS_HOST = os.getenv("REDIS_HOST", "redis") 
# # redis_client = redis.Redis(host=REDIS_HOST, port=6379, db=0)

# # CACHE_KEY = "market_news_cache"

# # def fetch_raw_news():
# #     api_key = os.getenv("NEWS_API_KEY")
# #     # Change 1: Use 'everything' instead of 'top-headlines'
# #     # Change 2: Query for "tech OR ai OR startups india"
# #     url = f"https://newsapi.org/v2/everything?q=tech+OR+ai+OR+startups+india&sortBy=publishedAt&language=en&apiKey={api_key}"
    
# #     try:
# #         response = requests.get(url, timeout=5)
# #         response.raise_for_status()
        
# #         # Change 3: Only take the first 10 articles so the sidebar isn't massive
# #         articles = response.json().get("articles", [])
# #         return articles[:10] 
        
# #     except Exception as e:
# #         print(f"❌ API Error: {e}")
# #         return []

# # def fetch_news():
# #     try:
# #         cached_data = redis_client.get(CACHE_KEY)
# #         if cached_data:
# #             print("✅ Cache Hit: Serving from Redis")
# #             return json.loads(cached_data) 
        
# #         print("🚀 Cache Miss: Fetching from NewsAPI")
# #         news_list = fetch_raw_news()
        
# #         if news_list:
# #             redis_client.setex(CACHE_KEY, 3600, json.dumps(news_list))
        
# #         return news_list

# #     except redis.exceptions.ConnectionError:
# #         print("⚠️ Redis is down. Falling back to direct API call.")
# #         return fetch_raw_news()


# # --------------------------------------------------------------------------------------------------
# # Corporate news and market news service with Redis caching. This is the main logic for fetching and caching news articles.
# import os
# import redis
# import requests
# import json
# from dotenv import load_dotenv

# load_dotenv()

# # Redis Configuration - Use REDIS_URL from Environment Variables
# # In Render, set REDIS_URL to the Internal URL provided in your Redis dashboard
# REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379")
# redis_client = redis.Redis.from_url(REDIS_URL, decode_responses=True)

# # Define distinct cache keys
# MARKET_CACHE_KEY = "market_news_cache"
# CORPORATE_CACHE_KEY = "corporate_news_cache"

# def fetch_raw_news(query_string: str):
#     """Generic internal function to call NewsAPI with custom queries."""
#     api_key = os.getenv("NEWS_API_KEY")
#     url = f"https://newsapi.org/v2/everything?q={query_string}&sortBy=publishedAt&language=en&apiKey={api_key}"
    
#     try:
#         response = requests.get(url, timeout=5)
#         response.raise_for_status()
#         articles = response.json().get("articles", [])
#         return articles[:10] 
#     except Exception as e:
#         print(f"❌ API Error fetching query [{query_string}]: {e}")
#         return []

# def get_market_news():
#     """Handles retrieval and caching for general market news."""
#     query = "india"
#     try:
#         cached_data = redis_client.get(MARKET_CACHE_KEY)
#         if cached_data:
#             return json.loads(cached_data) 
        
#         news_list = fetch_raw_news(query)
#         if news_list:
#             redis_client.setex(MARKET_CACHE_KEY, 3600, json.dumps(news_list))
#         return news_list
#     except Exception as e:
#         print(f"⚠️ Redis error, falling back: {e}")
#         return fetch_raw_news(query)

# def get_corporate_news():
#     """Handles retrieval and caching for corporate intelligence."""
#     query = "(corporate+OR+earnings+OR+funding+OR+acquisition+OR+merger)+india"
#     try:
#         cached_data = redis_client.get(CORPORATE_CACHE_KEY)
#         if cached_data:
#             return json.loads(cached_data)
        
#         news_list = fetch_raw_news(query)
#         if news_list:
#             redis_client.setex(CORPORATE_CACHE_KEY, 3600, json.dumps(news_list))
#         return news_list
#     except Exception as e:
#         print(f"⚠️ Redis error, falling back: {e}")
#         return fetch_raw_news(query)


# import os
# import redis
# import requests
# import json
# from dotenv import load_dotenv

# load_dotenv()

# # Redis Configuration
# REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379")
# redis_client = redis.Redis.from_url(REDIS_URL, decode_responses=True)

# # Versioned cache keys (bumping to v2 clears out old cached cricket/India noise immediately)
# DEALS_IPO_CACHE_KEY = "corporate_deals_ipo_cache_v2"
# HR_LEADERSHIP_CACHE_KEY = "corporate_hr_leadership_cache_v2"

# # Strict Domain & Keyword Filters
# BLOCKED_DOMAINS = {
#     "cricketnews.com", "espncricinfo.com", "espn.com", "goal.com", "skysports.com",
#     "bleacherreport.com", "variety.com", "hollywoodreporter.com", "tmz.com",
#     "pinkvilla.com", "bollywoodhungama.com", "deadspin.com", "cbssports.com"
# }

# BLOCKED_KEYWORDS = {
#     "ipl", "cricket", "pcb", "bcci", "football", "fifa", "premier league", "nba",
#     "nfl", "nhl", "mlb", "tennis", "golf", "f1", "formula 1", "olympics",
#     "box office", "actor", "actress", "film", "movie", "singer", "album", "concert",
#     "celebrity", "bollywood", "hollywood", "horoscope", "recipe", "coal mine",
#     "rescue teams", "murder", "arrested", "weather forecast"
# }

# DEALS_REQUIRED_TERMS = {
#     "merger", "acquisition", "acquire", "acquires", "acquired", "ipo",
#     "initial public offering", "public listing", "files for ipo", "buyout",
#     "spin-off", "spinoff", "takeover", "joint venture", "stake sale", "series a",
#     "series b", "series c", "series d", "funding round", "raises $"
# }

# HR_REQUIRED_TERMS = {
#     "ceo", "cfo", "coo", "chro", "cto", "cmo", "chief executive", "chief financial",
#     "chief operating", "chief human", "appointed", "steps down", "step down",
#     "retires", "retiring", "retirement", "resigns", "resignation", "layoff",
#     "layoffs", "workforce reduction", "job cuts", "restructuring", "hiring freeze",
#     "headcount", "board of directors", "executive leadership", "talent acquisition"
# }


# def is_valid_corporate_article(article: dict, required_terms: set) -> bool:
#     """Validates that an article is genuine corporate news and free of sports/entertainment noise."""
#     title = (article.get("title") or "").lower()
#     description = (article.get("description") or "").lower()
#     url = (article.get("url") or "").lower()
#     source_name = ((article.get("source") or {}).get("name") or "").lower()

#     if not title or title == "[removed]":
#         return False

#     # 1. Block known sports/entertainment domains
#     if any(domain in url or domain in source_name for domain in BLOCKED_DOMAINS):
#         return False

#     # 2. Block sports, entertainment, and general crime/disaster keywords
#     combined_text = f"{title} {description}"
#     if any(bad_word in combined_text for bad_word in BLOCKED_KEYWORDS):
#         return False

#     # 3. Require at least one explicit corporate signal in the headline itself
#     return any(term in title for term in required_terms)


# def fetch_raw_news(query_string: str, required_terms: set):
#     """Calls NewsAPI globally with URL-encoded params, filters noise, and returns top 10 clean articles."""
#     api_key = os.getenv("NEWS_API_KEY")
#     endpoint = "https://newsapi.org/v2/everything"
    
#     # Fetch 40 articles so we still have 10+ strong items after strict corporate filtering
#     params = {
#         "q": query_string,
#         "searchIn": "title,description",
#         "sortBy": "publishedAt",
#         "language": "en",
#         "pageSize": 40,
#         "apiKey": api_key,
#     }

#     try:
#         response = requests.get(endpoint, params=params, timeout=8)
#         response.raise_for_status()
#         raw_articles = response.json().get("articles", [])

#         clean_articles = [
#             article for article in raw_articles
#             if is_valid_corporate_article(article, required_terms)
#         ]
#         return clean_articles[:10]

#     except Exception as e:
#         print(f"❌ API Error fetching query [{query_string}]: {e}")
#         return []


# def get_corporate_news():
#     """Left Feed: Global M&A, IPOs, Buyouts, and Corporate Deals."""
#     query = (
#         '("merger" OR "acquisition" OR "acquires" OR "IPO" OR "initial public offering" '
#         'OR "files for IPO" OR "buyout" OR "spin-off" OR "takeover") '
#         'NOT (cricket OR IPL OR football OR NBA OR NFL OR movie OR actor OR celebrity OR sports)'
#     )
#     try:
#         cached_data = redis_client.get(DEALS_IPO_CACHE_KEY)
#         if cached_data:
#             return json.loads(cached_data)

#         news_list = fetch_raw_news(query, DEALS_REQUIRED_TERMS)
#         if news_list:
#             redis_client.setex(DEALS_IPO_CACHE_KEY, 3600, json.dumps(news_list))
#         return news_list
#     except Exception as e:
#         print(f"⚠️ Redis error, falling back: {e}")
#         return fetch_raw_news(query, DEALS_REQUIRED_TERMS)


# def get_market_news():
#     """Right Feed: Global Corporate HR, C-Suite Moves, Layoffs, and Restructuring."""
#     query = (
#         '("appointed CEO" OR "appointed CFO" OR "appointed CHRO" OR "steps down" '
#         'OR "retires" OR "layoffs" OR "job cuts" OR "workforce reduction" '
#         'OR "restructuring" OR "hiring freeze") '
#         'NOT (cricket OR IPL OR football OR coach OR player OR actor OR celebrity OR sports)'
#     )
#     try:
#         cached_data = redis_client.get(HR_LEADERSHIP_CACHE_KEY)
#         if cached_data:
#             return json.loads(cached_data)

#         news_list = fetch_raw_news(query, HR_REQUIRED_TERMS)
#         if news_list:
#             redis_client.setex(HR_LEADERSHIP_CACHE_KEY, 3600, json.dumps(news_list))
#         return news_list
#     except Exception as e:
#         print(f"⚠️ Redis error, falling back: {e}")
#         return fetch_raw_news(query, HR_REQUIRED_TERMS)
import os
import re
import json
import html
import redis
import requests
import xml.etree.ElementTree as ET
from urllib.parse import quote_plus
from dotenv import load_dotenv

load_dotenv()

REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379")
redis_client = redis.Redis.from_url(REDIS_URL, decode_responses=True)

DEALS_IPO_CACHE_KEY = "top500_corporate_intel_v4"
HR_MARKET_CACHE_KEY = "top500_market_insights_v4"

# Load Top 500 company names
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COMPANIES_FILE = os.path.join(BASE_DIR, "data", "top_500_companies.json")

def load_top_500() -> list[str]:
    try:
        with open(COMPANIES_FILE, "r", encoding="utf-8") as f:
            return [name.strip().lower() for name in json.load(f) if name.strip()]
    except Exception as e:
        print(f"⚠️ Could not load top_500_companies.json: {e}")
        return [
            "amazon", "walmart", "apple", "microsoft", "alphabet", "google",
            "nvidia", "meta", "ibm", "jpmorgan", "shell", "toyota", "samsung",
            "reliance", "tata", "tcs", "infosys", "hdfc bank", "wipro", "citi"
        ]

TOP_500_LIST = load_top_500()

# Pre-compile a word-boundary regex so "meta" doesn't match "metal"
COMPANY_PATTERN = re.compile(
    r"\b(" + "|".join(re.escape(c) for c in TOP_500_LIST) + r")\b",
    re.IGNORECASE
)

BLOCKED_KEYWORDS = {
    "ipl", "cricket", "football", "fifa", "nba", "nfl", "tennis",
    "movie", "actor", "actress", "bollywood", "hollywood", "celebrity",
    "horoscope", "recipe", "murder", "epstein", "trump vetoes"
}


def clean_html_summary(raw_html: str) -> str:
    """Strips HTML tags from RSS description to produce a clean card subtitle."""
    text = re.sub(r"<[^>]+>", " ", html.unescape(raw_html or ""))
    text = re.sub(r"\s+", " ", text).strip()
    return text[:140] + ("..." if len(text) > 140 else "")


def fetch_google_news_rss(query: str, limit: int = 10) -> list[dict]:
    encoded_query = quote_plus(query)
    rss_url = f"https://news.google.com/rss/search?q={encoded_query}&hl=en-US&gl=US&ceid=US:en"

    try:
        response = requests.get(rss_url, timeout=8, headers={"User-Agent": "Mozilla/5.0"})
        response.raise_for_status()

        root = ET.fromstring(response.content)
        articles = []

        for item in root.findall(".//item"):
            raw_title = item.findtext("title") or ""
            link = item.findtext("link") or ""
            pub_date = item.findtext("pubDate") or ""
            raw_desc = item.findtext("description") or ""
            source_el = item.find("source")
            source_name = source_el.text if source_el is not None else "Corporate Wire"

            clean_title = raw_title.rsplit(" - ", 1)[0].strip()
            lower_title = clean_title.lower()

            # 1. Block sports, entertainment, and political noise
            if any(bad in lower_title for bad in BLOCKED_KEYWORDS):
                continue

            # 2. Keep ONLY news mentioning a Top 500 company
            if not COMPANY_PATTERN.search(clean_title):
                continue

            # 3. Build clean 2-line summary (fallback to source name if RSS description repeats title)
            summary = clean_html_summary(raw_desc)
            if not summary or summary.lower().startswith(clean_title[:25].lower()):
                summary = f"Reported by {source_name}"

            articles.append({
                "title": clean_title,
                "url": link,
                "publishedAt": pub_date,
                "source": {"name": source_name},
                "description": summary
            })

            if len(articles) >= limit:
                break

        return articles

    except Exception as e:
        print(f"❌ Google RSS Error for [{query}]: {e}")
        return []


def get_corporate_news():
    """Corporate Intelligence: Top 500 M&A, IPOs, Acquisitions, and Strategic Deals."""
    query = (
        '("merger" OR "acquisition" OR "acquires" OR "IPO" OR "buyout" OR "deal" OR "spin-off") '
        '-cricket -IPL -football -movie -actor -celebrity -sports'
    )
    try:
        cached = redis_client.get(DEALS_IPO_CACHE_KEY)
        if cached:
            return json.loads(cached)

        articles = fetch_google_news_rss(query)
        if articles:
            redis_client.setex(DEALS_IPO_CACHE_KEY, 1800, json.dumps(articles))
        return articles
    except Exception as e:
        print(f"⚠️ Redis fallback: {e}")
        return fetch_google_news_rss(query)


def get_market_news():
    """Market Insights: Top 500 Workforce, Layoffs, C-Suite Moves & Restructuring."""
    query = (
        '("layoffs" OR "job cuts" OR "workforce" OR "reshuffle" OR "appointed CEO" '
        'OR "steps down" OR "retires" OR "restructuring" OR "hiring") '
        '-cricket -IPL -football -coach -player -movie -celebrity -sports'
    )
    try:
        cached = redis_client.get(HR_MARKET_CACHE_KEY)
        if cached:
            return json.loads(cached)

        articles = fetch_google_news_rss(query)
        if articles:
            redis_client.setex(HR_MARKET_CACHE_KEY, 1800, json.dumps(articles))
        return articles
    except Exception as e:
        print(f"⚠️ Redis fallback: {e}")
        return fetch_google_news_rss(query)