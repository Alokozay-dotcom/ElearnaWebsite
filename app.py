
import asyncio

async def download_file(file):
    print(f"{file} ډاونلوډ کېږي...")
    await asyncio.sleep(2)  # د وخت ځنډ انځورول
    print(f"{file} ډاونلوډ شو!")

async def main():
    await asyncio.gather(
        download_file("File1.pdf"),
        download_file("File2.pdf"),
        download_file("File3.pdf")
    )

asyncio.run(main())
