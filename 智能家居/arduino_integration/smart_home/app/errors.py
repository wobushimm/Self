class AppError(Exception):
    """A domain failure with a stable HTTP mapping at the API boundary."""

    def __init__(self, status_code: int, detail: str) -> None:
        super().__init__(detail)
        self.status_code = status_code
        self.detail = detail
