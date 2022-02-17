<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class PublicationResource extends JsonResource
{

    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array
     */
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'title_en'=> $this->title_en,
            'year'=>$this->year,
            'journal'=>$this->journal,
            'description'=>$this->description,
            'url'=>$this->url,
            'doi'=>$this->doi,
            'authors'=>$this->authors,
        ];
    }
}
