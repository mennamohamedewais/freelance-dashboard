from faker import Faker
import random
from datetime import datetime, timedelta

fake = Faker()

STATUSES = ["مكتمل", "جاري", "قيد الانتظار", "ملغي"]
STATUS_WEIGHTS = [40, 30, 20, 10]
CATEGORIES = ["تصميم", "برمجة", "تسويق", "كتابة", "فيديو"]

def random_date(start_days_ago=180, end_days_ago=0):
    start = datetime.now() - timedelta(days=start_days_ago)
    end = datetime.now() - timedelta(days=end_days_ago)
    return start + (end - start) * random.random()

def get_projects():
    projects = []
    for i in range(18):
        status = random.choices(STATUSES, STATUS_WEIGHTS)[0]
        start = random_date(120, 30)
        end = start + timedelta(days=random.randint(7, 45))
        projects.append({
            "id": i + 1,
            "name": random.choice([
                "موقع شركة", "تطبيق موبايل", "هوية بصرية", "متجر إلكتروني",
                "داشبورد", "تصميم UI", "حملة تسويقية", "نظام إدارة"
            ]) + f" - {fake.last_name()}",
            "client": fake.name(),
            "category": random.choice(CATEGORIES),
            "status": status,
            "revenue": random.randint(500, 8000),
            "start_date": start.strftime("%Y-%m-%d"),
            "end_date": end.strftime("%Y-%m-%d"),
            "hours": random.randint(10, 120),
        })
    return projects

def get_summary(projects):
    total_revenue = sum(p["revenue"] for p in projects if p["status"] == "مكتمل")
    pending_revenue = sum(p["revenue"] for p in projects if p["status"] == "جاري")
    total_projects = len(projects)
    completed = sum(1 for p in projects if p["status"] == "مكتمل")
    total_hours = sum(p["hours"] for p in projects)

    return {
        "total_revenue": total_revenue,
        "pending_revenue": pending_revenue,
        "total_projects": total_projects,
        "completed_projects": completed,
        "active_projects": sum(1 for p in projects if p["status"] == "جاري"),
        "total_hours": total_hours,
        "avg_hourly": round(total_revenue / total_hours, 1) if total_hours else 0,
        "completion_rate": round((completed / total_projects) * 100) if total_projects else 0,
    }

def get_monthly_revenue(projects):
    months = {}
    month_names = ["يناير","فبراير","مارس","إبريل","مايو","يونيو",
                "يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"]
    for p in projects:
        if p["status"] == "مكتمل":
            m = datetime.strptime(p["end_date"], "%Y-%m-%d").month
            months[m] = months.get(m, 0) + p["revenue"]
    result = []
    for i in range(1, 13):
        result.append({"month": month_names[i-1], "revenue": months.get(i, 0)})
    return result

def get_category_stats(projects):
    cats = {}
    for p in projects:
        c = p["category"]
        cats[c] = cats.get(c, 0) + p["revenue"]
    return [{"category": k, "revenue": v} for k, v in cats.items()]

def get_top_clients(projects):
    clients = {}
    for p in projects:
        c = p["client"]
        clients[c] = clients.get(c, 0) + p["revenue"]
    sorted_clients = sorted(clients.items(), key=lambda x: x[1], reverse=True)[:5]
    return [{"client": k, "revenue": v} for k, v in sorted_clients]
