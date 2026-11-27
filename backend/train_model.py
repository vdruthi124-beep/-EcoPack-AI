import pandas as pd
import joblib

from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.compose import ColumnTransformer
from sklearn.tree import DecisionTreeClassifier

data = pd.read_csv("materials.csv")

X = data[
    ["Food", "Moisture", "PH", "Temperature", "Duration"]
]

y = data["Material"]

preprocessor = ColumnTransformer([
    ("categorical", OneHotEncoder(handle_unknown="ignore"),
     ["Food", "Moisture"]),
    ("numerical", StandardScaler(),
     ["PH", "Temperature", "Duration"])
])

model = Pipeline([
    ("preprocessor", preprocessor),
    ("classifier", DecisionTreeClassifier(random_state=42))
])

model.fit(X, y)

joblib.dump(model, "packaging_model.pkl")

print("Improved AI model trained successfully!")