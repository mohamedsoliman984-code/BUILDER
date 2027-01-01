CREATE TABLE IF NOT EXISTS rfq_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  company TEXT NOT NULL CHECK (length(company) <= 160),
  name TEXT NOT NULL CHECK (length(name) <= 120),
  email TEXT NOT NULL CHECK (length(email) <= 254),
  phone TEXT CHECK (phone IS NULL OR length(phone) <= 40),
  country TEXT NOT NULL CHECK (length(country) <= 100),
  port TEXT CHECK (port IS NULL OR length(port) <= 120),
  product TEXT NOT NULL CHECK (product IN (
    'majdool', 'sukkari', 'ajwa', 'date-syrup', 'date-sugar',
    'chopped-dates', 'date-paste', 'date-extract', 'date-powder'
  )),
  quantity REAL NOT NULL CHECK (quantity > 0),
  unit TEXT NOT NULL CHECK (unit IN ('kg', 'ton', 'container')),
  notes TEXT CHECK (notes IS NULL OR length(notes) <= 2000),
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'reviewing', 'quoted', 'negotiation', 'won', 'lost')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_rfq_requests_created_at ON rfq_requests (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_rfq_requests_status ON rfq_requests (status);
