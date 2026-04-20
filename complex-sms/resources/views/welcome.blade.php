@extends('layouts.app')

@section('title', 'Welcome to Complex SMS')

@section('content')
<div class="space-y-12">
    <!-- Hero Section -->
    <section class="bg-complex-gradient rounded-3xl p-12 text-white shadow-2xl relative overflow-hidden">
        <div class="relative z-10 max-w-2xl">
            <h1 class="text-5xl font-extrabold mb-6 leading-tight text-white">
                Empowering Excellence at <span class="border-b-4 border-white italic">Complex</span>
            </h1>
            <p class="text-xl opacity-90 mb-8 leading-relaxed">
                A professional, integrated platform for students, teachers, parents, and administration to collaborate and grow.
            </p>
            <div class="flex space-x-4">
                <a href="#" class="bg-white text-complex-purple px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-all shadow-lg transform hover:-translate-y-1">
                    Get Started
                </a>
                <a href="#" class="border-2 border-white text-white px-8 py-3 rounded-xl font-bold hover:bg-white hover:text-complex-purple transition-all">
                    Learn More
                </a>
            </div>
        </div>
        <!-- Decorative Circle -->
        <div class="absolute -right-20 -bottom-20 w-96 h-96 bg-white opacity-10 rounded-full"></div>
    </section>

    <!-- Quick Stats/Info Grid -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-complex-purple">
            <h3 class="text-gray-500 text-sm font-semibold uppercase tracking-wider">Total Students</h3>
            <p class="text-3xl font-bold text-gray-800">1,240</p>
        </div>
        <div class="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-complex-red">
            <h3 class="text-gray-500 text-sm font-semibold uppercase tracking-wider">Attendance Today</h3>
            <p class="text-3xl font-bold text-gray-800">98.2%</p>
        </div>
        <div class="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-complex-purple">
            <h3 class="text-gray-500 text-sm font-semibold uppercase tracking-wider">Pending Tasks</h3>
            <p class="text-3xl font-bold text-gray-800">14</p>
        </div>
        <div class="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-complex-red">
            <h3 class="text-gray-500 text-sm font-semibold uppercase tracking-wider">Fee Collection</h3>
            <p class="text-3xl font-bold text-gray-800">85%</p>
        </div>
    </div>

    <!-- Feature Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Enrollment Card -->
        <div class="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100">
            <div class="h-2 bg-complex-purple"></div>
            <div class="p-8">
                <div class="w-12 h-12 bg-complex-purple bg-opacity-10 rounded-lg flex items-center justify-center mb-6">
                    <svg class="w-6 h-6 text-complex-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                </div>
                <h2 class="text-2xl font-bold text-gray-800 mb-4">Enrollment</h2>
                <p class="text-gray-600 mb-6">Manage student registrations, academic history, and comprehensive profiles with ease.</p>
                <a href="#" class="text-complex-purple font-bold flex items-center group-hover:underline">
                    Manage Records
                    <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                </a>
            </div>
        </div>

        <!-- Academic Card -->
        <div class="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100">
            <div class="h-2 bg-complex-red"></div>
            <div class="p-8">
                <div class="w-12 h-12 bg-complex-red bg-opacity-10 rounded-lg flex items-center justify-center mb-6">
                    <svg class="w-6 h-6 text-complex-red" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <h2 class="text-2xl font-bold text-gray-800 mb-4">Academics</h2>
                <p class="text-gray-600 mb-6">Track attendance, manage grading systems, and generate professional report cards.</p>
                <a href="#" class="text-complex-red font-bold flex items-center group-hover:underline">
                    Academic Center
                    <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                </a>
            </div>
        </div>

        <!-- Finance Card -->
        <div class="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100">
            <div class="h-2 bg-complex-purple"></div>
            <div class="p-8">
                <div class="w-12 h-12 bg-complex-purple bg-opacity-10 rounded-lg flex items-center justify-center mb-6">
                    <svg class="w-6 h-6 text-complex-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <h2 class="text-2xl font-bold text-gray-800 mb-4">Finance</h2>
                <p class="text-gray-600 mb-6">Automate fee collection, generate invoices, and monitor financial health transparently.</p>
                <a href="#" class="text-complex-purple font-bold flex items-center group-hover:underline">
                    Financial Portal
                    <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                </a>
            </div>
        </div>
    </div>
</div>
@endsection
