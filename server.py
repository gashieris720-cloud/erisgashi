"""
ErisGashi — Premium Car Marketplace
Flask backend: REST API + authentication + order management
"""
import json
import os
import hashlib
import secrets
import time
from datetime import datetime
from functools import wraps
from flask import Flask, request, jsonify, send_from_directory, g
from flask_cors import CORS

app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app, supports_credentials=True)

app.config['SECRET_KEY'] = secrets.token_hex(32)

DATA_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data')
CARS_FILE = os.path.join(DATA_DIR, 'cars.json')
USERS_FILE = os.path.join(DATA_DIR, 'users.json')
ORDERS_FILE = os.path.join(DATA_DIR, 'orders.json')
SESSIONS_FILE = os.path.join(DATA_DIR, 'sessions.json')

# ── Data helpers ──────────────────────────────────────────────────

def load_json(path, default=None):
    if default is None:
        default = []
    if not os.path.exists(path):
        return default
    with open(path, 'r', encoding='utf-8') as f:
        return json.load(f)

def save_json(path, data):
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

def load_cars():
    return load_json(CARS_FILE, default=[])

def load_users():
    return load_json(USERS_FILE, default={})

def load_orders():
    return load_json(ORDERS_FILE, default=[])

def load_sessions():
    return load_json(SESSIONS_FILE, default={})

# ── Auth helpers ───────────────────────────────────────────────────

def hash_password(password):
    return hashlib.sha256(password.encode()).hexdigest()

def create_session(user_id):
    sessions = load_sessions()
    token = secrets.token_hex(32)
    sessions[token] = {
        'user_id': user_id,
        'created_at': time.time()
    }
    save_json(SESSIONS_FILE, sessions)
    return token

def get_user_from_session():
    token = request.headers.get('Authorization', '').replace('Bearer ', '')
    if not token:
        return None
    sessions = load_sessions()
    session = sessions.get(token)
    if not session:
        return None
    users = load_users()
    return users.get(session['user_id'])

def require_auth(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        user = get_user_from_session()
        if not user:
            return jsonify({'error': 'Authentication required'}), 401
        g.user = user
        return f(*args, **kwargs)
    return decorated

# ── Serve static files ─────────────────────────────────────────────

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    if os.path.isfile(path):
        return send_from_directory('.', path)
    return send_from_directory('.', 'index.html')

# ── Auth routes ────────────────────────────────────────────────────

@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json()
    email = data.get('email', '').lower().strip()
    password = data.get('password', '')
    name = data.get('name', '').strip()

    if not email or not password:
        return jsonify({'error': 'Email and password required'}), 400
    if len(password) < 6:
        return jsonify({'error': 'Password must be at least 6 characters'}), 400

    users = load_users()
    for uid, u in users.items():
        if u.get('email') == email:
            return jsonify({'error': 'Email already registered'}), 409

    user_id = secrets.token_hex(16)
    users[user_id] = {
        'id': user_id,
        'email': email,
        'password': hash_password(password),
        'name': name or email.split('@')[0],
        'provider': 'email',
        'created_at': time.time()
    }
    save_json(USERS_FILE, users)

    token = create_session(user_id)
    return jsonify({'token': token, 'user': _safe_user(users[user_id])})

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email', '').lower().strip()
    password = data.get('password', '')

    users = load_users()
    for uid, u in users.items():
        if u.get('email') == email:
            if u.get('password') == hash_password(password):
                token = create_session(uid)
                return jsonify({'token': token, 'user': _safe_user(u)})
            return jsonify({'error': 'Invalid password'}), 401

    return jsonify({'error': 'No account found with that email'}), 404

@app.route('/api/auth/social', methods=['POST'])
def social_auth():
    """Mock social auth — in production, verify OAuth tokens from Google/Facebook/Apple"""
    data = request.get_json()
    provider = data.get('provider')  # google, facebook, apple
    email = data.get('email', '').lower().strip()
    name = data.get('name', '').strip()
    social_id = data.get('id', '')

    if not provider or not email or not social_id:
        return jsonify({'error': 'Provider, email, and id required'}), 400

    users = load_users()

    # Check if this social user already exists
    for uid, u in users.items():
        if u.get('provider') == provider and u.get('social_id') == social_id:
            token = create_session(uid)
            return jsonify({'token': token, 'user': _safe_user(u)})
        if u.get('email') == email:
            # Link social to existing account
            u['provider'] = provider
            u['social_id'] = social_id
            save_json(USERS_FILE, users)
            token = create_session(uid)
            return jsonify({'token': token, 'user': _safe_user(u)})

    # Create new social user
    user_id = secrets.token_hex(16)
    users[user_id] = {
        'id': user_id,
        'email': email,
        'name': name or email.split('@')[0],
        'provider': provider,
        'social_id': social_id,
        'created_at': time.time()
    }
    save_json(USERS_FILE, users)

    token = create_session(user_id)
    return jsonify({'token': token, 'user': _safe_user(users[user_id])})

@app.route('/api/auth/me', methods=['GET'])
@require_auth
def me():
    return jsonify({'user': _safe_user(g.user)})

@app.route('/api/auth/logout', methods=['POST'])
def logout():
    token = request.headers.get('Authorization', '').replace('Bearer ', '')
    if token:
        sessions = load_sessions()
        sessions.pop(token, None)
        save_json(SESSIONS_FILE, sessions)
    return jsonify({'ok': True})

def _safe_user(u):
    return {
        'id': u['id'],
        'email': u['email'],
        'name': u['name'],
        'provider': u.get('provider', 'email')
    }

# ── Cars API ───────────────────────────────────────────────────────

@app.route('/api/cars', methods=['GET'])
def get_cars():
    cars = load_cars()

    # Filters
    brand = request.args.get('brand', '').lower()
    search = request.args.get('search', '').lower()
    fuel = request.args.get('fuel', '').lower()
    min_price = request.args.get('min_price', type=int)
    max_price = request.args.get('max_price', type=int)
    min_year = request.args.get('min_year', type=int)
    max_year = request.args.get('max_year', type=int)
    body_type = request.args.get('body', '').lower()
    sort = request.args.get('sort', 'name')

    filtered = []
    for car in cars:
        if brand and brand not in car['brand'].lower():
            continue
        if search and search not in car['name'].lower() and search not in car['brand'].lower():
            continue
        if fuel and fuel not in car.get('fuel', '').lower():
            continue
        if min_price and car['price'] < min_price:
            continue
        if max_price and car['price'] > max_price:
            continue
        if min_year and car['year'] < min_year:
            continue
        if max_year and car['year'] > max_year:
            continue
        if body_type and body_type not in car.get('body', '').lower():
            continue
        filtered.append(car)

    # Sort
    if sort == 'price_asc':
        filtered.sort(key=lambda c: c['price'])
    elif sort == 'price_desc':
        filtered.sort(key=lambda c: -c['price'])
    elif sort == 'year_desc':
        filtered.sort(key=lambda c: -c['year'])
    elif sort == 'year_asc':
        filtered.sort(key=lambda c: c['year'])
    else:
        filtered.sort(key=lambda c: (c['brand'], c['name']))

    # Pagination
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 24, type=int)
    total = len(filtered)
    start = (page - 1) * per_page
    end = start + per_page
    page_cars = filtered[start:end]

    # Get unique brands for filters
    all_brands = sorted(set(c['brand'] for c in cars))
    all_fuels = sorted(set(c.get('fuel', 'Petrol') for c in cars))
    all_bodies = sorted(set(c.get('body', '') for c in cars if c.get('body')))

    return jsonify({
        'cars': page_cars,
        'total': total,
        'page': page,
        'per_page': per_page,
        'pages': (total + per_page - 1) // per_page,
        'filters': {
            'brands': all_brands,
            'fuels': all_fuels,
            'bodies': all_bodies,
            'year_range': [
                min(c['year'] for c in cars),
                max(c['year'] for c in cars)
            ],
            'price_range': [
                min(c['price'] for c in cars),
                max(c['price'] for c in cars)
            ]
        }
    })

