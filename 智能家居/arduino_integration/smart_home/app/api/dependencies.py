from typing import Annotated

from fastapi import Depends, Request

from ..runtime import AppResources


def get_resources(request: Request) -> AppResources:
    return request.app.state.resources


RuntimeDep = Annotated[AppResources, Depends(get_resources)]
