from datetime import date

from app.api.visits import build_daily_visit_trend, normalize_device_breakdown


def test_build_daily_visit_trend_backfills_missing_dates() -> None:
    trend = build_daily_visit_trend(
        start=date(2026, 3, 27),
        end=date(2026, 3, 29),
        rows={
            "2026-03-27": {"visits": 3, "unique_sessions": 2},
            "2026-03-29": {"visits": 5, "unique_sessions": 4},
        },
    )

    assert [point.date for point in trend] == [date(2026, 3, 27), date(2026, 3, 28), date(2026, 3, 29)]
    assert [point.visits for point in trend] == [3, 0, 5]
    assert [point.unique_sessions for point in trend] == [2, 0, 4]


def test_normalize_device_breakdown_folds_unknown_values() -> None:
    stats = normalize_device_breakdown(
        [
            ("desktop", 12),
            (None, 3),
            ("", 2),
            ("mobile", 9),
        ]
    )

    assert stats == [
        {"label": "desktop", "value": 12},
        {"label": "mobile", "value": 9},
        {"label": "unknown", "value": 5},
    ]
