import argparse
import json

from engine import predict


def main():
    parser = argparse.ArgumentParser(description="Run one offline churn-model prediction")
    parser.add_argument("tenure_months", type=int)
    parser.add_argument("monthly_charges_usd", type=float)
    args = parser.parse_args()

    print(json.dumps(predict(args.tenure_months, args.monthly_charges_usd), indent=2))


if __name__ == "__main__":
    main()