@app.route('/api/cars/<car_id>', methods=['GET'])
def get_car(car_id):
    cars = load_cars()
    for car in cars:
        if car['id'] == car_id:
            return jsonify({'car': car})
    return jsonify({'error': 'Car not found'}), 404

@app.route('/api/brands', methods=['GET'])
def get_brands():
    cars = load_cars()
    brands = {}
    for car in cars:
        b = car['brand']
        if b not in brands:
            brands[b] = {
                'name': b,
                'country': car.get('country', ''),
                'logo': car.get('brand_logo', ''),
                'count': 0
            }
        brands[b]['count'] += 1
    return jsonify({'brands': sorted(brands.values(), key=lambda b: b['name'])})

# ── Orders API ─────────────────────────────────────────────────────

@app.route('/api/orders', methods=['GET'])
@require_auth
def get_orders():
    orders = load_orders()
    user_orders = [o for o in orders if o['user_id'] == g.user['id']]
    return jsonify({'orders': user_orders})

@app.route('/api/orders', methods=['POST'])
@require_auth
def create_order():
    data = request.get_json()
    items = data.get('items', [])
    if not items:
        return jsonify({'error': 'No items in order'}), 400

    cars = load_cars()
    order_items = []
    total = 0

    for item in items:
        car = next((c for c in cars if c['id'] == item['car_id']), None)
        if car:
            qty = item.get('quantity', 1)
            line_total = car['price'] * qty
            order_items.append({
                'car_id': car['id'],
                'name': f"{car['brand']} {car['name']}",
                'price': car['price'],
                'quantity': qty,
                'total': line_total
            })
            total += line_total

    order = {
        'id': secrets.token_hex(8),
        'user_id': g.user['id'],
        'items': order_items,
        'total': total,
        'status': 'confirmed',
        'created_at': time.time(),
        'date': datetime.now().strftime('%Y-%m-%d %H:%M')
    }

    orders = load_orders()
    orders.append(order)
    save_json(ORDERS_FILE, orders)

    return jsonify({'order': order})

# ── Start ──────────────────────────────────────────────────────────

if __name__ == '__main__':
    print("🏎️  ErisGashi — Premium Car Marketplace")
    print("   Starting server on http://localhost:5000")
    app.run(debug=True, host='0.0.0.0', port=5000)
