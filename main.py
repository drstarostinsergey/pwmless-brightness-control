import os
import decky

class Plugin:
    async def _main(self):
        decky.logger.info("Overlay plugin started")

    async def _unload(self):
        decky.logger.info("Overlay plugin stopped")