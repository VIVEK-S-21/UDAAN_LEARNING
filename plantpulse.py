# Name: Vivek Singh | Program 15a: PlantPulse core module (plantpulse.py)
"""PlantPulse domain module containing SensorError, Machine, and Plant."""

import json
import os


class SensorError(Exception):
    """Raised when a sensor value or limit falls outside valid operating bounds."""


class Machine:
    """Encapsulated machine model with properties, validation, and serialization."""

    def __init__(self, machine_id, model, safe_temp=75.0, readings=None):
        """Initialize machine identity, validated safe temperature, and internal readings."""
        self.machine_id = machine_id
        self.model = model
        self._readings = []
        self.safe_temp = safe_temp
        if readings:
            for temp in readings:
                self.add_reading(temp)

    @property
    def readings(self):
        """Return an immutable tuple snapshot of recorded temperatures."""
        return tuple(self._readings)

    @property
    def latest(self):
        """Return the most recent reading, or None if no readings exist."""
        return self._readings[-1] if self._readings else None

    @property
    def average(self):
        """Return the average temperature rounded to two decimals, or None if empty."""
        if not self._readings:
            return None
        return round(sum(self._readings) / len(self._readings), 2)

    @property
    def safe_temp(self):
        """Return the configured safe temperature threshold."""
        return self._safe_temp

    @safe_temp.setter
    def safe_temp(self, value):
        """Validate and set safe_temp; reject non-positive or extreme limits."""
        if isinstance(value, bool) or not isinstance(value, (int, float)) or value <= 0 or value > 300:
            raise SensorError(f"safe limit {value} is not sensible")
        self._safe_temp = float(value)

    def add_reading(self, temp):
        """Validate and append a temperature reading, raising SensorError if out of range."""
        if isinstance(temp, bool) or not isinstance(temp, (int, float)):
            raise SensorError(f"{temp!r} is not a number")
        if temp < -50.0 or temp > 250.0:
            raise SensorError(f"{temp:.1f} C is outside the sensor range")
        self._readings.append(float(temp))

    def status(self):
        """Return NO DATA, OK, HIGH, or CRITICAL based on the latest reading."""
        latest = self.latest
        if latest is None:
            return "NO DATA"
        if latest >= 90.0:
            return "CRITICAL"
        if latest > self._safe_temp:
            return "HIGH"
        return "OK"

    @classmethod
    def from_dict(cls, data):
        """Construct a Machine instance from a serialized dictionary."""
        return cls(
            data["machine_id"],
            data["model"],
            safe_temp=data.get("safe_temp", 75.0),
            readings=data.get("readings", []),
        )

    @staticmethod
    def to_fahrenheit(celsius):
        """Convert a Celsius temperature to Fahrenheit."""
        return round(celsius * 9 / 5 + 32, 1)

    def to_dict(self):
        """Serialize the machine state into a JSON-compatible dictionary."""
        return {
            "machine_id": self.machine_id,
            "model": self.model,
            "safe_temp": self._safe_temp,
            "readings": list(self._readings),
        }

    def __len__(self):
        """Return the number of recorded readings."""
        return len(self._readings)

    def __eq__(self, other):
        """Compare two Machine instances by machine_id."""
        if not isinstance(other, Machine):
            return NotImplemented
        return self.machine_id == other.machine_id

    def __repr__(self):
        """Return an unambiguous constructor-style representation."""
        return f"Machine({self.machine_id!r}, {self.model!r}, safe_temp={self._safe_temp})"

    def __str__(self):
        """Return a concise status string for display."""
        latest_txt = f"{self.latest:.1f} C" if self.latest is not None else "NO DATA"
        return f"{self.machine_id} {latest_txt} {self.status()}"


class Plant:
    """Composite container managing multiple Machine objects."""

    def __init__(self, name):
        """Initialize the plant with a name and an ordered machine map."""
        self.name = name
        self._machines = {}

    def add(self, machine):
        """Register a Machine instance in the plant."""
        self._machines[machine.machine_id] = machine

    def __len__(self):
        """Return the number of machines in the plant."""
        return len(self._machines)

    def __getitem__(self, machine_id):
        """Look up a machine by ID using bracket indexing."""
        return self._machines[machine_id]

    def alerts(self):
        """Return IDs of machines currently reporting HIGH or CRITICAL status."""
        return [
            mid
            for mid, machine in self._machines.items()
            if machine.status() in {"HIGH", "CRITICAL"}
        ]

    def save(self, path):
        """Save plant and machine states to JSON on disk."""
        folder = os.path.dirname(path)
        if folder:
            os.makedirs(folder, exist_ok=True)
        payload = {
            "name": self.name,
            "machines": [m.to_dict() for m in self._machines.values()],
        }
        with open(path, "w", encoding="utf-8") as fh:
            json.dump(payload, fh, indent=2)

    @classmethod
    def load(cls, path):
        """Rebuild a Plant and all its Machine objects from a JSON file."""
        with open(path, "r", encoding="utf-8") as fh:
            payload = json.load(fh)
        plant = cls(payload["name"])
        for m_data in payload.get("machines", []):
            plant.add(Machine.from_dict(m_data))
        return plant


if __name__ == "__main__":
    demo = Machine("TEST-01", "Demo", safe_temp=70.0)
    demo.add_reading(72.5)
    print(f"self test: {demo} | {repr(demo)}")
