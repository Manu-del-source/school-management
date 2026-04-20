<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Complex School Management System')</title>
    @vite(['resources/css/app.css'])
    <style>
        .bg-complex-gradient {
            background: linear-gradient(135deg, #6A0DAD 0%, #FF0000 100%);
        }
    </style>
</head>
<body class="bg-gray-100 font-sans">
    <div class="min-h-screen flex flex-col">
        <!-- Navigation -->
        <nav class="bg-complex-purple text-white shadow-lg">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between h-16 items-center">
                    <div class="flex items-center">
                        <span class="text-2xl font-bold tracking-tight">COMPLEX</span>
                        <span class="ml-2 text-sm uppercase tracking-widest text-complex-red font-semibold">SMS</span>
                    </div>
                    <div class="hidden md:block">
                        <div class="ml-10 flex items-baseline space-x-4">
                            <a href="#" class="px-3 py-2 rounded-md text-sm font-medium hover:bg-complex-red transition-colors">Dashboard</a>
                            <a href="#" class="px-3 py-2 rounded-md text-sm font-medium hover:bg-complex-red transition-colors">Students</a>
                            <a href="#" class="px-3 py-2 rounded-md text-sm font-medium hover:bg-complex-red transition-colors">Staff</a>
                            <a href="#" class="px-3 py-2 rounded-md text-sm font-medium hover:bg-complex-red transition-colors">Finance</a>
                        </div>
                    </div>
                </div>
            </div>
        </nav>

        <!-- Main Content -->
        <main class="flex-grow container mx-auto px-4 py-8">
            @yield('content')
        </main>

        <!-- Footer -->
        <footer class="bg-gray-800 text-white py-6">
            <div class="container mx-auto px-4 text-center">
                <p>&copy; {{ date('Y') }} Complex School Management System. All rights reserved.</p>
            </div>
        </footer>
    </div>
</body>
</html>
