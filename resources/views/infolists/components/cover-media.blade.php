@php
    // Treat $state as a scalar value provided by Filament; do not invoke it
    $url = is_string($state ?? null) ? $state : null;

    $isVideo = false;
    $mime = null;
    if (is_string($url) && $url !== '') {
        $path = parse_url($url, PHP_URL_PATH) ?? $url;
        $extension = strtolower(pathinfo($path, PATHINFO_EXTENSION));
        $videoMimes = [
            'mp4' => 'video/mp4',
            'webm' => 'video/webm',
            'ogg' => 'video/ogg',
            'ogv' => 'video/ogg',
            'mov' => 'video/quicktime',
            'm4v' => 'video/x-m4v',
        ];
        $isVideo = array_key_exists($extension, $videoMimes);
        $mime = $videoMimes[$extension] ?? null;
    }
@endphp

@if ($url)
    @if ($isVideo)
        <video controls class="w-48 h-48 rounded object-cover">
            <source src="{{ $url }}" @if($mime) type="{{ $mime }}" @endif>
            Votre navigateur ne supporte pas la lecture vidéo.
        </video>
    @else
        <img src="{{ $url }}" alt="Couverture" class="w-24 h-24 object-cover rounded">
    @endif
@endif

