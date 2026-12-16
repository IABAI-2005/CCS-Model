# WEGHA CCS — Breast Cancer Diagnostic Intelligence (`CCS-Model`)

Interactive browser-based machine learning workspace powered by **`BreastCancer_NaiveBayes.ipynb`** on the **Breast Cancer Wisconsin (Diagnostic)** dataset (`N = 569`, `30` features, `212` malignant / `357` benign).

All machine learning inference (Yeo-Johnson `PowerTransformer`, Gaussian Naive Bayes, Platt Calibration, and `StandardScaler` + Logistic Regression) runs **100% locally in the browser** using exact exported weights verified against `scikit-learn` (max error `1.21e-13`).

## Key Results (10 Seeds × 5-Fold Stratified CV)

| Model | Precision | Recall | F1-Score | ROC-AUC | PR-AUC | Brier (Cal) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Logistic Regression (StandardScaler)** | **98.3%** | **96.3%** | **97.3%** | 0.9951 | 0.9940 | 0.0192 |
| **SVM (RBF Kernel + StandardScaler)** | 97.6% | 96.2% | 96.9% | 0.9948 | 0.9936 | 0.0209 |
| **Gaussian NB + PowerTransform (Platt)** | 94.2% | 92.1% | 93.1% | 0.9859 | 0.9810 | 0.0411 |
| **Gaussian NB (Raw Baseline)** | 92.0% | 89.7% | 90.8% | 0.9867 | 0.9802 | 0.0447 |

## Project Files
- `index.html` — GitHub Pages entry point redirecting to `wegha_ccs.html`
- `wegha_ccs.html` — Complete interactive web application (Dashboard, Biopsy Registry, 30-Feature Live ML Assessment + Evidence Waterfall, Interactive Evaluation / PR & Calibration Curves / Cost Lab, Notebook CV Results, Reports)
- `BreastCancer_NaiveBayes.ipynb` — Full Python research notebook (EDA, Cohen's d, Yeo-Johnson normality check, Gaussian NB from scratch, 10×5 Nested CV, Platt Calibration, Cost-Sensitive Decision Theory, Model Comparison)
- `run_wegha_ccs.bat` — One-click Windows local web server launcher

## Run Locally
Double-click `run_wegha_ccs.bat` or open `wegha_ccs.html` directly in any browser.
