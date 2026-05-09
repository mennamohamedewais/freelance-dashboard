from flask import Flask, render_template, jsonify
from data import get_projects, get_summary, get_monthly_revenue, get_category_stats, get_top_clients

app = Flask(__name__)

projects = get_projects()

@app.route("/")
def index():
    summary = get_summary(projects)
    return render_template("index.html", summary=summary)

@app.route("/api/projects")
def api_projects():
    return jsonify(projects)

@app.route("/api/monthly")
def api_monthly():
    return jsonify(get_monthly_revenue(projects))

@app.route("/api/categories")
def api_categories():
    return jsonify(get_category_stats(projects))

@app.route("/api/clients")
def api_clients():
    return jsonify(get_top_clients(projects))

if __name__ == "__main__":
    app.run(debug=True)
